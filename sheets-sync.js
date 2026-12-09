/**
 * CNN 5 Things — 내 단어장 Google 시트 동기화 (GitHub Pages 정적 판)
 *
 * 단어장(localStorage)을 내 Google 드라이브의 `CNN 5 Things 단어장` 스프레드시트에
 * 사람이 읽을 수 있는 표로 저장하고, 다른 기기에서 로그인하면 그 표를 받아
 * 이 기기 단어장과 합친다. (미니앱에는 들어가지 않는다 — 외부 스크립트·네트워크 차단)
 *
 * 쓰는 구글 기능
 *  · Google Identity Services (https://accounts.google.com/gsi/client) — OAuth 토큰만 받는다
 *  · Drive REST API  — 시트 찾기 (files.list)
 *  · Sheets API       — 시트 만들기 / 탭 만들기 / 표 읽기·쓰기
 *  · 권한: drive.file 하나 (앱이 직접 만든 시트는 이 권한만으로 Sheets API 읽기/쓰기 가능)
 *
 * 시트 모양
 *  · `단어장` 탭 : word | display | pos | mean | note | ex | audio | t0 | t1 | added | status | updatedAt
 *  · `_deleted` 탭(숨김) : word | audio | deletedAt  — 다른 기기에서 지운 단어가 되살아나지 않게
 *
 * 규칙
 *  · 이 기기(localStorage)가 원본이고 시트는 동기화 사본이다. 시트가 사라져도 단어는 남는다.
 *  · 토큰은 메모리에만 둔다 (localStorage 저장 안 함). 연결했다는 표시(sheetId·마지막 저장)만
 *    localStorage 에 남기고, 새로고침·1시간 만료 뒤에는 GIS prompt:'' 로 창 없이 다시 받는다.
 *    그마저 막히면(Google 로그아웃 등) 'Google 다시 연결' 버튼으로만 이어진다.
 *  · Client ID 는 다국어 놀이터(drive-sync.js)와 같은 것을 쓴다 (cc1825.github.io 승인됨).
 */
