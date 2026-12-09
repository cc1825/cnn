/* 데일리 모닝 CNN — 편별 '오늘의 주제로 말해 보기'.
   편마다 토론·의견 질문 5개(한국어 먼저)와, 그 질문에 답할 때 바로 쓸 수 있는 영어 문장 2~3개 + 한국어 해석.
   앱은 window.CNN5_SPEAK[에피소드 날짜] 를 읽는다. 새 에피소드에 이 항목이 없으면 '말해 보기' 자리는 숨겨진다.
   data.js 는 build/make_data6.py 가 다시 만들므로 이 파일은 따로 둔다(빌드에 덮이지 않는다). */
window.CNN5_SPEAK = {
  "2026-12-09": [
    {
      q: "트럼프 대통령의 보좌관이 연준 이사들에게 직접 금리 인하를 요구하는 이메일을 보냈습니다. 중앙은행은 백악관의 압력에서 얼마나 독립적이어야 할까요?",
      qEn: "An aide to President Trump emailed Fed governors directly to demand rate cuts. How independent should a central bank be from the White House?",
      lines: [
        { en: "A central bank that takes orders from the president is just another political office.", ko: "대통령의 지시를 받는 중앙은행은 그냥 또 하나의 정치 기구일 뿐입니다." },
        { en: "The emails may backfire if officials feel they have to prove their independence.", ko: "당국자들이 독립성을 증명해야 한다고 느낀다면 그 이메일은 역효과를 낼 수 있습니다." },
        { en: "In the end, markets care less about the pressure than about who gives in to it.", ko: "결국 시장이 신경 쓰는 것은 압력 자체보다 누가 거기 굴복하느냐입니다." }
      ]
    },
    {
      q: "미국은 난민을 출신국이 아닌 제3국으로 보내고 있습니다. 연고도 없는 나라로 보내는 이 방식, 어디까지 허용되어야 할까요?",
      qEn: "The U.S. is sending migrants to third countries they have no ties to. Where should the line be drawn?",
      lines: [
        { en: "Sending someone to a country they have never heard of is not a policy, it is a disappearance.", ko: "한 번도 들어본 적 없는 나라로 사람을 보내는 것은 정책이 아니라 사라지게 하는 일입니다." },
        { en: "A court order that cannot protect you from a plane is not much of a protection.", ko: "비행기에서 당신을 지켜주지 못하는 법원 명령은 보호라고 하기 어렵습니다." },
        { en: "The law should be tested in court, and the answer has to be clear enough to follow.", ko: "법은 법정에서 검증되어야 하고, 답은 따를 수 있을 만큼 분명해야 합니다." }
      ]
    },
    {
      q: "독감도 코로나도 아닌 ‘미스터리 바이러스’가 돕니다. 원인을 모르는 병이 돌 때 우리는 어떻게 대처해야 할까요?",
      qEn: "A mystery virus that is neither flu nor Covid is going around. How should we respond when we do not know the cause?",
      lines: [
        { en: "Most of the mystery is in the tests, not in the virus.", ko: "미스터리의 대부분은 바이러스가 아니라 검사법 쪽에 있습니다." },
        { en: "Rest, fluids and staying up to date on vaccines still work while we wait for answers.", ko: "답을 기다리는 동안에도 휴식과 수분, 최신 예방접종은 여전히 유효합니다." },
        { en: "The boring advice is usually right, even when the headlines are not.", ko: "재미없는 조언이 대개 맞습니다. 헤드라인이 아니더라도요." }
      ]
    },
    {
      q: "이스라엘에서 네타냐후 총리의 경쟁자가 연정을 구성해 총리 자리를 겨냥하고 있습니다. 민주주의가 흔들릴 때 가장 중요한 것은 무엇일까요?",
      qEn: "In Israel, Netanyahu’s rival is moving closer to unseating him. When a democracy is strained, what matters most?",
      lines: [
        { en: "When people feel the rules are being bent for one man, they take to the streets.", ko: "규칙이 한 사람을 위해 휘어지고 있다고 느낄 때 사람들은 거리로 나갑니다." },
        { en: "Repealing part of a judicial overhaul is a signal, not a solution.", ko: "사법 개혁 일부를 폐지하는 것은 신호일 뿐 해결은 아닙니다." },
        { en: "A confidence vote tests the coalition, but the real test is what happens after it.", ko: "신임투표는 연정을 시험하지만, 진짜 시험은 그 뒤에 벌어지는 일입니다." }
      ]
    },
    {
      q: "후티의 공격으로 리야드의 99층 왕국타워가 피해를 입었습니다. 호텔과 쇼핑몰이 들어선 마천루를 표적으로 삼는 것은 어떤 의미일까요?",
      qEn: "A Houthi attack damaged Riyadh’s 99-story Kingdom Tower. What does it mean to target a skyscraper full of hotels and shops?",
      lines: [
        { en: "A tower with a hotel and a mosque in it is not a military target, whatever the message is.", ko: "호텔과 모스크가 들어선 타워는 어떤 메시지를 담든 군사 목표가 아닙니다." },
        { en: "Cheap drones have made very expensive defenses look fragile.", ko: "값싼 드론이 아주 비싼 방어 체계를 무력하게 보이게 만들었습니다." },
        { en: "When a ragtag insurgency can hit a landmark, the conflict has changed for everyone.", ko: "오합지졸 반군이 랜드마크를 맞힐 수 있다면, 그 분쟁은 모두에게 달라진 것입니다." }
      ]
    }
  ],
  "2026-12-08": [
    {
      q: "30대 중반의 정치인이 상원 진출을 선언했습니다. 정치에서 ‘경험’과 ‘세대 교체’ 중 무엇이 더 중요할까요?",
      qEn: "Which matters more in politics: experience, or a change of generation?",
      lines: [
        { en: "Experience matters, but at some point it turns into an excuse for doing nothing.", ko: "경험도 중요하지만, 어느 순간부터는 아무것도 하지 않는 변명이 됩니다." },
        { en: "She has a point when she says public trust should be earned, not handed down.", ko: "국민의 신뢰는 물려받는 게 아니라 얻어야 한다는 말은 맞습니다." },
        { en: "For me, new faces alone are not a plan.", ko: "제 생각에는 새 얼굴만으로는 계획이 되지 않습니다." }
      ]
    },
    {
      q: "마이크로소프트는 ‘가장 위험한 AI 능력’을 아예 금지하자고 합니다. 혁신이 느려지더라도 선을 그어야 할까요?",
      qEn: "Microsoft wants to ban the most dangerous AI capabilities outright. Should we draw that line, even if it slows innovation?",
      lines: [
        { en: "A ban is easy to announce and hard to enforce.", ko: "금지는 발표하기는 쉽지만 지키게 하기는 어렵습니다." },
        { en: "If we wait until the damage is done, the rules always arrive one step late.", ko: "피해가 생긴 뒤에 규칙을 만들면 언제나 한 걸음 늦습니다." },
        { en: "The harder question is who gets to decide what counts as too dangerous.", ko: "더 어려운 문제는 무엇이 ‘너무 위험하다’인지 누가 정하느냐입니다." }
      ]
    },
    {
      q: "트럼프는 예산안이 통과되지 않으면 우크라이나 지원을 끊겠다고 했습니다. 동맹에 대한 지원을 협상 카드로 쓰는 것은 정당할까요?",
      qEn: "Trump threatened to cut aid to Ukraine over the budget. Is it fair to use support for an ally as a bargaining chip?",
      lines: [
        { en: "It may work once, but it makes every promise we make less believable.", ko: "한 번은 통할지 몰라도, 우리가 하는 모든 약속의 신뢰를 떨어뜨립니다." },
        { en: "Zelensky has heard these signals before, and he answered with patience.", ko: "젤렌스키는 이미 이런 신호를 여러 번 들었고, 인내로 답했습니다." },
        { en: "Europe should ask what it would do if the US actually followed through.", ko: "유럽은 미국이 정말 그렇게 했을 때 무엇을 할지 스스로 물어야 합니다." }
      ]
    },
    {
      q: "딸과 옷을 바꿔 입고 교도소를 걸어 나온 사건입니다. 이것은 교도소의 실패일까요, 가족의 충성일까요?",
      qEn: "A woman walked out of prison in her daughter's clothes. Was this a failure of the prison, or loyalty from her family?",
      lines: [
        { en: "Whatever she was convicted of, the prison failed at the most basic level.", ko: "그녀가 무슨 죄를 지었든, 교도소는 가장 기본적인 부분에서 실패했습니다." },
        { en: "No fifteen-year-old should be put in that position by a parent.", ko: "열다섯 살 아이가 부모 때문에 그런 자리에 서서는 안 됩니다." },
        { en: "It does say something that the people around her were willing to risk everything.", ko: "그 주변 사람들이 모든 것을 걸었다는 점은 분명 의미가 있습니다." }
      ]
    },
    {
      q: "25년 만에 마라이어 캐리가 슈퍼볼 애국가 무대에 돌아옵니다. 세대를 넘어 오래 통하는 목소리는 무엇일까요?",
      qEn: "Mariah Carey returns to the Super Bowl anthem after 25 years. What makes a voice last across generations?",
      lines: [
        { en: "Some songs sound new every December, no matter how many times we hear them.", ko: "어떤 노래는 몇 번을 들어도 매년 12월이면 새롭게 들립니다." },
        { en: "Singing that anthem live is a risk, and that is exactly why people watch.", ko: "그 애국가를 라이브로 부르는 건 위험한 일이고, 그래서 사람들이 봅니다." },
        { en: "Nostalgia sells, but only when the performance still delivers.", ko: "향수는 팔리지만, 무대가 여전히 해내야만 합니다." }
      ]
    }
  ],

  "2026-12-07": [
    {
      q: "대법원이 ‘부모의 권리’를 어디까지 인정해야 할까요? 아이의 안전과 부모의 알 권리 중 무엇이 먼저일까요?",
      qEn: "How far should parents' rights go? When a child's safety and a parent's right to know collide, which comes first?",
      lines: [
        { en: "Parents should know where their child is, but fear is not a reason to out them.", ko: "부모는 아이가 어디 있는지 알아야 하지만, 두려움이 아이를 밝힐 이유가 되지는 않습니다." },
        { en: "The state also has a duty to protect a minor who has nowhere else to go.", ko: "갈 곳 없는 미성년자를 보호할 의무도 국가에 있습니다." },
        { en: "Once you decide where these rights come from, the rest of the case follows.", ko: "이 권리가 어디서 나오는지 정하고 나면 나머지 판단은 따라옵니다." }
      ]
    },
    {
      q: "사상 최대 합병이 ‘가격’에서 무너졌습니다. 한 사람이 이끄는 회사가 이렇게 커지는 것을 걱정해야 할까요?",
      qEn: "The biggest merger in history fell apart over price. Should we worry when one person controls companies this large?",
      lines: [
        { en: "He runs both companies and still could not set the price on his own.", ko: "그는 두 회사를 모두 이끌면서도 가격을 혼자 정할 수 없었습니다." },
        { en: "At a certain size, one CEO's decisions stop being a private matter.", ko: "어느 규모를 넘으면 한 CEO의 결정은 더 이상 개인적인 일이 아닙니다." },
        { en: "The market said no this time, but nothing structural has changed.", ko: "이번에는 시장이 거절했지만, 구조적으로 달라진 것은 없습니다." }
      ]
    },
    {
      q: "ICE 요원의 총격 사건에서 당국과 목격자의 진술이 다릅니다. 무엇이 진실을 밝혀 줄 수 있을까요?",
      qEn: "In the ICE shooting, the agency and a witness tell different stories. What would settle the truth?",
      lines: [
        { en: "Body camera footage should settle this, and it should be released quickly.", ko: "바디캠 영상이면 정리될 문제이고, 빨리 공개되어야 합니다." },
        { en: "Two people can watch the same minute and come away with different stories.", ko: "같은 1분을 보고도 서로 다른 이야기를 하게 될 수 있습니다." },
        { en: "Until the facts are clear, both accounts deserve to be heard.", ko: "사실이 분명해질 때까지는 양쪽 말을 다 들어야 합니다." }
      ]
    },
    {
      q: "지하철에서 사람을 때려 숨지게 한 10대들의 혐의가 살인으로 바뀌었습니다. 어린 나이는 형량에서 얼마나 고려되어야 할까요?",
      qEn: "Teenagers now face murder charges in the subway killing. How much should their age count when they are sentenced?",
      lines: [
        { en: "A thirteen-year-old can still know exactly what he is doing.", ko: "열세 살도 자기 행동이 무엇인지 정확히 알 수 있습니다." },
        { en: "Trying children as adults feels like giving up on them.", ko: "아이를 성인으로 재판하는 것은 그 아이를 포기하는 것처럼 느껴집니다." },
        { en: "The victim's family waited a week for him to die, and the law should reflect that.", ko: "피해자 가족은 일주일을 기다려야 했습니다. 법이 그 무게를 반영해야 합니다." }
      ]
    },
    {
      q: "12년 만에 MH370 수색이 다시 시작되었습니다. 유가족에게 ‘끝’은 무엇일까요?",
      qEn: "The search for MH370 has restarted after 12 years. What would closure even mean for the families?",
      lines: [
        { en: "For the families, not knowing is a wound that never closes.", ko: "유가족에게 모른다는 것은 아물지 않는 상처입니다." },
        { en: "Sixty days of searching may not be enough, but doing nothing is worse.", ko: "60일 수색으로는 부족할 수 있지만, 아무것도 하지 않는 것이 더 나쁩니다." },
        { en: "At some point we have to ask whether another search is hope or false hope.", ko: "어느 시점에는 또 한 번의 수색이 희망인지, 거짓 희망인지 물어야 합니다." }
      ]
    }
  ],

  "2026-12-04": [
    {
      q: "11월에 6,000개의 일자리가 사라졌습니다. 이것은 소비자의 침체일까요, AI의 그림자일까요?",
      qEn: "The US lost 6,000 jobs in November. Is this a cautious consumer, or the shadow of AI?",
      lines: [
        { en: "People are not losing their jobs yet, they are just not spending.", ko: "사람들은 아직 일자리를 잃은 게 아니라, 지출을 줄이고 있을 뿐입니다." },
        { en: "Every company I talk to is asking what AI can replace first.", ko: "제가 만나는 회사는 모두 AI로 무엇을 먼저 대체할 수 있는지 묻습니다." },
        { en: "One month of numbers is a signal, not a verdict.", ko: "한 달치 숫자는 신호일 뿐 판결은 아닙니다." }
      ]
    },
    {
      q: "볼턴 전 보좌관은 가족에게 보낸 메모 때문에 기밀 유출로 재판을 받습니다. 어디까지가 실수이고 어디부터 범죄일까요?",
      qEn: "John Bolton faces sentencing over notes he sent to his family. Where is the line between carelessness and a crime?",
      lines: [
        { en: "A diary-like note to your own family is still a classified document if it contains secrets.", ko: "가족에게 보낸 일기 같은 메모라도 기밀이 담겨 있으면 기밀 문서입니다." },
        { en: "Five years feels heavy for something no outsider ever read.", ko: "외부인이 읽지도 않은 일에 5년은 무겁게 느껴집니다." },
        { en: "The threats against his family make this a strange case to judge.", ko: "가족에 대한 위협이 있었던 점 때문에 판단하기 어려운 사건입니다." }
      ]
    },
    {
      q: "트럼프가 젠슨 황을 ‘베이브 루스’라고 불렀습니다. 한 사람에게 이렇게 의존하는 산업은 건강한가요?",
      qEn: "Trump called Jensen Huang the Babe Ruth of chips. Is an industry healthy when it depends so much on one person?",
      lines: [
        { en: "You can root for the player and still worry about the team.", ko: "선수를 응원하면서도 팀을 걱정할 수 있습니다." },
        { en: "If one person is the whole strategy, that is a risk, not a strength.", ko: "한 사람이 전략의 전부라면 그것은 강점이 아니라 위험입니다." },
        { en: "Washington likes a hero until it needs someone to blame.", ko: "워싱턴은 영웅을 좋아하지만, 탓할 사람이 필요해질 때까지입니다." }
      ]
    },
    {
      q: "러시아의 비밀도시 사로프에서 다섯 명이 숨졌습니다. 비밀 시설의 사고는 어디까지 공개되어야 할까요?",
      qEn: "Five people died at a secretive Russian facility in Sarov. How much should a closed city have to disclose?",
      lines: [
        { en: "They called it non-nuclear before they admitted that people had died.", ko: "사람이 죽었다고 밝히기 전에 비핵이라고 먼저 말했습니다." },
        { en: "In a closed city, any official statement is already unusual.", ko: "폐쇄도시에서 공식 발표가 나온 것 자체가 이례적입니다." },
        { en: "The families deserve a real explanation, not a press line.", ko: "가족에게는 보도용 문구가 아니라 진짜 설명이 필요합니다." }
      ]
    },
    {
      q: "중국은 휴머노이드 로봇이 ‘과잉 교감’하지 못하도록 규칙을 만들고 있습니다. 로봇의 위로는 어디까지 허용되어야 할까요?",
      qEn: "China wants rules against robots offering excessive companionship. How much comfort should a robot be allowed to give?",
      lines: [
        { en: "A robot that keeps saying it is a machine is still the one you want to talk to at 3 a.m.", ko: "계속 기계라고 말하는 로봇이라도 새벽 3시에 이야기하고 싶은 상대는 그 로봇입니다." },
        { en: "Rules like this protect people, but they also admit something uncomfortable.", ko: "이런 규칙은 사람을 보호하지만, 불편한 사실도 인정하는 셈입니다." },
        { en: "If we need a law to stop us from falling for machines, we should ask why.", ko: "기계에 빠지지 않으려고 법이 필요하다면, 그 이유를 먼저 물어야 합니다." }
      ]
    }
  ]
};