(function (root) {
  'use strict';

  var GOOGLE_CLIENT_ID = '401223802817-8nd69s4dmfpaeod2l6122h41a523ral3.apps.googleusercontent.com';
  var SCOPE = 'https://www.googleapis.com/auth/drive.file';
  var GIS_SRC = 'https://accounts.google.com/gsi/client';
  var DRIVE_FILES = 'https://www.googleapis.com/drive/v3/files';
  var SHEETS_API = 'https://sheets.googleapis.com/v4/spreadsheets';
  var SHEET_URL = 'https://docs.google.com/spreadsheets/d/';
  var SHEET_NAME = 'CNN 5 Things 단어장';
  var TAB = '단어장';
  var TAB_DEAD = '_deleted';
  var HEADER = ['word', 'display', 'pos', 'mean', 'note', 'ex', 'audio', 't0', 't1', 'added', 'status', 'updatedAt'];
  var DEAD_HEADER = ['word', 'audio', 'deletedAt'];
  var LS_VOCAB = 'cnn5.things.vocab.v1';
  var LS_STATE = 'cnn5.gsheet.state.v1';
  var LS_DEAD = 'cnn5.gsheet.deleted.v1';
  var SAVE_DELAY = 1800;

  var state = {
    phase: 'idle',          // idle | connecting | syncing | synced | error
    connected: false,       // 이 기기에서 한 번 연결했다 (localStorage 에 남는다)
    token: '',
    tokenUntil: 0,
    silentTried: false,
    client: null,
    gis: null,
    pending: null,
    sheetId: '',
    sheetReady: false,
    lastSyncAt: 0,
    lastError: '',
    busy: false,
    timer: 0,
    inited: false,
    applying: false
  };

  /* ------------------------------------------------------------ 작은 도구 */
  function $(sel) { return root.document ? root.document.querySelector(sel) : null; }
  function readJSON(key, fallback) {
    try {
      var raw = root.localStorage.getItem(key);
      if (raw) return JSON.parse(raw);
    } catch (e) { /* 사생활 보호 모드 */ }
    return fallback;
  }
  function writeJSON(key, value) {
    try { root.localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* 용량 초과 */ }
  }
  function nowISO() { return new Date().toISOString(); }
  function stamp(value) {
    if (!value) return 0;
    var t = Date.parse(String(value));
    return isNaN(t) ? 0 : t;
  }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function clockText(ts) {
    if (!ts) return '';
    var d = new Date(ts);
    if (isNaN(d.getTime())) return '';
    return pad2(d.getHours()) + ':' + pad2(d.getMinutes());
  }
  function numOrNull(v) {
    if (v === '' || v == null) return null;
    var n = Number(v);
    return isFinite(n) ? n : null;
  }

  /* --------------------------------------------------------------- 열쇠 */
  /** 같은 단어 = 낱말 + 그 방송 음원(audio). 날짜가 달라도 음원이 다르면 다른 단어로 센다. */
  function keyOf(v) {
    if (!v) return '';
    return String(v.w || '') + '|' + String(v.audio || '');
  }

  function localEntries() {
    var list = readJSON(LS_VOCAB, []);
    if (!Array.isArray(list)) return [];
    return list.filter(function (v) { return v && typeof v === 'object' && v.w; });
  }
  function localDead() {
    var map = readJSON(LS_DEAD, {});
    return (map && typeof map === 'object' && !Array.isArray(map)) ? map : {};
  }
  function stateData() {
    var saved = readJSON(LS_STATE, {}) || {};
    return {
      connected: Boolean(saved.connected),
      sheetId: String(saved.sheetId || ''),
      lastSyncAt: Number(saved.lastSyncAt) || 0
    };
  }
  function persistState() {
    writeJSON(LS_STATE, { connected: state.connected ? 1 : 0, sheetId: state.sheetId, lastSyncAt: state.lastSyncAt });
  }

  /* --------------------------------------------------------- 표 행 ↔ 단어 */
  function rowFromEntry(v) {
    return [
      v.w || '', v.display || v.w || '', v.pos || '', v.mean || '', v.note || '', v.ex || '',
      v.audio || '', v.t0 == null ? '' : v.t0, v.t1 == null ? '' : v.t1,
      v.added || '', v.st === 'mem' ? '외움' : '공부 중', v.updatedAt || ''
    ];
  }

  function entryFromRow(row) {
    var o = {};
    (row || []).forEach(function (cell, i) { o[HEADER[i] || ('c' + i)] = cell; });
    var word = String(o.word == null ? '' : o.word).trim();
    if (!word) return null;
    var status = String(o.status == null ? '' : o.status).trim();
    return {
      w: word,
      display: String(o.display == null || o.display === '' ? word : o.display),
      pos: String(o.pos == null ? '' : o.pos) || '—',
      mean: String(o.mean == null ? '' : o.mean),
      note: String(o.note == null ? '' : o.note),
      ex: String(o.ex == null ? '' : o.ex),
      audio: String(o.audio == null ? '' : o.audio),
      t0: numOrNull(o.t0), t1: numOrNull(o.t1),
      added: String(o.added == null ? '' : o.added).slice(0, 10),
      st: (status === '외움' || status === 'mem') ? 'mem' : 'study',
      updatedAt: String(o.updatedAt == null ? '' : o.updatedAt)
    };
  }

  function entriesFromValues(values) {
    var out = [];
    if (!Array.isArray(values) || !values.length) return out;
    var start = 0;
    var first = String((values[0] || [])[0] || '').trim().toLowerCase();
    if (first === 'word') start = 1;
    for (var i = start; i < values.length; i += 1) {
      var e = entryFromRow(values[i]);
      if (e) out.push(e);
    }
    return out;
  }

  function deadFromValues(values) {
    var out = {};
    var rows = (values || []).slice();
    if (rows.length) {
      var first = rows[0] || [];
      if (String(first[0] == null ? '' : first[0]).trim().toLowerCase() === 'word' &&
          String(first[1] == null ? '' : first[1]).trim().toLowerCase() === 'audio') {
        rows = rows.slice(1);   // 머리글 줄
      }
    }
    rows.forEach(function (row) {
      if (!row || !row.length) return;
      var word = String(row[0] == null ? '' : row[0]).trim();
      var audio = String(row[1] == null ? '' : row[1]);
      var at = String(row[2] == null ? '' : row[2]).trim();
      if (!word) return;
      var key = word + '|' + audio;
      if (!out[key] || stamp(at) > stamp(out[key])) out[key] = at || nowISO();
    });
    return out;
  }

  function deadRows(map) {
    return [DEAD_HEADER].concat(Object.keys(map || {}).map(function (key) {
      var cut = key.indexOf('|');
      return [cut < 0 ? key : key.slice(0, cut), cut < 0 ? '' : key.slice(cut + 1), map[key]];
    }));
  }

  /* ---------------------------------------------------------------- 병합 */
  function timeOf(v) {
    return Math.max(stamp(v && v.updatedAt), stamp(v && v.added ? v.added + 'T00:00:00.000Z' : ''));
  }

  function sortEntries(entries) {
    return entries.slice().sort(function (a, b) {
      var da = String(a.added || ''), db = String(b.added || '');
      if (da !== db) return da < db ? 1 : -1;
      return timeOf(b) - timeOf(a);
    });
  }

  /**
   * 이 기기(local)와 시트(remote)를 합친다.
   *  · 같은 열쇠면 updatedAt 이 더 새로운 쪽
   *  · 지운 표시(deleted)가 그 단어보다 나중이면 되살리지 않는다
   */
  function merge(local, localDeleted, remote, remoteDeleted) {
    var dead = {};
    [localDeleted, remoteDeleted].forEach(function (map) {
      Object.keys(map || {}).forEach(function (k) {
        var t = stamp(map[k]);
        if (!dead[k] || t > stamp(dead[k])) dead[k] = map[k] || nowISO();
      });
    });

    var slots = {};
    var order = [];
    function offer(v, from) {
      if (!v || !v.w) return;
      var key = keyOf(v);
      var t = timeOf(v);
      if (dead[key] && stamp(dead[key]) >= t) return;
      var cur = slots[key];
      if (!cur) { slots[key] = { v: v, from: from }; order.push(key); return; }
      if (t > timeOf(cur.v)) slots[key] = { v: v, from: from };
    }
    (local || []).forEach(function (v) { offer(v, 'local'); });
    (remote || []).forEach(function (v) { offer(v, 'remote'); });

    var entries = order.map(function (k) { return slots[k].v; });
    return { entries: sortEntries(entries), dead: dead };
  }

  /* --------------------------------------------------------------- 화면 밖 알림 */
  function notifyApp() {
    if (!root.document || !root.CustomEvent) return;
    try {
      root.document.dispatchEvent(new root.CustomEvent('cnn5:vocab-changed', { detail: { source: 'gsheet' } }));
    } catch (e) { /* 예전 브라우저 */ }
  }

  function applyLocal(entries, dead) {
    state.applying = true;
    try {
      writeJSON(LS_VOCAB, entries);
      writeJSON(LS_DEAD, dead || {});
    } finally {
      state.applying = false;
    }
    notifyApp();
  }

  /* --------------------------------------------------------------- 인증 */
  function loadGis() {
    if (state.gis) return state.gis;
    var existing = root.google && root.google.accounts && root.google.accounts.oauth2;
    if (existing) { state.gis = Promise.resolve(root.google); return state.gis; }
    state.gis = new Promise(function (resolve, reject) {
      if (!root.document) { reject({ code: 'gis' }); return; }
      var s = root.document.createElement('script');
      s.src = GIS_SRC;
      s.async = true;
      s.defer = true;
      s.onload = function () {
        if (root.google && root.google.accounts && root.google.accounts.oauth2) resolve(root.google);
        else reject({ code: 'gis' });
      };
      s.onerror = function () { reject({ code: 'gis' }); };
      root.document.head.appendChild(s);
    }).catch(function (err) {
      state.gis = null;
      throw err;
    });
    return state.gis;
  }

  function isSignedIn() {
    return Boolean(state.token) && Date.now() < state.tokenUntil - 60 * 1000;
  }
  function clearToken() { state.token = ''; state.tokenUntil = 0; }

  function onToken(resp) {
    var pending = state.pending;
    state.pending = null;
    if (pending && pending.timer) root.clearTimeout(pending.timer);
    if (resp && resp.access_token) {
      state.token = String(resp.access_token);
      var life = Number(resp.expires_in) || 3600;
      state.tokenUntil = Date.now() + Math.max(60, life) * 1000;
      if (pending) pending.resolve(state.token);
      return;
    }
    if (pending) pending.reject({ code: 'auth', detail: (resp && resp.error) || 'no_token' });
  }
  function onTokenError(err) {
    var pending = state.pending;
    state.pending = null;
    if (pending && pending.timer) root.clearTimeout(pending.timer);
    if (pending) pending.reject({ code: 'auth', detail: (err && (err.type || err.message)) || 'auth' });
  }

  function ensureClient() {
    if (state.client) return Promise.resolve(state.client);
    return loadGis().then(function (google) {
      if (state.client) return state.client;
      state.client = google.accounts.oauth2.initTokenClient({
        client_id: GOOGLE_CLIENT_ID,
        scope: SCOPE,
        callback: onToken,
        error_callback: onTokenError
      });
      return state.client;
    });
  }

  /**
   * 토큰 얻기.
   *  · 기본: 로그인 창(GIS)을 연다
   *  · { silent: true }: prompt:'' 로 창 없이 재발급을 시도한다 (이미 동의한 적이 있고
   *    브라우저에 Google 세션이 남아 있을 때 성공). 새로고침·1시간 만료 뒤 이 경로로 이어진다.
   */
  function getToken(opts) {
    opts = opts || {};
    var silent = Boolean(opts.silent);
    if (isSignedIn()) return Promise.resolve(state.token);
    return ensureClient().then(function (client) {
      return new Promise(function (resolve, reject) {
        var timer = root.setTimeout(function () {
          if (!state.pending) return;
          state.pending = null;
          reject({ code: silent ? 'silent' : 'timeout' });
        }, silent ? 9000 : 120000);
        state.pending = { resolve: resolve, reject: reject, timer: timer };
        try { client.requestAccessToken(silent ? { prompt: '' } : undefined); }
        catch (e) {
          state.pending = null;
          root.clearTimeout(timer);
          reject({ code: 'gis' });
        }
      });
    });
  }

  /** 만료된 토큰을 창 없이 새로 받아 본다. 실패하면 연결 표시만 남기고 조용히 넘어간다. */
  function refreshSilently() {
    clearToken();
    return getToken({ silent: true }).then(function (token) {
      return token;
    }, function (err) {
      throw { code: 'auth', silent: true, detail: (err && err.code) || 'silent' };
    });
  }

  /* --------------------------------------------------------- 구글 API */
  function api(url, opts, retried) {
    opts = opts || {};
    var headers = {};
    Object.keys(opts.headers || {}).forEach(function (k) { headers[k] = opts.headers[k]; });
    if (state.token) headers.Authorization = 'Bearer ' + state.token;
    return root.fetch(url, { method: opts.method || 'GET', headers: headers, body: opts.body })
      .then(function (res) {
        if (res.status === 401) {
          clearToken();
          /* 한 시간이 지나 토큰이 만료된 경우 — 창 없이 새 토큰을 받아 같은 요청을 한 번 더 보낸다 */
          if (!retried) {
            return refreshSilently().then(function () { return api(url, opts, true); });
          }
          throw { code: 'auth', status: 401 };
        }
        if (!res.ok) {
          return res.text().then(function (body) {
            throw { code: 'http', status: res.status, detail: String(body || '').slice(0, 300) };
          });
        }
        return res.text().then(function (body) {
          if (!body) return null;
          try { return JSON.parse(body); } catch (e) { return null; }
        });
      }, function (err) {
        throw { code: 'network', detail: String((err && err.message) || err) };
      });
  }

  function sheetRef(title, a1) {
    return "'" + String(title).replace(/'/g, "''") + "'!" + a1;
  }

  function sheetMeta(sheetId) {
    return api(SHEETS_API + '/' + encodeURIComponent(sheetId) + '?fields=spreadsheetId,sheets.properties');
  }

  function findSheet() {
    var q = "name='" + SHEET_NAME.replace(/'/g, "\\'") + "' and mimeType='application/vnd.google-apps.spreadsheet' and trashed=false";
    return api(DRIVE_FILES + '?pageSize=5&orderBy=modifiedTime desc&fields=' +
      encodeURIComponent('files(id,name)') + '&q=' + encodeURIComponent(q)).then(function (json) {
      var file = json && Array.isArray(json.files) ? json.files[0] : null;
      return file ? String(file.id) : '';
    });
  }

  function createSheet() {
    return api(SHEETS_API + '?fields=spreadsheetId', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=UTF-8' },
      body: JSON.stringify({ properties: { title: SHEET_NAME, locale: 'ko_KR' } })
    }).then(function (json) {
      if (!json || !json.spreadsheetId) throw { code: 'http', status: 0, detail: 'no spreadsheetId' };
      return String(json.spreadsheetId);
    });
  }

  function ensureTabs(sheetId) {
    return sheetMeta(sheetId).then(function (meta) {
      var props = ((meta && meta.sheets) || []).map(function (s) { return (s && s.properties) || {}; });
      var hasTab = props.some(function (p) { return p.title === TAB; });
      var hasDead = props.some(function (p) { return p.title === TAB_DEAD; });
      var requests = [];
      if (!hasTab) {
        var sheet1 = null;
        props.forEach(function (p) { if (!sheet1 && p.title === 'Sheet1') sheet1 = p; });
        if (sheet1) {
          requests.push({ updateSheetProperties: { properties: { sheetId: sheet1.sheetId, title: TAB }, fields: 'title' } });
        } else {
          requests.push({ addSheet: { properties: { title: TAB, gridProperties: { frozenRowCount: 1 } } } });
        }
      }
      if (!hasDead) {
        requests.push({ addSheet: { properties: { title: TAB_DEAD, hidden: true, gridProperties: { frozenRowCount: 1 } } } });
      }
      if (!requests.length) return null;
      return api(SHEETS_API + '/' + encodeURIComponent(sheetId) + ':batchUpdate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=UTF-8' },
        body: JSON.stringify({ requests: requests })
      });
    });
  }

  function ensureSheet() {
    if (state.sheetReady && state.sheetId) return Promise.resolve(state.sheetId);
    var open = state.sheetId
      ? sheetMeta(state.sheetId).then(function () { return state.sheetId; })
      : Promise.reject({ code: 'http', status: 404 });

    return open.catch(function (err) {
      if (err && err.code === 'http' && err.status !== 404) throw err;
      state.sheetId = '';
      state.sheetReady = false;
      return findSheet().then(function (id) { return id || createSheet(); });
    }).then(function (id) {
      state.sheetId = String(id);
      persistState();
      return ensureTabs(state.sheetId).then(function () {
        state.sheetReady = true;
        return state.sheetId;
      });
    });
  }

  function readAll(sheetId) {
    var ranges = [sheetRef(TAB, 'A1:L2000'), sheetRef(TAB_DEAD, 'A1:C5000')];
    var url = SHEETS_API + '/' + encodeURIComponent(sheetId) + '/values:batchGet?' +
      ranges.map(function (r) { return 'ranges=' + encodeURIComponent(r); }).join('&') +
      '&valueRenderOption=UNFORMATTED_VALUE&dateTimeRenderOption=SERIAL_NUMBER';
    return api(url).then(function (json) {
      var vr = (json && json.valueRanges) || [];
      return {
        entries: entriesFromValues(vr[0] && vr[0].values),
        dead: deadFromValues(vr[1] && vr[1].values)
      };
    });
  }

  function writeAll(sheetId, entries, dead) {
    var ranges = [sheetRef(TAB, 'A1:L2000'), sheetRef(TAB_DEAD, 'A1:C5000')];
    return api(SHEETS_API + '/' + encodeURIComponent(sheetId) + '/values:batchClear', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=UTF-8' },
      body: JSON.stringify({ ranges: ranges })
    }).then(function () {
      return api(SHEETS_API + '/' + encodeURIComponent(sheetId) + '/values:batchUpdate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=UTF-8' },
        body: JSON.stringify({
          valueInputOption: 'RAW',
          data: [
            { range: sheetRef(TAB, 'A1'), values: [HEADER].concat((entries || []).map(rowFromEntry)) },
            { range: sheetRef(TAB_DEAD, 'A1'), values: deadRows(dead) }
          ]
        })
      });
    });
  }

  /* ------------------------------------------------------------- 동기화 */
  function errorText(err) {
    var code = (err && err.code) || '';
    if (code === 'auth') {
      if (String(err && err.detail) === 'popup_closed') return '로그인 창을 닫았어요 — 다시 눌러 주세요.';
      return 'Google 로그인이 끝나지 않았어요 — 다시 눌러 주세요.';
    }
    if (code === 'timeout') return 'Google 응답이 늦어요 — 한 번 더 눌러 주세요.';
    if (code === 'network') return '인터넷에 연결하지 못했어요 — 연결을 확인해 주세요.';
    if (code === 'gis') return 'Google 로그인을 불러오지 못했어요 — 잠시 뒤 다시 해 주세요.';
    if (code === 'http') {
      var status = Number(err && err.status) || 0;
      var detail = String((err && err.detail) || '');
      if (status === 403 && /SERVICE_DISABLED|has not been used|is disabled/i.test(detail)) {
        return 'Google 시트 기능이 아직 켜지지 않았어요 — 잠시 뒤 다시 해 주세요.';
      }
      if (status === 403) return '드라이브·시트 권한이 없어요 — 다시 로그인해 주세요.';
      if (status === 404) return '시트를 찾지 못했어요 — 다시 동기화하면 새로 만들어요.';
      return 'Google 시트에 저장하지 못했어요 (HTTP ' + status + ')';
    }
    return 'Google 시트와 연결하지 못했어요';
  }

  function syncNow(opts) {
    opts = opts || {};
    if (!isSignedIn()) {
      if (state.connected && !opts.interactive) {
        return refreshSilently().then(function () { return syncNow(opts); })
          .catch(function () { return false; });
      }
      return login();
    }
    if (state.busy) return Promise.resolve(false);
    state.busy = true;
    setPhase('syncing');
    return ensureSheet().then(function (sheetId) {
      return readAll(sheetId).then(function (remote) {
        var merged = merge(localEntries(), localDead(), remote.entries, remote.dead);
        applyLocal(merged.entries, merged.dead);
        return writeAll(sheetId, merged.entries, merged.dead).then(function () {
          state.lastSyncAt = Date.now();
          state.connected = true;
          persistState();
          state.busy = false;
          setPhase('synced', opts.quiet ? '' : '');
          return true;
        });
      });
    }).catch(function (err) {
      state.busy = false;
      setPhase('error', errorText(err));
      return false;
    });
  }

  function login() {
    setPhase('connecting');
    return getToken().then(function () {
      state.connected = true;
      persistState();
      return syncNow();
    }).then(function (done) {
      if (done) setPhase('synced', '');
      return done;
    }).catch(function (err) {
      setPhase('error', errorText(err));
      return false;
    });
  }

  /** 새로고침 뒤: 이 기기에서 연결한 적이 있으면 창 없이 토큰을 다시 받아 조용히 맞춘다 */
  function resume() {
    if (!state.connected || isSignedIn()) return Promise.resolve(false);
    return refreshSilently().then(function () {
      return syncNow({ quiet: true });
    }).catch(function () {
      state.phase = 'idle';
      state.note = '';
      render();
      return false;
    });
  }

  function logout() {
    var token = state.token;
    clearToken();
    state.connected = false;
    state.sheetId = '';
    state.sheetReady = false;
    state.busy = false;
    if (state.timer) { root.clearTimeout(state.timer); state.timer = 0; }
    persistState();
    setPhase('idle', '연결을 끊었어요. 이 기기의 단어장은 그대로 남아 있어요.');
    var google = root.google;
    if (token && google && google.accounts && google.accounts.oauth2 && google.accounts.oauth2.revoke) {
      try { google.accounts.oauth2.revoke(token, function () {}); } catch (e) { /* 무시 */ }
    }
  }

  /* --------------------------------------------------- 단어장이 바뀌면 자동 저장 */
  function touch() {
    if (!isSignedIn() || state.applying) return;
    if (state.timer) root.clearTimeout(state.timer);
    state.timer = root.setTimeout(function () {
      state.timer = 0;
      syncNow({ quiet: true });
    }, SAVE_DELAY);
  }

  function noteAdded(v) {
    if (!v) return;
    var dead = localDead();
    var key = keyOf(v);
    if (Object.prototype.hasOwnProperty.call(dead, key)) { delete dead[key]; writeJSON(LS_DEAD, dead); }
    touch();
  }
  function noteUpdated(v) { if (v) touch(); }
  function noteDeleted(v) {
    if (!v) return;
    var dead = localDead();
    dead[keyOf(v)] = nowISO();
    writeJSON(LS_DEAD, dead);
    touch();
  }

  /* ---------------------------------------------------------------- 화면 */
  var PHASE = {
    idle: '연결 전',
    connecting: '연결 중…',
    syncing: '동기화 중…',
    synced: '저장됨',
    error: '오류'
  };

  function setPhase(phase, note) {
    state.phase = phase;
    state.lastError = phase === 'error' ? String(note || '') : '';
    state.note = String(note || '');
    render();
  }

  function badgeText() {
    if (state.phase === 'connecting') return '연결 중…';
    if (state.phase === 'syncing') return '동기화 중…';
    if (state.phase === 'error') return '오류';
    if (isSignedIn()) return (state.lastSyncAt ? '저장됨 ' + clockText(state.lastSyncAt) : '연결됨');
    if (state.connected) return '연결됨';
    return '연결 전';
  }
  function badgeClass() {
    if (state.phase === 'error') return 'err';
    if (state.phase === 'connecting' || state.phase === 'syncing') return 'busy';
    if (isSignedIn() || state.connected) return 'ok';
    return '';
  }
  function message() {
    if (!state.inited) return '';
    if (state.phase === 'connecting') return 'Google 로그인 창을 기다리고 있어요…';
    if (state.phase === 'syncing') return '시트에서 단어를 받아 이 기기 단어장과 맞추고 있어요…';
    if (state.phase === 'error') return state.lastError || 'Google 시트와 연결하지 못했어요.';
    if (!isSignedIn() && state.note) return state.note;
    if (isSignedIn()) {
      return '담은 단어 ' + localEntries().length + '개를 내 드라이브의 「' + SHEET_NAME + '」 시트와 함께 두고 있어요. 바뀌면 잠시 뒤 자동으로 저장해요.';
    }
    if (state.connected) {
      return '이 기기는 Google 시트에 연결되어 있어요. 새로고침하면 조용히 다시 이어 붙고, Google 로그인이 풀렸을 때만 다시 눌러 주세요.';
    }
    if (state.lastSyncAt) {
      return '마지막 저장 ' + clockText(state.lastSyncAt) + ' · 다시 연결하면 이어서 저장해요.';
    }
    return '단어장을 내 Google 시트에 저장하면 아이폰·갤탭·PC에서 이어서 공부할 수 있어요.';
  }

  function render() {
    var s = $('#gState');
    if (s) {
      s.textContent = badgeText();
      s.className = 'gstate ' + badgeClass();
    }
    var m = $('#gMsg');
    if (m && state.inited) m.textContent = message();
    var loginBtn = $('#gLogin');
    if (loginBtn) {
      loginBtn.hidden = isSignedIn();
      loginBtn.textContent = state.connected ? 'Google 다시 연결' : 'Google 시트 연결';
      loginBtn.disabled = state.busy || state.phase === 'connecting' || state.phase === 'syncing';
    }
    var syncBtn = $('#gSync');
    if (syncBtn) { syncBtn.hidden = !isSignedIn(); syncBtn.disabled = state.busy; }
    var open = $('#gOpen');
    if (open) {
      open.hidden = !(state.sheetId && (isSignedIn() || state.connected));
      if (state.sheetId) open.href = SHEET_URL + encodeURIComponent(state.sheetId) + '/edit';
    }
    var out = $('#gLogout');
    if (out) out.hidden = !(isSignedIn() || state.connected);
  }

  function bind() {
    var loginBtn = $('#gLogin');
    if (loginBtn) loginBtn.addEventListener('click', function () { login(); });
    var syncBtn = $('#gSync');
    if (syncBtn) syncBtn.addEventListener('click', function () { syncNow(); });
    var out = $('#gLogout');
    if (out) out.addEventListener('click', function () { logout(); });
    if (root.document) {
      root.document.addEventListener('visibilitychange', function () {
        if (root.document.hidden && state.timer && isSignedIn()) {
          root.clearTimeout(state.timer);
          state.timer = 0;
          syncNow({ quiet: true });
        }
      });
    }
  }

  function init() {
    if (state.inited) return;
    if (!root.document || !$('#gCard')) return;
    state.inited = true;
    var saved = stateData();
    state.connected = saved.connected;
    state.sheetId = saved.sheetId;
    state.lastSyncAt = saved.lastSyncAt;
    bind();
    render();
    if (state.connected) {
      /* 새로고침·다른 탭에서 돌아왔을 때: 창 없이 이어 붙어 본다 */
      root.setTimeout(function () { resume(); }, 900);
      if (root.document) {
        root.document.addEventListener('visibilitychange', function () {
          if (!root.document.hidden && state.connected && !isSignedIn()) resume();
        });
      }
    }
  }

  /* ---------------------------------------------------------------- 공개 */
  root.CNN5Sheets = {
    init: init,
    login: login,
    logout: logout,
    syncNow: syncNow,
    touch: touch,
    noteAdded: noteAdded,
    noteUpdated: noteUpdated,
    noteDeleted: noteDeleted,
    signedIn: isSignedIn,
    connected: function () { return Boolean(state.connected); },
    resume: resume,
    status: function () {
      return {
        phase: state.phase,
        signedIn: isSignedIn(),
        connected: Boolean(state.connected),
        sheetId: state.sheetId,
        lastSyncAt: state.lastSyncAt,
        lastError: state.lastError,
        entries: localEntries().length
      };
    },
    _internals: {
      state: state,
      keyOf: keyOf,
      merge: merge,
      rowFromEntry: rowFromEntry,
      entryFromRow: entryFromRow,
      entriesFromValues: entriesFromValues,
      deadFromValues: deadFromValues,
      localEntries: localEntries,
      localDead: localDead,
      applyLocal: applyLocal,
      scope: SCOPE,
      header: HEADER,
      sheetName: SHEET_NAME
    }
  };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
  }
})(typeof window !== 'undefined' ? window : globalThis);
