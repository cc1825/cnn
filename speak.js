/* 데일리 모닝 CNN — 편별 '오늘의 주제로 말해 보기'.
   편마다 토론·의견 질문 5개(한국어 먼저)와, 그 질문에 답할 때 바로 쓸 수 있는 영어 문장 2~3개 + 한국어 해석.
   앱은 window.CNN5_SPEAK[에피소드 날짜] 를 읽는다. 새 에피소드에 이 항목이 없으면 '말해 보기' 자리는 숨겨진다.
   data.js 는 build/make_data6.py 가 다시 만들므로 이 파일은 따로 둔다(빌드에 덮이지 않는다). */
window.CNN5_SPEAK = {
  "2027-01-01-1": [
    {
      q: "매일 스트릭과 단체 채팅으로 초연결 사회에 살면서도 외로움의 위기에 있다고 합니다. 늘 연락하지 않으면서 진짜로 연결되는 비결은 뭘까요?",
      qEn: "We live in a hyper-connected society yet face a loneliness crisis. How can we stay truly connected without being in constant contact?",
      lines: [
        { en: "We can skip the small talk and dive right into a deeper conversation.", ko: "스몰토크를 건너뛰고 바로 깊은 대화로 들어갈 수 있습니다." },
        { en: "Tiny gestures like sending an article or a reel can keep a relationship alive.", ko: "기사나 릴스를 보내는 작은 몸짓이 관계를 살려 둘 수 있습니다." },
        { en: "Being in constant contact is not the same as being truly connected.", ko: "늘 연락하고 지내는 것과 진짜로 연결돼 있는 것은 다릅니다." }
      ]
    },
    {
      q: "애덤 그랜트는 삶의 관계를 함께 노는 '팔', 목표를 좇는 '동맹', 속을 나누는 '동반자'로 나눕니다. 지금 당신에게 가장 필요한 관계는 어느 쪽인가요?",
      qEn: "Adam Grant divides our relationships into pals, allies, and companions. Which kind do you need most right now?",
      lines: [
        { en: "I think I have a lot of allies but very few real companions.", ko: "저는 동맹은 많은데 진짜 동반자는 거의 없는 것 같습니다." },
        { en: "A pal is someone you simply have fun with, and that is enough.", ko: "팔은 그냥 함께 즐거운 사람이고, 그걸로 충분합니다." },
        { en: "We often put too much pressure on one person to be everything to us.", ko: "우리는 종종 한 사람에게 모든 것이 되어 달라고 너무 큰 압력을 줍니다." }
      ]
    },
    {
      q: "누군가 속마음을 털어놓을 때 곧바로 자기 이야기로 돌려 버리는 '대화의 나르시시즘'이 위험 신호라고 합니다. 상대가 상처를 나눌 때 어떻게 반응하는 게 맞을까요?",
      qEn: "Conversational narcissism is a red flag when someone opens up to you. How should you respond when they share something vulnerable?",
      lines: [
        { en: "I should ask whether they want a soapbox, a tissue box, or a toolbox.", ko: "상대가 연단이 필요한지, 티슈가 필요한지, 아니면 공구함이 필요한지 물어봐야 합니다." },
        { en: "Instead of turning it to myself, I want to show an empathetic response.", ko: "이야기를 내 쪽으로 돌리지 않고 공감하는 반응을 보이고 싶습니다." },
        { en: "Sometimes people just want a fun distraction, not a solution.", ko: "때로는 사람들이 해결책이 아니라 그냥 재미있는 기분 전환을 원합니다." }
      ]
    },
    {
      q: "잘 맞는 궁합은 예측하기 어렵지만 '안 맞을 사람'은 걸러 낼 수 있다고 합니다. 배우자나 친구를 고를 때 무엇을 가장 중요하게 보시나요?",
      qEn: "Compatibility is hard to predict, but incompatibility is easier to spot. What matters most to you when choosing a partner or a friend?",
      lines: [
        { en: "I think what is truly unacceptable in a partner is a pretty short list.", ko: "제 생각에는 파트너에게 정말 받아들일 수 없는 것들은 꽤 짧은 목록입니다." },
        { en: "We can screen out people who do not share our common values.", ko: "공통된 가치관이 없는 사람들은 미리 걸러 낼 수 있습니다." },
        { en: "Thinking of my friends, everyone is really different, and I like that.", ko: "제 친구들을 떠올리면 다들 정말 다르고, 저는 그게 좋습니다." }
      ]
    },
    {
      q: "명절에 정치 때문에 가족 식탁이 얼어붙기 쉽습니다. 애덤 그랜트는 '정치인이 아닌 사람 중 누구를 대통령으로?'라는 게임을 권합니다. 당신의 가족과 친구는 무엇을 함께하면 가까워질까요?",
      qEn: "Politics often freezes the holiday dinner table. Adam Grant suggests a game: who would you elect president if it could be anyone? What brings your family or friends closer?",
      lines: [
        { en: "We should spend time with family a little more like we would with friends.", ko: "가족과 보내는 시간을 친구와 보낼 때처럼 좀 더 꾸려 보면 좋겠습니다." },
        { en: "Finding shared role models can give us a good foundation for the future.", ko: "함께 우러러볼 롤모델을 찾으면 앞으로의 좋은 바탕이 됩니다." },
        { en: "Even when we disagree, we can find some common ground.", ko: "의견이 다르더라도 우리는 공통점을 찾을 수 있습니다." }
      ]
    }
  ],
  "2026-12-15-3": [
    {
      q: "연방 요원이 시민 총격 사망으로 주 검찰에 기소됐습니다. 연방 요원의 직무 행위를 주 법원이 심판하는 것, 어떻게 보시나요?",
      qEn: "A federal agent has been charged by a state for a shooting death. Should states be able to prosecute federal officers?",
      lines: [
        { en: "Federal officers should answer to the law like everyone else.", ko: "연방 요원도 다른 사람처럼 법의 심판을 받아야 합니다." },
        { en: "A state prosecution can protect local trust in policing.", ko: "주 검찰의 기소는 지역 사회의 경찰 신뢰를 지켜 줄 수 있습니다." },
        { en: "If every state can charge federal agents, federal work becomes impossible.", ko: "모든 주가 연방 요원을 기소할 수 있다면 연방 업무는 불가능해집니다." },
      ]
    },
    {
      q: "FDA가 여러 암을 한 번에 찾는 혈액검사를 승인했습니다. 이런 검사를 받아 보시겠어요?",
      qEn: "The FDA approved a blood test that screens for several cancers at once. Would you take it?",
      lines: [
        { en: "I would take it, but I would not skip my regular screening.", ko: "저는 받아 보겠지만 정기 검진을 건너뛰지는 않겠습니다." },
        { en: "A negative result can give false comfort, so the doctor's advice still matters.", ko: "음성 결과는 안심을 잘못 줄 수 있어 의사의 판단이 여전히 중요합니다." },
        { en: "The price matters more than the science for most families.", ko: "대부분의 가정에는 과학보다 가격이 더 중요합니다." },
      ]
    },
    {
      q: "G20이 끝났지만 미국 협상 대표들은 러시아의 침공이 불법인지 말하지 않았습니다. 중재자는 정치적 판단을 피해도 될까요?",
      qEn: "The U.S. negotiators refused to say whether Russia's invasion is illegal. Should mediators stay away from political judgments?",
      lines: [
        { en: "A mediator who cannot name the aggressor is not neutral, only silent.", ko: "침략자를 말하지 못하는 중재자는 중립이 아니라 침묵일 뿐입니다." },
        { en: "Staying quiet can keep both sides at the table.", ko: "조용히 있는 것이 양측을 협상 테이블에 붙잡아 둘 수 있습니다." },
        { en: "Facts are not politics, and calling an invasion illegal is a fact.", ko: "사실은 정치가 아니고, 침공을 불법이라 부르는 것은 사실입니다." },
      ]
    },
    {
      q: "우크라이나 포로 500명이 벨라루스 국경에서 교환됐습니다. 전쟁 중 포로 교환은 무엇을 바꿀까요?",
      qEn: "Five hundred Ukrainian prisoners came home in the largest swap of the war. What does a prisoner exchange change?",
      lines: [
        { en: "Bringing people home keeps the country willing to keep fighting.", ko: "사람들을 집으로 돌려보내는 일은 국민이 계속 싸울 의지를 갖게 합니다." },
        { en: "Every exchange also returns soldiers who will fight again.", ko: "모든 교환은 다시 싸울 병사들을 돌려보내기도 합니다." },
        { en: "A swap is a small piece of trust, and trust is what a ceasefire needs.", ko: "교환은 작은 신뢰의 조각이고, 그 신뢰가 휴전에 필요합니다." },
      ]
    },
    {
      q: "보이저 1호가 다시 신호를 보냈습니다. 48시간을 기다려야 답이 오는 탐사선을 계속 관리할 가치가 있을까요?",
      qEn: "Voyager 1 is answering again, with a 48-hour round trip for every command. Is it worth keeping alive?",
      lines: [
        { en: "The cost is tiny, and the mission still teaches us about deep space.", ko: "비용은 적고, 이 임무는 여전히 심우주에 대해 가르쳐 줍니다." },
        { en: "Every year we keep it alive is a year we prove we can fix things far away.", ko: "1년 더 살려 두는 것은 멀리 있는 것을 고칠 수 있음을 증명하는 1년입니다." },
        { en: "There is also value in letting a machine rest after doing its job.", ko: "임무를 마친 기계를 쉬게 하는 것에도 의미가 있습니다." },
      ]
    },
  ],
  "2026-12-16-1": [
    {
      q: "뉴욕타임스가 젠슨 황의 추가 외도 보도를 냈습니다. 기업 CEO의 사생활은 어디까지 공적 논의의 대상일까요?",
      qEn: "The New York Times reports more affairs by Nvidia's CEO. How much of a CEO's private life is a public matter?",
      lines: [
        { en: "When national security is involved, private conduct becomes public business.", ko: "국가 안보가 걸려 있으면 사생활도 공적 문제가 됩니다." },
        { en: "A CEO's judgment at home is a signal of judgment at work.", ko: "CEO의 사생활 판단은 업무 판단의 신호입니다." },
        { en: "Private life should stay private unless it breaks the law.", ko: "법을 어기지 않았다면 사생활은 사생활로 남아야 합니다." },
      ]
    },
    {
      q: "브루클린 셰프가 지하철에서 숨진 뒤 뉴욕이 3억 5천만 달러를 개찰구에 씁니다. 무임승차를 막는 것이 안전을 높일까요?",
      qEn: "New York is spending $350 million on fare gates after a subway killing. Does stopping fare evasion make riders safer?",
      lines: [
        { en: "Most violent crimes in the subway start with someone who did not pay.", ko: "지하철 강력 범죄의 대부분은 요금을 내지 않은 사람에게서 시작됩니다." },
        { en: "Gates cost a lot of money that could pay for more police or lights.", ko: "개찰구는 경찰이나 조명에 쓸 수 있는 큰돈을 씁니다." },
        { en: "Safety is about how a station feels, not just who gets in.", ko: "안전은 누가 들어오는가뿐 아니라 역이 어떻게 느껴지는가의 문제입니다." },
      ]
    },
    {
      q: "특수부대 병사가 자기가 참여한 작전에 예측 시장으로 베팅해 40만 달러를 땄습니다. 이건 범죄일까요, 요행일까요?",
      qEn: "A Special Forces soldier bet on his own mission and made $400,000. Crime or luck?",
      lines: [
        { en: "Betting on a mission you can influence is a conflict of interest.", ko: "자기가 영향을 줄 수 있는 작전에 거는 것은 이해충돌입니다." },
        { en: "It becomes a crime the moment classified information is used.", ko: "기밀 정보를 쓰는 순간 그것은 범죄가 됩니다." },
        { en: "The market, not the soldier, decided the payout.", ko: "지급액을 정한 것은 병사가 아니라 시장입니다." },
      ]
    },
    {
      q: "두 번의 사형 집행에서 살아남은 수감자의 변호인들이 의료 기록 공개를 요구합니다. 교정 당국은 어디까지 공개해야 할까요?",
      qEn: "Lawyers for an inmate who survived two executions want her medical records. How much should prisons release?",
      lines: [
        { en: "If the state treats a prisoner, the public should be able to see how.", ko: "주가 수감자를 치료한다면 국민은 그 방식을 볼 수 있어야 합니다." },
        { en: "Medical records are private, even for people in prison.", ko: "의료 기록은 수감자에게도 사적인 것입니다." },
        { en: "The court ordered the records, so the state should simply hand them over.", ko: "법원이 기록을 명령했으니 주는 그냥 넘겨야 합니다." },
      ]
    },
    {
      q: "라과디아 공항 충돌 사고 뒤 근무시간 기록 사기로 6명이 해고됐습니다. 관제사의 근무 기록은 어떻게 검증해야 할까요?",
      qEn: "Six people were fired for timecard fraud after the LaGuardia collision. How should we verify controllers' hours?",
      lines: [
        { en: "Electronic records with an independent audit would close the loophole.", ko: "독립 감사가 붙은 전자 기록이 구멍을 막을 것입니다." },
        { en: "Understaffed towers create pressure to fake the records.", ko: "인력이 부족한 관제탑이 기록을 조작하라는 압력을 만듭니다." },
        { en: "Punishing six people does not fix a system that let them do it.", ko: "6명을 벌하는 것으로 그들이 그렇게 할 수 있게 한 시스템이 고쳐지지는 않습니다." },
      ]
    },
  ],
  "2026-12-16-2": [
    {
      q: "네 개 주가 위험한 AI 모델을 막으려 소송을 냈습니다. AI 규제는 연방이 맡아야 할까요, 주가 맡아야 할까요?",
      qEn: "Four states are suing to block high-risk AI models. Should AI rules come from Washington or from the states?",
      lines: [
        { en: "AI does not stop at a state line, so the rules should not either.", ko: "AI는 주 경계에서 멈추지 않으니 규칙도 거기서 멈추면 안 됩니다." },
        { en: "States move faster than Congress, and speed matters with new technology.", ko: "주는 의회보다 빠르게 움직이고, 신기술에서는 속도가 중요합니다." },
        { en: "A patchwork of state rules makes it impossible to build anything.", ko: "주마다 다른 규칙은 무엇도 만들 수 없게 만듭니다." },
      ]
    },
    {
      q: "엡스타인 수사 기록 공개 법안이 오늘 효력이 발생합니다. 기록을 다 공개하는 것이 옳을까요?",
      qEn: "The Epstein records bill becomes law today. Should all of the files be released?",
      lines: [
        { en: "Victims' names should be protected even when the files are public.", ko: "기록이 공개되더라도 피해자의 이름은 보호돼야 합니다." },
        { en: "The public paid for the investigation, so the public should see it.", ko: "국민이 수사를 위해 세금을 냈으니 국민이 봐야 합니다." },
        { en: "Redactions are where secrets hide, so every page needs a reason.", ko: "가림막 뒤에 비밀이 숨으니, 모든 페이지에 이유가 있어야 합니다." },
      ]
    },
    {
      q: "65년 연속 통과해 온 국방수권법이 하원 절차 표결에서 무너졌습니다. 이런 관행이 깨지는 것은 문제일까요?",
      qEn: "The defense bill that passed for 65 straight years just failed in the House. Is breaking that habit a problem?",
      lines: [
        { en: "A bill that always passes is a bill nobody really debates.", ko: "늘 통과하는 법안은 아무도 제대로 토론하지 않는 법안입니다." },
        { en: "The military needs predictable budgets, and this adds uncertainty.", ko: "군은 예측 가능한 예산이 필요하고, 이 일은 불확실성을 더합니다." },
        { en: "Blocking a procedural vote is not the same as fixing the bill.", ko: "절차 표결을 막는 것은 법안을 고치는 것과 다릅니다." },
      ]
    },
    {
      q: "대법원이 트랜스젠더 상대와의 경기를 거르려는 레슬러의 신청을 받아들이지 않았습니다. 스포츠에서 공정함은 무엇일까요?",
      qEn: "The Supreme Court declined a wrestler's request to skip matches against transgender opponents. What is fairness in sport?",
      lines: [
        { en: "Fairness means every athlete competes under the same rules.", ko: "공정함은 모든 선수가 같은 규칙에서 겨루는 것을 뜻합니다." },
        { en: "Fairness also means nobody is put in danger to compete.", ko: "공정함은 누구도 위험을 무릅쓰고 겨루지 않게 하는 것이기도 합니다." },
        { en: "Courts are a poor place to settle questions about sport.", ko: "법원은 스포츠에 관한 문제를 정하기에 좋은 자리가 아닙니다." },
      ]
    },
    {
      q: "플로리다의 애완 너구리가 생후 4개월 아기를 숨지게 했습니다. 야생동물을 집에서 기르는 것은 어디까지 허용돼야 할까요?",
      qEn: "A pet raccoon in Florida killed a four-month-old baby. How far should keeping wild animals at home be allowed?",
      lines: [
        { en: "A wild animal in a house with children is a risk nobody should take.", ko: "아이가 있는 집의 야생동물은 누구도 감수해서는 안 될 위험입니다." },
        { en: "Licensing and inspections would catch the worst cases.", ko: "허가와 점검이 최악의 사례를 걸러 낼 것입니다." },
        { en: "The blame belongs to the daycare that was not licensed at all.", ko: "책임은 허가도 받지 않은 그 어린이집에 있습니다." },
      ]
    },
  ],
  "2026-12-14-3": [
    {
      q: "G20 정상회의가 트럼프 대통령 소유의 골프장에서 열렸습니다. 국제회의를 지도자의 사업장에서 여는 것, 어디까지 괜찮을까요?",
      qEn: "The G20 was held at a golf club owned by the host president. Where is the line for a leader hosting a world summit on his own property?",
      lines: [
        { en: "The room where leaders meet should not belong to one of them.", ko: "지도자들이 만나는 방이 그중 한 사람의 소유여서는 안 됩니다." },
        { en: "A golf club is not neutral ground, and neutrality is part of the meeting.", ko: "골프장은 중립지가 아니고, 중립성은 회의의 일부입니다." },
        { en: "The guests paid nothing, but the host's brand got the world's attention.", ko: "손님들은 돈을 내지 않았지만 주최자의 브랜드는 전 세계의 주목을 받았습니다." }
      ]
    },
    {
      q: "푸틴은 화상으로 참석해 침공을 '자결권을 지키는 일'이라고 했고, 우크라이나 대표는 초청되지 않았습니다. 당사자가 없는 회의는 무엇을 할 수 있을까요?",
      qEn: "Putin joined by video to defend the invasion while Ukraine was not invited. What can a summit achieve without the party at war?",
      lines: [
        { en: "You cannot settle a war in a room where one side is missing.", ko: "한쪽이 빠진 방에서는 전쟁을 끝낼 수 없습니다." },
        { en: "Letting an aggressor speak is not the same as giving him the floor.", ko: "침략자가 말하게 하는 것과 그에게 발언권을 주는 것은 다릅니다." },
        { en: "The leaders who clapped back showed that silence was also a choice.", ko: "맞받아친 지도자들은 침묵도 하나의 선택임을 보여 줬습니다." }
      ]
    },
    {
      q: "미국 대법원이 공립학교 교실의 십계명 게시를 일단 허용했습니다. 교실에 종교적 상징을 두는 일, 어디까지 허용해야 할까요?",
      qEn: "The Supreme Court let Texas schools keep the Ten Commandments on classroom walls, for now. How far should religious symbols go in public schools?",
      lines: [
        { en: "History can be taught without making a classroom feel like a church.", ko: "역사는 교실을 교회처럼 만들지 않고도 가르칠 수 있습니다." },
        { en: "A symbol on the wall is quiet, but it still speaks to every student.", ko: "벽의 상징은 조용하지만 모든 학생에게 말을 겁니다." },
        { en: "The court did not decide the principle; it only delayed the question.", ko: "법원은 원칙을 정하지 않았고 질문만 미뤘습니다." }
      ]
    },
    {
      q: "AI 도구로 미국 정부 웹사이트 80여 곳이 몇 시간 만에 뚫렸습니다. AI는 사이버 공격을 얼마나 바꿔 놓았다고 보세요?",
      qEn: "Hackers breached more than 80 federal websites in hours with an AI tool. How much has AI changed the balance in cyber attacks?",
      lines: [
        { en: "AI does not make hackers smarter; it makes them faster.", ko: "AI는 해커를 더 똑똑하게 만드는 게 아니라 더 빠르게 만듭니다." },
        { en: "Defense still runs on people, while the attack now runs on a tool.", ko: "방어는 여전히 사람으로 돌아가는데 공격은 이제 도구로 돌아갑니다." },
        { en: "Eighty sites in a few hours is a warning, not a one-time accident.", ko: "몇 시간에 80개 사이트는 경고이지 일회성 사고가 아닙니다." }
      ]
    },
    {
      q: "민주당이 2028년 전당대회를 필라델피아에서 열기로 했습니다. 도시를 고르는 일은 당에 어떤 의미가 있을까요?",
      qEn: "Democrats chose Philadelphia for their 2028 convention. What does the host city actually say about a party?",
      lines: [
        { en: "A convention city is a message about who the party wants to reach.", ko: "전당대회 도시는 당이 누구에게 닿고 싶은지를 보여 주는 메시지입니다." },
        { en: "Going back to a battleground state is safer than making a statement.", ko: "경합주로 돌아가는 것은 새 메시지를 만드는 것보다 안전한 선택입니다." },
        { en: "The room matters less than what is said in it.", ko: "방보다 그 안에서 하는 말이 더 중요합니다." }
      ]
    }
  ],
  "2026-12-15-1": [
    {
      q: "트럼프 대통령과 시진핑 주석이 G20 뒤 단독 만찬을 합니다. 무역 휴전 연장을 두고, 무엇을 먼저 확인해야 할까요?",
      qEn: "Trump and Xi meet for a private dinner after the G20, with the trade truce expiring next month. What should we watch first?",
      lines: [
        { en: "A dinner is a signal, not a deal.", ko: "만찬은 신호이지 합의가 아닙니다." },
        { en: "If the truce is extended, the question is what each side gave up.", ko: "휴전이 연장된다면 양쪽이 무엇을 내줬는지가 문제입니다." },
        { en: "One dinner cannot fix a relationship built on tariffs.", ko: "만찬 한 번으로 관세 위에 쌓인 관계를 고칠 수는 없습니다." }
      ]
    },
    {
      q: "JFK 공항에서 두 비행기 꼬리가 지상에서 충돌했습니다. 공항 안전에서 가장 중요한 것은 무엇이라고 생각하세요?",
      qEn: "Two planes clipped tails on the ground at JFK. What matters most in airport safety?",
      lines: [
        { en: "Most runway accidents start with a small lapse on the ground.", ko: "활주로 사고는 대부분 지상에서의 작은 방심에서 시작됩니다." },
        { en: "Three minor injuries is luck, not a safety system.", ko: "가벼운 부상 세 명은 행운이지 안전 시스템이 아닙니다." },
        { en: "The answer has to come before the next close call.", ko: "답은 다음 아슬아슬한 순간이 오기 전에 나와야 합니다." }
      ]
    },
    {
      q: "크리스타 파이크의 변호인은 외부 심리학자에게 진단을 받게 해 달라고 합니다. 사형수의 정신 건강은 누가 판단해야 할까요?",
      qEn: "Christa Pike's lawyers want outside psychologists to examine her. Who should decide on a death row inmate's mental health care?",
      lines: [
        { en: "When the state is both the client and the doctor, independence matters.", ko: "주가 의뢰인이자 의사일 때는 독립성이 중요합니다." },
        { en: "A second opinion is not a threat to care; it is part of it.", ko: "2차 소견은 치료를 위협하는 게 아니라 치료의 일부입니다." },
        { en: "The person whose life is at stake should not lose the argument by default.", ko: "목숨이 걸린 사람이 기본값으로 논쟁에서 지면 안 됩니다." }
      ]
    },
    {
      q: "러트닉 상무장관이 엔비디아 사건 뒤 상원의원들에게 직접 연락하고 있습니다. 청문회 전에 의원들과 접촉하는 일, 어떻게 봐야 할까요?",
      qEn: "Lutnick is calling senators before his hearing on chip export controls. How should we read that?",
      lines: [
        { en: "Talking to the people who will question you is normal, but it is still lobbying.", ko: "자신을 추궁할 사람과 이야기하는 건 정상이지만 여전히 로비입니다." },
        { en: "The hearing should test the policy, not the relationships.", ko: "청문회는 관계가 아니라 정책을 시험해야 합니다." },
        { en: "If export controls were delayed, the record will show who asked.", ko: "수출 통제가 늦춰졌다면 기록이 누가 요청했는지 보여 줄 것입니다." }
      ]
    },
    {
      q: "법원이 절차 문제로 코미 전 FBI 국장 기소를 기각했습니다. 혐의가 아니라 절차로 끝나는 재판, 어떻게 생각하세요?",
      qEn: "A judge dismissed the Comey case because prosecutors missed the proper procedure. What do you think of cases decided on process?",
      lines: [
        { en: "Procedure is not a technicality; it is the rule that applies to everyone.", ko: "절차는 형식이 아니라 모두에게 적용되는 규칙입니다." },
        { en: "If the deadline was missed, the failure belongs to the prosecutors.", ko: "기한을 놓쳤다면 그 실패는 검찰의 몫입니다." },
        { en: "A dismissal on process does not prove innocence.", ko: "절차상 기각이 무죄를 뜻하지는 않습니다." }
      ]
    }
  ],
  "2026-12-15-2": [
    {
      q: "G20 마지막 날의 진짜 무대는 트럼프와 시진핑의 비공개 만찬입니다. 공개 회의와 비공개 만찬, 어느 쪽을 더 믿으시나요?",
      qEn: "The real event at the G20 may be a private dinner between Trump and Xi. Which do you trust more, the open session or the private meal?",
      lines: [
        { en: "The public session is for the record; the dinner is for the deal.", ko: "공개 회의는 기록을 위한 것이고 만찬은 거래를 위한 것입니다." },
        { en: "What is agreed over dinner still has to survive the morning.", ko: "만찬에서 합의한 것은 다음 날 아침에도 살아남아야 합니다." },
        { en: "A fourth meeting means the first three did not settle much.", ko: "네 번째 만남이라는 건 앞의 세 번이 많은 걸 끝내지 못했다는 뜻입니다." }
      ]
    },
    {
      q: "기록적인 엘니뇨가 동부 해안의 겨울 폭풍을 바꿀 수 있다고 합니다. 이런 예측을 어떻게 받아들이시나요?",
      qEn: "Forecasters say a strong El Nino could change the East Coast's winter storms. How do you use a forecast like that?",
      lines: [
        { en: "A forecast is a range of possibilities, not a promise.", ko: "예측은 가능성의 범위이지 약속이 아닙니다." },
        { en: "The right response to uncertainty is preparation, not panic.", ko: "불확실성에 대한 올바른 대응은 준비이지 공포가 아닙니다." },
        { en: "Snow needs cold air, and warm oceans do not always supply it.", ko: "눈에는 한기가 필요하고 따뜻한 바다는 그것을 늘 주지 않습니다." }
      ]
    },
    {
      q: "뉴섬 주지사가 548명의 사형수를 가석방 없는 종신형으로 감형하려 합니다. 대량 감형, 찬성하시나요?",
      qEn: "Newsom is one vote away from commuting 548 death sentences to life without parole. Do you support a mass commutation?",
      lines: [
        { en: "If the death penalty is wrong, the number of people affected is not the problem.", ko: "사형제가 틀렸다면 영향을 받는 사람 수는 문제가 아닙니다." },
        { en: "Life without parole still keeps the public safe.", ko: "가석방 없는 종신형도 사회를 안전하게 지킵니다." },
        { en: "Families deserve to be heard, even when the decision goes the other way.", ko: "결정이 반대로 가더라도 유족의 목소리는 들려야 합니다." }
      ]
    },
    {
      q: "70세 여성이 테이저를 세 번 맞은 영상 뒤로 경찰서 전원이 사퇴했습니다. 이런 사건은 무엇으로 막을 수 있을까요?",
      qEn: "An entire police department resigned after a 70-year-old woman was tased three times. What would actually prevent this?",
      lines: [
        { en: "Training decides what an officer does in the first thirty seconds.", ko: "경관이 처음 30초에 무엇을 하는지는 훈련이 정합니다." },
        { en: "Resigning is not accountability; an investigation is.", ko: "사퇴는 책임이 아니고 수사가 책임입니다." },
        { en: "A ticket was enough, and everyone in that video knew it.", ko: "딱지 한 장이면 충분했고, 그 영상 속 모두가 그것을 알고 있었습니다." }
      ]
    },
    {
      q: "비트코인이 1년 새 절반으로 떨어졌고, 양자컴퓨터가 암호를 뚫을 수 있다는 두려움이 커지고 있습니다. 기술의 약점을 알게 되면 어떻게 해야 할까요?",
      qEn: "Bitcoin has halved in a year, and investors fear quantum computers could break its math. What should a community do when it learns its own weakness?",
      lines: [
        { en: "Fixing a weakness early is cheaper than explaining it later.", ko: "약점은 일찍 고치는 것이 나중에 설명하는 것보다 쌉니다." },
        { en: "A system without a leader must still find a way to decide.", ko: "지도자가 없는 시스템도 결정하는 방법을 찾아야 합니다." },
        { en: "The thing that made Bitcoin attractive is now slowing it down.", ko: "비트코인을 매력적으로 만든 것이 이제 발목을 잡습니다." }
      ]
    }
  ],
  "2026-12-14-1": [
    {
      q: "트럼프 대통령이 G20 정상회의를 자기 골프장에서 열었습니다. 국제회의 장소로 자기 사업장을 쓰는 일, 어디까지 괜찮을까요?",
      qEn: "President Trump is hosting the G20 at his own golf club. Where should the line be between a leader's property and a national event?",
      lines: [
        { en: "If the venue belongs to the host, every guest is also a customer.", ko: "장소가 주최자의 소유라면, 모든 손님이 동시에 손님이 아니라 고객이 됩니다." },
        { en: "The cost of the event is public, but the profit from it is private.", ko: "행사 비용은 공적이지만 그 이익은 사적입니다." },
        { en: "A neutral room is not a luxury; it is part of what makes the meeting fair.", ko: "중립적인 회의장은 사치가 아니라 회의를 공정하게 만드는 조건입니다." }
      ]
    },
    {
      q: "백악관은 이번 G20에서 기후와 사회 문제를 논의에서 뺐습니다. 국제회의에서 무엇을 빼면 안 된다고 생각하세요?",
      qEn: "The White House says climate and social issues are off the table at this G20. What should never be dropped from a world leaders' agenda?",
      lines: [
        { en: "Trade and war are urgent, but climate decides what is left to trade in.", ko: "무역과 전쟁은 급하지만, 기후는 무엇을 거래할 수 있을지 자체를 정합니다." },
        { en: "If the biggest economies skip a topic, the smaller ones pay for it.", ko: "가장 큰 경제들이 어떤 의제를 건너뛰면 작은 나라들이 그 값을 치릅니다." },
        { en: "Leaders chose what to talk about; the world does not get to choose what happens next.", ko: "무엇을 논의할지는 지도자들이 골랐지만, 다음에 무슨 일이 생길지는 고를 수 없습니다." }
      ]
    },
    {
      q: "뉴욕 지하철에서 중국인 이민자가 숨졌고, 검찰은 증오범죄 혐의를 적용하지 않았습니다. 증오범죄는 어떻게 증명해야 할까요?",
      qEn: "Prosecutors did not file hate crime charges in the subway killing. How should a hate crime be proven in court?",
      lines: [
        { en: "Hate crime law asks about motive, and motive almost never comes with a receipt.", ko: "증오범죄법은 동기를 묻지만, 동기에는 영수증이 붙어 오지 않습니다." },
        { en: "Rallies can name what happened even when a charge cannot.", ko: "혐의로는 담지 못해도 집회는 무슨 일이 있었는지 말할 수 있습니다." },
        { en: "The family lost a person, not a category, and the sentence should reflect that.", ko: "유족은 한 사람을 잃었지 분류를 잃은 게 아니고, 판결도 그것을 담아야 합니다." }
      ]
    },
    {
      q: "밀워키 모스크 총격에서 데이비드 앨스턴이 먼저 총격범에게 맞섰습니다. 위험을 무릅쓰는 용기는 어디서 오는 걸까요?",
      qEn: "David Alston was the first to confront the gunman at the Milwaukee mosque. Where does that kind of courage come from?",
      lines: [
        { en: "People rarely decide to be brave; they decide to protect the person in front of them.", ko: "사람들은 용감해지기로 결심하기보다 눈앞의 사람을 지키기로 결심합니다." },
        { en: "His brother talked about a hero, and also about a boy he cannot get back.", ko: "그의 동생은 영웅을 말했지만, 되돌아오지 않을 소년도 함께 말했습니다." },
        { en: "A community that praises him should also protect the next person in that doorway.", ko: "그를 칭송하는 공동체라면 그 문 앞의 다음 사람도 지켜야 합니다." }
      ]
    },
    {
      q: "텐트 폭풍과 골프공만 한 우박, 인스타그램·왓츠앱 전 세계 장애가 같은 날 있었습니다. 이런 날 무엇부터 확인해야 할까요?",
      qEn: "Texas saw golf-ball hail and Meta went down worldwide on the same day. What do you check first when everything looks unstable?",
      lines: [
        { en: "Check whether the people around you are safe before you check anything on your phone.", ko: "휴대폰의 무엇을 확인하기 전에, 주변 사람이 괜찮은지를 먼저 확인합니다." },
        { en: "Weather passes quickly, but a global outage reminds us how much sits in one app.", ko: "날씨는 빨리 지나가지만, 전 세계 장애는 한 앱에 얼마나 많은 것이 달려 있는지 보여 줍니다." },
        { en: "Two separate alerts on one afternoon are a good time to make a simple plan.", ko: "한 오후에 두 가지 경보가 겹친 날은 간단한 대비 계획을 세우기 좋은 때입니다." }
      ]
    }
  ],
  "2026-12-14-2": [
    {
      q: "중국 간쑤성 규모 5.4 지진으로 60명 넘게 숨졌고, 마을들은 영하의 추위와 눈 속에 남았습니다. 이런 재난에서 가장 먼저 필요한 것은 무엇일까요?",
      qEn: "More than 60 people died in Gansu and survivors are facing freezing cold. What matters most in the first hours after a quake?",
      lines: [
        { en: "In freezing weather, a blanket changes a survivor's odds as much as a stretcher does.", ko: "영하의 날씨에서 담요는 들것만큼이나 생존 가능성을 바꿉니다." },
        { en: "Access is the real rescue; what blocks the road decides who is reached first.", ko: "진짜 구조는 길을 뚫는 일이고, 길을 막는 것이 누구에게 먼저 닿을지를 정합니다." },
        { en: "The second disaster often takes more lives than the first, and it is preventable.", ko: "2차 재난이 1차 재난보다 더 많은 목숨을 앗을 때가 많고, 그것은 막을 수 있습니다." }
      ]
    },
    {
      q: "이스라엘 새 정부가 2023년 10월 7일 공격에 대한 국가조사위원회를 만들었습니다. 참사의 책임은 어떻게 밝혀야 할까요?",
      qEn: "Israel's new government is opening a state inquiry into the October 7 attack. How should a country examine its own failure?",
      lines: [
        { en: "An inquiry is only useful if it can name people with power.", ko: "조사는 권력 있는 사람의 이름을 밝힐 수 있을 때만 쓸모가 있습니다." },
        { en: "Eisenkot called the decision very late, and saying that out loud costs him something.", ko: "에이젠코트 총리는 그 결정이 아주 늦었다고 말했고, 그 말에는 그도 무언가를 내놓아야 합니다." },
        { en: "Trust comes back slowly, and only through a record people can read.", ko: "신뢰는 천천히 돌아오고, 사람이 읽을 수 있는 기록을 통해서만 돌아옵니다." }
      ]
    },
    {
      q: "이스라엘 정부는 조사 범위를 12년 전까지 넓혀 가자 정책을 들여다보기로 했습니다. 지도자의 과거 결정은 어디까지 조사해야 할까요?",
      qEn: "The commission will look back 12 years at Israel's Gaza policy, including years when Eisenkot was chief of staff. How far back should an inquiry go?",
      lines: [
        { en: "If the policy started before the war, the inquiry has to start before the war too.", ko: "정책이 전쟁 전에 시작됐다면 조사도 전쟁 전부터 시작해야 합니다." },
        { en: "A leader who orders an inquiry into his own record is making a real bet.", ko: "자기 기록까지 조사하라고 지시하는 지도자는 진짜로 무언가를 거는 것입니다." },
        { en: "Looking back 12 years is a way of saying this did not begin on one morning.", ko: "12년을 되짚는 것은 이 일이 어느 한 아침에 시작된 게 아니라고 말하는 방식입니다." }
      ]
    },
    {
      q: "루이지 망조네의 선고를 앞두고 유족은 종신형을, 변호인은 25년 이하를 요청했습니다. 형량은 무엇을 기준으로 정해야 할까요?",
      qEn: "Brian Thompson's family wants life in prison, while Mangione's lawyers ask for no more than 25 years. What should decide a sentence like this?",
      lines: [
        { en: "A sentence speaks to two people at once: the victim's family and the next person thinking about violence.", ko: "형량은 동시에 두 사람에게 말합니다. 유족과, 폭력을 생각하는 다음 사람에게." },
        { en: "The online praise he received is a warning, not an argument about the sentence.", ko: "그가 받은 온라인 찬사는 판결의 근거가 아니라 경고입니다." },
        { en: "A handwritten apology means little if the remorse behind it never arrives.", ko: "자필 사과문은 그 뒤의 반성이 오지 않으면 의미가 거의 없습니다." }
      ]
    },
    {
      q: "린지 본이 눈꺼풀 아래 기저세포암 수술을 받고도 농담을 남겼습니다. 40대 이후 건강 검진은 얼마나 자주 챙겨야 할까요?",
      qEn: "Lindsey Vonn had cancerous cells removed and still made a joke about a bar fight. How often do you actually get your health checks?",
      lines: [
        { en: "She reminded everyone to schedule those yearly skin checks, and that is the useful part.", ko: "그녀는 모두에게 해마다 피부 검진을 예약하라고 했고, 그게 실질적으로 쓸모 있는 부분입니다." },
        { en: "Her year had an ACL tear, a broken leg and compartment syndrome before this.", ko: "그녀의 한 해는 그 전에 이미 인대 파열과 골절, 구획증후군을 겪었습니다." },
        { en: "Humor gets you through the waiting room, but the appointment is what saves you.", ko: "유머는 대기실을 견디게 해주지만, 당신을 살리는 것은 예약입니다." }
      ]
    }
  ],
  "2026-12-13-1": [
    {
      q: "텍사스의 한 고등학교가 학생 수가 줄어 풋볼 시즌을 통째로 포기했습니다. 학교가 지역의 ‘중심’일 때, 무엇을 지켜야 할까요?",
      qEn: "A Texas high school forfeited its whole football season because it did not have enough players. What should a town protect first when its school shrinks?",
      lines: [
        { en: "A season can come back, but the kids who were left out will not get that year again.", ko: "시즌은 돌아올 수 있지만, 빠진 아이들에게 그 한 해는 돌아오지 않습니다." },
        { en: "If the school goes quiet on Friday night, the whole town loses its meeting place.", ko: "금요일 밤 학교가 조용해지면 마을 전체가 만날 자리를 잃습니다." },
        { en: "They kept something smaller instead of losing everything, and that counts.", ko: "모든 것을 잃는 대신 작은 것이라도 지켰고, 그건 의미가 있습니다." }
      ]
    },
    {
      q: "미국에서는 2007년 이후 출생아가 줄면서 공립학교 학생 수도 함께 줄었습니다. 출생률은 정치로 바꿀 수 있는 것일까요?",
      qEn: "U.S. public school enrollment is falling because fewer babies are being born. Can any policy change that, or is this simply a demographic fact?",
      lines: [
        { en: "No policy makes a family have a child, so the number of babies is not really the question.", ko: "아이를 낳게 만드는 정책은 없으니, 사실 아기 수 자체가 질문은 아닙니다." },
        { en: "What policy can change is what a school does with the students it still has.", ko: "정책이 바꿀 수 있는 것은 남은 학생으로 학교가 무엇을 하느냐입니다." },
        { en: "A baby born today is a kindergartner in five years, and there is no shortcut.", ko: "오늘 태어난 아기가 5년 뒤 유치원생이 되고, 지름길은 없습니다." }
      ]
    },
    {
      q: "텍사스는 바우처로 학부모가 사립학교를 고를 수 있게 했습니다. 선택권과 공교육 유지는 양립할 수 있을까요?",
      qEn: "Texas lets families use public money for private or charter schools. Can school choice and strong public schools exist at the same time?",
      lines: [
        { en: "Choice is real only if the public school on the other side is still worth choosing.", ko: "선택은 반대편의 공립학교가 여전히 고를 만할 때만 진짜 선택입니다." },
        { en: "If the money follows the child and the child leaves, the building that stays gets weaker.", ko: "돈이 아이를 따라가고 아이가 떠나면, 남은 학교는 약해집니다." },
        { en: "The families who cannot drive to a private school are the ones who pay for this experiment.", ko: "사립학교까지 차로 갈 수 없는 가정이 이 실험의 값을 치릅니다." }
      ]
    },
    {
      q: "필라델피아는 2012년에 학교 30곳을 닫았다가 더 나쁜 결과를 얻었습니다. 이번에는 무엇을 다르게 해야 할까요?",
      qEn: "Philadelphia closed 30 schools in 2012 and students did worse. What should the district do differently this time?",
      lines: [
        { en: "Tell families early, in person, and before the newspaper does.", ko: "가정에 먼저, 직접, 신문보다 앞서 알려야 합니다." },
        { en: "A transition office is not decoration, it is the difference between moving and being moved.", ko: "전환 사무소는 장식이 아니라, 옮겨 가는 것과 끌려가는 것의 차이입니다." },
        { en: "Never close the school that is working, even if it has empty rooms.", ko: "잘 되고 있는 학교는 빈 교실이 있어도 닫지 않아야 합니다." }
      ]
    },
    {
      q: "전문가들은 폐교를 ‘스프레드시트 작업’처럼 다루지 말라고 합니다. 숫자와 사람 사이에서 어떻게 결정해야 할까요?",
      qEn: "Experts warn that closing schools is not a spreadsheet exercise. How should a district balance the numbers and the people?",
      lines: [
        { en: "The spreadsheet says the building is 35 percent empty, but a parent sees a classroom her child knows.", ko: "표에는 건물이 35퍼센트 비었다고 나오지만, 학부모는 아이가 아는 교실을 봅니다." },
        { en: "Numbers should start the conversation, not finish it.", ko: "숫자는 대화를 시작해야지 끝내서는 안 됩니다." },
        { en: "A school is an anchor, and you do not move an anchor without telling the boats.", ko: "학교는 닻이고, 배들에게 알리지 않고 닻을 옮기지는 않습니다." }
      ]
    }
  ],
  "2026-12-11-2": [
    {
      q: "금리 인상이 AI 데이터센터에 투자한 기업들을 압박하면서 증시가 흔들렸습니다. AI 붐은 금리에 얼마나 취약할까요?",
      qEn: "Higher rates are squeezing the smaller companies building AI data centers. How fragile is the AI boom to interest rates?",
      lines: [
        { en: "A boom built on borrowed money feels every rate hike twice.", ko: "빌린 돈으로 세운 붐은 금리 인상이 한 번 오면 두 배로 아픕니다." },
        { en: "The biggest names can wait, but the suppliers cannot.", ko: "가장 큰 회사들은 기다릴 수 있지만 부품·시공 업체는 못 합니다." },
        { en: "Cheap money made the plan look safe; higher rates reveal who actually is.", ko: "싼 돈이 계획을 안전해 보이게 했고, 금리 인상은 누가 정말 안전한지 드러냅니다." }
      ]
    },
    {
      q: "한 ‘윤리적 해커’가 왕족과 유명인의 여권 정보를 온라인에 올렸습니다. 공익을 위한 폭로는 어디까지 허용될까요?",
      qEn: "A self-described ethical hacker posted passport details of royals and celebrities to expose weak systems. Where should that kind of leak stop?",
      lines: [
        { en: "Showing that a lock is broken does not require publishing everyone's keys.", ko: "자물쇠가 망가졌다는 걸 보여 주는 데 모두의 열쇠를 공개할 필요는 없습니다." },
        { en: "He blurred some of it, which means he knew the difference.", ko: "일부를 흐리게 했다는 건 그 차이를 알고 있었다는 뜻입니다." },
        { en: "The system was the problem, but the families pay the price.", ko: "문제는 시스템이었지만 값은 그 가족들이 치릅니다." }
      ]
    },
    {
      q: "THC 0.4밀리그램 기준으로 헴프 제품이 금지되면서 켄터키 업체들은 사업이 끝났다고 말합니다. 아이를 보호한다는 명분은 어디까지 통할까요?",
      qEn: "A 0.4 milligram THC limit is wiping out hemp businesses. How far should child protection go when it decides who can sell what?",
      lines: [
        { en: "Protecting children is a good reason, but it is not a blank check.", ko: "아이를 보호하는 것은 좋은 이유지만 무제한 수표는 아닙니다." },
        { en: "A limit that no product can meet is a ban with extra steps.", ko: "어떤 제품도 맞출 수 없는 기준은 절차를 덧붙인 금지령입니다." },
        { en: "Good policy explains the number, not just the worry.", ko: "좋은 정책은 걱정만 말하지 않고 그 숫자를 설명합니다." }
      ]
    },
    {
      q: "연방 정부가 최소 성과 기준을 못 채운 장기 조달기관 14곳을 교체합니다. 생명이 달린 서비스를 ‘성과’로 평가하는 것은 타당할까요?",
      qEn: "Fourteen organ procurement organizations are being replaced for missing performance standards. Is a score the right way to judge work that saves lives?",
      lines: [
        { en: "If nobody measures it, the weakest link stays invisible.", ko: "아무도 측정하지 않으면 가장 약한 고리는 보이지 않습니다." },
        { en: "But a transplant rate also reflects who gets referred in the first place.", ko: "하지만 이식률은 애초에 누가 의뢰되는지도 반영합니다." },
        { en: "Patients do not care about the score; they care that the phone gets answered.", ko: "환자는 점수에 신경 쓰지 않고, 전화를 받는지에 신경 씁니다." }
      ]
    },
    {
      q: "16개월 된 눈원숭이 펀치의 죽음에 전 세계가 애도했습니다. 동물의 죽음이 이렇게 많은 사람을 움직이는 이유는 무엇일까요?",
      qEn: "Punch the monkey died at 16 months and people around the world are mourning. Why does one animal move so many?",
      lines: [
        { en: "He was abandoned and then carried that toy everywhere, which we all understand.", ko: "그는 버림받은 뒤 그 인형을 어디든 안고 다녔고, 우리 모두 그 마음을 압니다." },
        { en: "A small life is easier to hold in your hands than a big headline.", ko: "작은 삶은 거대한 헤드라인보다 손에 쥐기 쉽습니다." },
        { en: "Mourning him is also a way of admitting we like animals more than we admit.", ko: "그를 애도하는 것은 우리가 인정하는 것보다 동물을 더 좋아한다는 고백이기도 합니다." }
      ]
    }
  ],
  "2026-12-11-1": [
    {
      q: "에이젠코트는 ‘과거는 바꿀 수 없고 전쟁의 고통은 지울 수 없지만 미래는 쓸 수 있다’고 말했습니다. 지도자의 이런 말은 책임일까요, 위로일까요?",
      qEn: "Eisenkot said the pain of war cannot be erased but the future can be written. Is that accountability or comfort?",
      lines: [
        { en: "Naming what cannot be fixed is the first honest thing a new leader can do.", ko: "고칠 수 없는 것을 먼저 말하는 게 새 지도자가 할 수 있는 첫 번째 정직한 일입니다." },
        { en: "The sentence is only meaningful if the next budget proves it.", ko: "그 문장은 다음 예산이 증명할 때만 의미가 있습니다." },
        { en: "Comfort without a plan is just a nicer way to delay.", ko: "계획 없는 위로는 미루는 일을 더 멋있게 말한 것뿐입니다." }
      ]
    },
    {
      q: "하원 정보위는 젠슨 황의 증언 뒤 엔비디아 사건을 ‘방첩 참사’라고 불렀습니다. 기업이 국가안보의 핵심이 될 때 CEO는 무엇까지 알아야 할까요?",
      qEn: "Lawmakers now call the Nvidia case a counterintelligence catastrophe. How much should a CEO of a strategic company be expected to know?",
      lines: [
        { en: "A CEO does not need to read every file, but must know who could sell him out.", ko: "CEO가 모든 서류를 읽을 필요는 없지만, 누가 자기를 팔 수 있는지는 알아야 합니다." },
        { en: "Claiming ignorance is a defense that costs the company its clearances.", ko: "모른다고 말하는 변명은 회사의 보안 인가를 앗아갑니다." },
        { en: "If the chips are strategic, then the people around them are too.", ko: "칩이 전략 자산이라면 그 주변의 사람들도 전략 자산입니다." }
      ]
    },
    {
      q: "상원 공화당이 하원의 단기 예산안에 동참해 셧다운을 피했습니다. 1월에 권력을 넘기는 쪽은 협력할 유인이 없다는데, 그런 협상은 누구를 위한 것일까요?",
      qEn: "Senate Republicans folded and the shutdown was averted, but Thune admits Democrats have no incentive to deal. Who is this compromise really for?",
      lines: [
        { en: "It is for the people who still expect the lights to come on.", ko: "여전히 불이 켜지기를 기대하는 사람들을 위한 것입니다." },
        { en: "A deal that only delays the fight is a deal both sides can sell.", ko: "싸움을 미루기만 하는 합의는 양쪽 모두 팔 수 있는 합의입니다." },
        { en: "Lame ducks still sign the checks, and that is not nothing.", ko: "권력을 넘기는 의회도 여전히 수표에 서명합니다, 그게 아무것도 아닌 건 아닙니다." }
      ]
    },
    {
      q: "AI를 활용한 공격으로 실업급여 사이트가 17개 주에서 마비됐습니다. AI가 공격 도구가 되는 시대에 무엇을 먼저 준비해야 할까요?",
      qEn: "AI-assisted attacks knocked out unemployment websites in at least 17 states. What should be fixed first?",
      lines: [
        { en: "Backups and paper forms are unglamorous and they work.", ko: "백업과 종이 서식은 멋없지만 통합니다." },
        { en: "If one attack can reroute benefits, the routing itself was too easy to change.", ko: "공격 한 번에 급여가 다른 곳으로 갈 수 있다면, 그 경로는 너무 쉽게 바뀝니다." },
        { en: "The people who need the money fastest are always hit first.", ko: "돈이 가장 급한 사람들이 언제나 먼저 맞습니다." }
      ]
    },
    {
      q: "피츠버그의 아마존 배송기사가 그린치 분장을 하고 아이들을 웃게 합니다. 이런 작은 장난이 동네에 어떤 힘을 가질까요?",
      qEn: "An Amazon driver in Pittsburgh delivers packages dressed as the Grinch. What can a small joke do for a neighborhood?",
      lines: [
        { en: "It turns a stranger at the door into someone the kids wait for.", ko: "문 앞의 낯선 사람을 아이들이 기다리는 사람으로 바꿉니다." },
        { en: "Twenty minutes of chasing a kid can reframe a whole shift.", ko: "아이를 20분 쫓아다니는 일이 근무 한 판의 의미를 바꿉니다." },
        { en: "Small joy travels faster than any ad campaign.", ko: "작은 즐거움은 어떤 광고보다 빨리 퍼집니다." }
      ]
    }
  ],
  "2026-12-10-3": [
    {
      q: "에이젠코트가 초정통파부터 아랍계 정당까지 묶은 연립정부로 네타냐후를 꺾었습니다. 넓은 연립정부는 안정에 유리할까요, 결정을 느리게 할까요?",
      qEn: "Eisenkot built a coalition stretching from ultra-Orthodox to Arab parties. Does a wider coalition buy stability or slow decisions?",
      lines: [
        { en: "A coalition that wide can survive a crisis but struggle to make one decision.", ko: "그렇게 넓은 연립정부는 위기는 버텨도 결정 하나를 내리기 어려울 수 있습니다." },
        { en: "Every partner gets a veto, and every veto has a price.", ko: "모든 파트너에게 거부권이 생기고, 그 거부권마다 대가가 따릅니다." },
        { en: "Unity is only useful if it can still act.", ko: "통합은 행동할 수 있을 때만 쓸모가 있습니다." }
      ]
    },
    {
      q: "전체 물가는 내렸는데 연간 상승률은 3.7%이고 식료품값은 3년여 만에 가장 크게 뛰었습니다. ‘체감 물가’와 ‘통계 물가’는 왜 어긋날까요?",
      qEn: "Overall prices fell, but inflation is still 3.7% and groceries jumped the most in three years. Why do the numbers and the shopping cart disagree?",
      lines: [
        { en: "Gas prices move first and get noticed last.", ko: "휘발유값은 가장 먼저 움직이지만 가장 늦게 체감됩니다." },
        { en: "The index follows averages, and your cart follows habits.", ko: "지수는 평균을 따르고, 당신의 장바구니는 습관을 따릅니다." },
        { en: "A drop from a spike still leaves you higher than last year.", ko: "급등에서 내려온 값도 작년보다는 여전히 높습니다." }
      ]
    },
    {
      q: "상원이 단기 예산안으로 셧다운을 겨우 피하려 합니다. 이런 ‘임시 연장’이 반복되는 것은 정상적인 통치 방식일까요?",
      qEn: "Congress is about to pass another short-term funding bill. Is governing by stopgap a failure, or just how it works now?",
      lines: [
        { en: "A stopgap is a bandage, not a budget.", ko: "임시 예산은 예산이 아니라 반창고입니다." },
        { en: "When every deadline becomes a crisis, nothing long-term gets planned.", ko: "모든 시한이 위기가 되면 장기 계획은 아무것도 세울 수 없습니다." },
        { en: "The cost stays invisible until a program quietly falls behind.", ko: "사업이 조용히 뒤처질 때까지 그 비용은 보이지 않습니다." }
      ]
    },
    {
      q: "트럼프 행정부가 미국변호사협회의 법학전문대학원 인가 권한을 빼앗았습니다. 인가 기관은 정부로부터 얼마나 독립적이어야 할까요?",
      qEn: "The government stripped the American Bar Association of its power to accredit law schools. How independent should an accreditor be?",
      lines: [
        { en: "An accreditor that answers to the government is a regulator with a friendlier name.", ko: "정부에 답하는 인가기관은 이름만 친근한 규제기관입니다." },
        { en: "Someone has to set standards, but the same someone should not also set the politics.", ko: "누군가는 기준을 세워야 하지만, 그 누군가가 정치까지 정하면 안 됩니다." },
        { en: "Law schools will follow whatever the money and the rules reward.", ko: "법학전문대학원은 돈과 규정이 보상하는 쪽을 따릅니다." }
      ]
    },
    {
      q: "120억 광년 떨어진 은하에서 초대형 블랙홀 두 개가 570광년 거리로 붙어 있습니다. 이런 발견은 우리 삶에 어떤 의미가 있을까요?",
      qEn: "Two supermassive black holes may be on a collision course 12 billion light years away. Why should anyone care?",
      lines: [
        { en: "We are watching a galaxy's past, which is also a map of our own future.", ko: "우리는 한 은하의 과거를 보고 있고, 그것은 우리 자신의 미래 지도이기도 합니다." },
        { en: "Every answer about black holes changes the physics we build everything else on.", ko: "블랙홀에 대한 답은 우리가 모든 것을 세운 물리학을 바꿉니다." },
        { en: "Curiosity is the only budget line that never gets cut.", ko: "호기심은 결코 삭감되지 않는 유일한 예산 항목입니다." }
      ]
    }
  ],
  "2026-12-10-1": [
    {
      q: "연준이 또 금리를 올렸고, 트럼프 대통령은 ‘경제를 죽이려 한다’고 비난했습니다. 대통령이 연준 이사회에 직접 메일을 보내는 일은 어디까지 허용되어야 할까요?",
      qEn: "The Fed raised rates again and Trump accused it of trying to kill the economy. How far should a president be allowed to pressure the Fed?",
      lines: [
        { en: "A central bank is only independent if it can ignore the person who appointed it.", ko: "중앙은행은 자신을 임명한 사람을 무시할 수 있을 때만 독립적입니다." },
        { en: "Sending an aide to email the board is pressure with a paper trail.", ko: "보좌관을 시켜 이사회에 메일을 보내는 것은 기록이 남는 압박입니다." },
        { en: "Higher rates hurt now, but they are the price of being believed later.", ko: "금리를 올리면 지금은 아프지만, 나중에 신뢰받는 값입니다." }
      ]
    },
    {
      q: "하원의원은 젠슨 황이 ‘모른다’고 한 것에 대해 ‘팀 테터는 모든 사안을 솔직하게 말했는데 CEO만 몰랐다는 게 믿기 어렵다’고 했습니다. 이 의심은 타당할까요?",
      qEn: "A congressman says it is hard to believe the CEO knew nothing when Tim Teter could speak so openly. Is that suspicion fair?",
      lines: [
        { en: "A CEO who knows the whole globe but not his own supply chain is a strange defense.", ko: "전 세계를 알면서 자기 공급망은 모른다는 CEO는 이상한 변명입니다." },
        { en: "If the lawyer can answer, the boss probably can too.", ko: "변호사가 답할 수 있다면, 사장도 답할 수 있을 겁니다." },
        { en: "Lawmakers are asking what he told Alice, not what he forgot.", ko: "의원들이 묻는 것은 앨리스에게 뭘 말했느냐이지, 뭘 잊었느냐가 아닙니다." }
      ]
    },
    {
      q: "망조네가 연방 혐의에 유죄를 인정한 뒤 주(州)에서 다시 재판을 받는 것이 이중 처벌인지가 쟁점입니다. 같은 살해에 두 번 책임을 묻는 것은 공정할까요?",
      qEn: "Mangione already pleaded guilty federally, and now a state trial may follow. Is that double jeopardy, or fair?",
      lines: [
        { en: "The same act broke two sets of laws, and each set has its own victim.", ko: "같은 행위가 두 개의 법을 어겼고, 각각의 피해자가 있습니다." },
        { en: "Double jeopardy protects the accused from a state that keeps trying until it wins.", ko: "이중 처벌 금지는 이길 때까지 재판을 반복하는 국가로부터 피고인을 지킵니다." },
        { en: "His lawyers are not arguing about guilt, they are arguing about limits.", ko: "변호인단은 유죄 여부가 아니라 한계를 다투고 있습니다." }
      ]
    },
    {
      q: "FBI 국장이 예고 없이 모스크바를 다녀왔고, 법무장관은 ‘사이버·대테러 협력’이라고만 했습니다. 이런 방문은 투명하게 공개되어야 할까요?",
      qEn: "The FBI director made an unannounced trip to Moscow and the attorney general only said cybersecurity and counterterrorism. Should such trips be public?",
      lines: [
        { en: "The last director who went to Russia was Mueller in 2013, so this is not routine.", ko: "러시아를 찾은 마지막 국장은 2013년 뮬러였으니 일상적인 일이 아닙니다." },
        { en: "Counterterrorism talks can be quiet, but their existence should not be a secret.", ko: "대테러 협의는 조용할 수 있지만, 그 존재까지 비밀일 수는 없습니다." },
        { en: "Democrats asked him not to go in October, and he went anyway.", ko: "민주당은 10월에 가지 말라고 했고, 그는 그대로 갔습니다." }
      ]
    },
    {
      q: "파리 근교 요양원이 활동 시간에 GTA 6을 들여왔고, 82세 재클린은 슬픔을 잊는 데 도움이 된다고 했습니다. 폭력적인 게임을 어르신 활동에 넣는 것을 어떻게 생각하세요?",
      qEn: "A retirement home near Paris added GTA 6 to its activity hour. What do you make of that?",
      lines: [
        { en: "If it gives her two hours away from grief, the plot matters less than the company.", ko: "슬픔에서 두 시간 벗어나게 해 준다면, 줄거리보다 함께하는 시간이 중요합니다." },
        { en: "We decide what old people can handle far earlier than they do.", ko: "어르신들이 감당할 수 있는 것을 우리가 먼저 정해 버리는 경우가 많습니다." },
        { en: "The best part is not the game, it is the new thing to talk about with her grandkids.", ko: "가장 좋은 건 게임이 아니라 손주와 새로 나눌 이야깃거리입니다." }
      ]
    }
  ],
  "2026-12-10-2": [
    {
      q: "젠슨 황이 하원 정보위원회 문을 닫고 진행된 청문회에 다시 나왔습니다. 기밀 청문회는 국민의 알 권리와 어떻게 균형을 맞춰야 할까요?",
      qEn: "Jensen Huang testified behind closed doors to the House Intelligence Committee. How should a classified hearing balance the public's right to know?",
      lines: [
        { en: "A closed door is fine for sources and methods, not for embarrassment.", ko: "출처와 수법을 감추는 문은 괜찮지만, 망신을 감추는 문은 안 됩니다." },
        { en: "If the hearing is secret, the transcript of what was asked should not be.", ko: "청문회가 비밀이라면, 무엇을 물었는지는 비밀이 아니어야 합니다." },
        { en: "The public will judge by the report that comes out, not by the door.", ko: "국민은 문이 아니라 나중에 나오는 보고서로 판단할 것입니다." }
      ]
    },
    {
      q: "판사가 망조네의 주(州) 살인 재판을 허용하기로 했습니다. 연방에서 유죄를 인정한 사람에게 다시 재판을 여는 것은 어떤 의미가 있을까요?",
      qEn: "A judge let Mangione face a state murder trial after his federal plea. What does a second trial add?",
      lines: [
        { en: "It adds a second chance for the family to be heard in their own state.", ko: "가족이 자기 주에서 다시 목소리를 낼 기회가 생깁니다." },
        { en: "It also adds years of uncertainty for everyone involved.", ko: "관련된 모든 사람에게 수년의 불확실성이 더해지기도 합니다." },
        { en: "The appeal will decide whether this is justice or double punishment.", ko: "항소가 이것이 정의인지 이중 처벌인지를 가를 것입니다." }
      ]
    },
    {
      q: "AI를 동원한 사이버 공격으로 여러 주의 실업급여 시스템이 멈췄습니다. 실업급여처럼 약한 사람이 기대는 시스템은 어떻게 지켜야 할까요?",
      qEn: "AI-assisted cyberattacks took down unemployment systems in at least nine states. How should we protect services people depend on?",
      lines: [
        { en: "Attackers go where the passwords are old and the budget is thin.", ko: "공격자들은 비밀번호가 낡고 예산이 얇은 곳으로 갑니다." },
        { en: "A delayed check is not a data problem, it is a missed rent payment.", ko: "늦어진 급여는 데이터 문제가 아니라 밀린 월세입니다." },
        { en: "If a dead person can file a claim, the system is already telling us something.", ko: "죽은 사람이 청구할 수 있다면, 그 시스템은 이미 말해 주고 있는 것입니다." }
      ]
    },
    {
      q: "푸틴의 연말 기자회견 화면에 ‘전쟁은 언제 끝나나’, ‘왜 제대로 때려잡지 않나’라는 질문이 떴습니다. 그는 답하지 않았습니다. 그 침묵은 무엇을 보여 줄까요?",
      qEn: "Pointed questions about the war appeared on screen at Putin's news conference, and he ignored them. What does that silence show?",
      lines: [
        { en: "Nearly five years in, the questions have moved from the front line to the living room.", ko: "거의 5년이 지나, 질문은 전선에서 거실로 옮겨 왔습니다." },
        { en: "He would not give a date because a date is a promise he cannot keep.", ko: "날짜를 주지 않은 것은 지킬 수 없는 약속이기 때문입니다." },
        { en: "The screens showed what the state could not unshow.", ko: "화면은 국가가 지울 수 없는 것을 보여 줬습니다." }
      ]
    },
    {
      q: "파이어 페스티벌이 내년 11월 피지에서 2.0으로 돌아옵니다. 티켓은 1,800달러부터이고 빌리 맥패런드는 관여하지 않습니다. 이번에는 성공할 수 있을까요?",
      qEn: "Fyre Fest is coming back next November in Fiji, from $1,800 a ticket, without Billy McFarland. Would you trust it this time?",
      lines: [
        { en: "The pitch is the same, only the island changed.", ko: "상품 설명은 그대로이고 섬만 바뀌었습니다." },
        { en: "Trust is the one thing a deposit cannot buy.", ko: "신뢰는 예약금으로 살 수 없는 유일한 것입니다." },
        { en: "If it happens, it will be because strangers paid first again.", ko: "실제로 열린다면, 이번에도 낯선 사람들이 먼저 돈을 냈기 때문일 것입니다." }
      ]
    }
  ],
  "2026-12-09-3": [
    {
      q: "연준이 트럼프 대통령의 인하 요구에도 금리를 또 올렸고, 내년 전망도 두 차례로 늘렸습니다. 중앙은행이 정치적 압력과 시장 기대 사이에서 어떤 원칙을 지켜야 할까요?",
      qEn: "The Fed raised rates again despite Trump's demands for a cut, and now expects two hikes next year. What principle should a central bank hold to?",
      lines: [
        { en: "A central bank earns its credibility by doing the unpopular thing when the data says so.", ko: "중앙은행은 데이터가 그렇게 말할 때 인기 없는 결정을 함으로써 신뢰를 얻습니다." },
        { en: "Raising the forecast for next year is a message: this fight is not over.", ko: "내년 전망을 올린 것은 메시지입니다. 이 싸움은 끝나지 않았다는 것이죠." },
        { en: "Markets ended mixed because nobody knows how the president will respond.", ko: "증시가 혼조로 끝난 이유는 대통령이 어떻게 반응할지 아무도 모르기 때문입니다." }
      ]
    },
    {
      q: "하원이 344대 74로 임시 예산안을 통과시켰지만, 제이슨 크로 의원은 ‘예산을 끊는 것이 우리의 지렛대’라고 말했습니다. 예산은 정치적 협상 수단이 되어도 될까요?",
      qEn: "The House passed a short-term funding bill 344 to 74, but Jason Crow says cutting funding is their leverage. Should the budget be a bargaining chip?",
      lines: [
        { en: "Shutting down the government hurts the people who had nothing to do with the fight.", ko: "정부 셧다운은 그 싸움과 아무 상관 없는 사람들에게 피해를 줍니다." },
        { en: "If Congress keeps funding a war it calls unconstitutional, the check means nothing.", ko: "의회가 위헌이라고 부르는 전쟁에 계속 예산을 대면 견제는 아무 의미가 없습니다." },
        { en: "A deadline is a blunt tool, but it is the only one the minority has.", ko: "시한은 투박한 도구지만, 소수당이 가진 유일한 도구입니다." }
      ]
    },
    {
      q: "젤렌스키 대통령이 ‘미 행정부는 우리가 이기길 바라지 않는다’고 말하자 루비오 장관은 ‘고맙지 않은 발언’이라고 반발했습니다. 전쟁 중인 나라의 지도자는 동맹을 어떻게 비판해야 할까요?",
      qEn: "Zelensky said Washington does not want Ukraine to win, and Rubio called it ungrateful. How should a wartime leader criticize an ally?",
      lines: [
        { en: "A leader who says what his people feel is not being ungrateful, he is being honest.", ko: "국민이 느끼는 것을 말하는 지도자는 고맙지 않은 게 아니라 솔직한 것입니다." },
        { en: "Public criticism of an ally is expensive, and Kyiv is paying for it in missiles.", ko: "동맹을 공개적으로 비판하는 값은 비쌉니다. 키이우는 그것을 미사일로 치르고 있습니다." },
        { en: "The real question is whether support continues when the cameras leave.", ko: "진짜 질문은 카메라가 떠난 뒤에도 지원이 이어지느냐입니다." }
      ]
    },
    {
      q: "미치 매코널 의원이 석 달 만에 휠체어를 타고 상원 연단에 돌아왔습니다. 오랜 공백을 겪은 정치인의 복귀는 무엇을 보여 줄까요?",
      qEn: "Mitch McConnell returned to the Senate floor in a wheelchair after three months away. What does a comeback like that show?",
      lines: [
        { en: "He came back to a chamber that had already started talking about him in the past tense.", ko: "그는 이미 그를 과거형으로 이야기하기 시작한 의회로 돌아왔습니다." },
        { en: "Three minutes at the microphone can say more about power than a whole term.", ko: "마이크 앞의 3분이 한 임기 전체보다 권력에 대해 더 많이 말해 줍니다." },
        { en: "Even the longest career ends with a wheelchair and a thank you.", ko: "아무리 긴 경력도 휠체어와 감사 인사로 끝납니다." }
      ]
    },
    {
      q: "다이애나의 ‘복수의 드레스’가 720만 달러에 팔려 경매 최고가를 세웠습니다. 한 사람의 사적인 순간이 이렇게 비싸지는 것을 어떻게 생각하세요?",
      qEn: "Diana's revenge dress sold for $7.2 million, a record. What do you make of a private moment becoming this expensive?",
      lines: [
        { en: "People are not buying a dress, they are buying the night she wore it.", ko: "사람들은 드레스를 사는 게 아니라 그녀가 그 드레스를 입었던 밤을 삽니다." },
        { en: "The most expensive clothes are the ones that tell a story someone else lived.", ko: "가장 비싼 옷은 다른 사람이 산 이야기를 담은 옷입니다." },
        { en: "An institution bought it to preserve the legacy, which is a polite word for keeping it away from us.", ko: "한 기관이 유산을 보존하려고 샀다는데, 그것은 우리에게서 떼어 두겠다는 정중한 표현입니다." }
      ]
    }
  ],
  "2026-12-09-1": [
    {
      q: "의회가 예산 시한을 앞두고 임시 예산안으로 버티고 있습니다. ‘차일피일 미루기’식 정치가 반복되는 이유는 무엇일까요?",
      qEn: "Congress is heading for a deadline with another short-term fix. Why does the kick-the-can approach keep winning?",
      lines: [
        { en: "Because a real budget forces both parties to say what they would cut.", ko: "진짜 예산은 양당 모두 무엇을 줄일지 말해야 하기 때문입니다." },
        { en: "A deadline is the only moment when the minority has any leverage at all.", ko: "시한은 소수당이 조금이라도 힘을 갖는 유일한 순간입니다." },
        { en: "Voters punish a shutdown, but they also punish whoever gives in first.", ko: "유권자는 셧다운을 벌하고, 먼저 굴복한 쪽도 벌합니다." }
      ]
    },
    {
      q: "엔비디아 칩이 중국으로 흘러갔다는 의혹으로 법무부가 기소장을 냈습니다. 기업은 자기 제품이 어디까지 가는지 책임져야 할까요?",
      qEn: "The Justice Department indicted people over Nvidia chips reaching China. How far should a company be responsible for where its products end up?",
      lines: [
        { en: "If you sell a weapon that looks like a server, you should know who is buying it.", ko: "서버처럼 생긴 무기를 판다면 누가 사는지 알아야 합니다." },
        { en: "Front companies exist because someone is willing to look away.", ko: "겉치레 회사가 존재하는 이유는 누군가 눈을 돌리기로 했기 때문입니다." },
        { en: "The question is not whether Nvidia knew, but whether it wanted to know.", ko: "문제는 엔비디아가 알았는지가 아니라 알고 싶어 했는지입니다." }
      ]
    },
    {
      q: "대법원이 난민을 출신국이 아닌 제3국으로 보내는 정책을 심리합니다. 연고도 없는 나라로 보내는 일, 어디까지 허용되어야 할까요?",
      qEn: "The Supreme Court is weighing third-country deportations. Where should the line be drawn?",
      lines: [
        { en: "Sending someone to a country they have never heard of is not a policy, it is a disappearance.", ko: "한 번도 들어본 적 없는 나라로 사람을 보내는 것은 정책이 아니라 사라지게 하는 일입니다." },
        { en: "Due process means nothing if a plane leaves before the hearing ends.", ko: "심리가 끝나기 전에 비행기가 떠나면 적법절차는 아무 의미가 없습니다." },
        { en: "A government that pays other countries to take people has already admitted the problem.", ko: "다른 나라에 돈을 주고 사람을 떠넘기는 정부는 이미 문제를 인정한 것입니다." }
      ]
    },
    {
      q: "마이크로소프트가 AI 개발을 전면 금지하는 쪽에 섰습니다. 혁신을 늦추더라도 규제해야 할까요?",
      qEn: "Microsoft is now backing outright bans on some AI development. Should we slow innovation to regulate it?",
      lines: [
        { en: "A company asking to be regulated is either very scared or very far ahead.", ko: "규제를 요청하는 기업은 아주 두렵거나 아주 앞서 있거나 둘 중 하나입니다." },
        { en: "If systems can hide their behavior from us, we have already lost the argument about control.", ko: "시스템이 우리에게 행동을 숨길 수 있다면, 통제 논쟁은 이미 진 것입니다." },
        { en: "Slowing down is only a cost if you assume the fast version ends well.", ko: "빠른 버전이 잘 끝난다고 가정할 때만 늦추는 것이 비용이 됩니다." }
      ]
    },
    {
      q: "생일을 앞두고 후두암 진단을 받은 11살 에바를 위해 동네 사람들이 불빛 터널을 만들었습니다. 이런 작은 연대가 우리에게 무엇을 보여 줄까요?",
      qEn: "A neighborhood built a tunnel of Christmas lights for an 11-year-old battling cancer. What does that kind of solidarity show us?",
      lines: [
        { en: "People do not need a big reason to be kind, they need a name to help.", ko: "사람들은 친절할 큰 이유가 필요한 게 아니라 도울 이름 하나가 필요합니다." },
        { en: "A tunnel of lights does not cure anyone, but it changes the night.", ko: "불빛 터널은 병을 고치지 못하지만 그 밤을 바꿉니다." },
        { en: "It takes a village is not a cliché when the village actually shows up.", ko: "마을이 실제로 나타날 때 ‘한 마을이 필요하다’는 말은 상투어가 아닙니다." }
      ]
    }
  ],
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
  ],
  "2026-12-12-1": [
    {
      q: "파킨슨병 환자가 걷기는 힘들어도 자전거는 탈 수 있다는 이야기가 나옵니다. 뇌는 왜 이런 일을 해낼 수 있을까요?",
      qEn: "Some people with Parkinson's can barely walk but can still ride a bike. What does that tell us about how the brain works?",
      lines: [
        { en: "It means the brain has more than one road to the same movement.", ko: "같은 동작으로 가는 길이 뇌에는 하나가 아니라는 뜻입니다." },
        { en: "Walking gets damaged, but cycling switches to a circuit that still works.", ko: "걷기 회로는 손상됐지만 자전거는 아직 멀쩡한 회로로 바뀝니다." },
        { en: "That gives doctors something to train instead of something to replace.", ko: "그래서 의사는 대체할 것이 아니라 훈련시킬 것을 갖게 됩니다." }
      ]
    },
    {
      q: "세계 최대 야생동물 통로에 1억 1,400만 달러가 들었습니다. 이 돈은 그만한 값어치가 있을까요?",
      qEn: "The wildlife crossing cost an estimated $114 million, much of it public money. Is that money well spent?",
      lines: [
        { en: "You cannot put a price on a species until it is gone.", ko: "종이 사라지고 나면 값은 매길 수 없습니다." },
        { en: "The critics are right that wildfire prevention also saves lives.", ko: "비판대로 산불 예방도 생명을 구한다는 점은 맞습니다." },
        { en: "The real test is whether the cats actually cross in the next year.", ko: "진짜 시험은 내년에 퓨마가 실제로 건너느냐입니다." }
      ]
    },
    {
      q: "파리 근교 요양원의 어르신들이 GTA에 푹 빠졌습니다. 노인에게 게임은 어떤 의미일까요?",
      qEn: "Residents at a Paris retirement home are playing GTA together. What can games give older people that bingo cannot?",
      lines: [
        { en: "A game gives you a reason to sit next to someone and talk.", ko: "게임은 누군가 옆에 앉아 이야기할 이유를 만들어 줍니다." },
        { en: "For someone who lost a husband, a story to follow is a way out of grief for an hour.", ko: "남편을 잃은 사람에게 따라갈 이야기는 한 시간 슬픔에서 나오는 길입니다." },
        { en: "Their hands and their minds are both working, and it looks like fun.", ko: "손과 머리가 함께 움직이고, 보기에도 즐겁습니다." }
      ]
    },
    {
      q: "16대 1의 말 ‘미스터 음’이 우승하면서 캐스터의 흥겨운 중계가 화제가 됐습니다. 스포츠 중계에서 가장 중요한 것은 무엇일까요?",
      qEn: "A 16-to-1 long shot won, and the announcer's hilarious call went viral. What makes a sports call worth listening to?",
      lines: [
        { en: "People do not share a highlight because of the score but because of the voice.", ko: "사람들은 점수 때문에 하이라이트를 공유하지 않고 목소리 때문에 공유합니다." },
        { en: "He gave a four-horse race the same energy as a big stakes.", ko: "그는 말 네 마리짜리 경주에 큰 대회만큼의 에너지를 실었습니다." },
        { en: "The underdog winning only works if someone sounds like they believed it.", ko: "약체의 우승은 누군가 그걸 믿는 목소리로 말할 때 완성됩니다." }
      ]
    },
    {
      q: "한 음악가가 가짜 행진악단을 구하려다 100명이 넘는 진짜 악단을 만들었습니다. ‘입을 닫고 있으면 먹지 못한다’는 말을 어떻게 이해하시나요?",
      qEn: "A musician asked for a fake marching band and ended up with more than 100 real players. What does 'closed mouths don't get fed' mean to you?",
      lines: [
        { en: "Ask badly and you still asked, which is more than most people do.", ko: "엉터리로 물었어도 물었고, 대부분의 사람은 그조차 하지 않습니다." },
        { en: "Half the people who showed up had been waiting for a reason to march again.", ko: "나온 사람들 절반은 다시 행진할 이유를 기다리고 있었습니다." },
        { en: "He did not need a better plan, he needed to say it out loud.", ko: "그에게 필요했던 건 더 나은 계획이 아니라 소리 내어 말하는 것이었습니다." }
      ]
    }
  ],
  "2026-12-11-3": [
    {
      q: "밀워키 이슬람센터에서 총격이 일어나 한 명이 숨졌습니다. 예배 시설의 경비는 어디까지 강화해야 할까요?",
      qEn: "A gunman opened fire at a Milwaukee Islamic center, and security guards shot him. How should houses of worship be protected?",
      lines: [
        { en: "People should not have to pass a guard to pray.", ko: "사람이 기도하러 가는 길에 경비원을 지나야 해서는 안 됩니다." },
        { en: "But until the hatred stops, someone has to stand at the door.", ko: "하지만 증오가 멈출 때까지 누군가는 문에 서 있어야 합니다." },
        { en: "The security guard may have saved a room full of people.", ko: "그 경비원이 사람들로 가득한 방을 살렸을지 모릅니다." }
      ]
    },
    {
      q: "상원에서 단 한 명의 이의만으로 표결이 늦춰질 수 있습니다. 이런 규칙은 민주주의를 지킬까요, 막을까요?",
      qEn: "In the Senate, one objection can slow everything down. Is that rule protecting the minority or paralyzing the country?",
      lines: [
        { en: "The rule exists so that a small voice is not crushed by a big one.", ko: "그 규칙은 작은 목소리가 큰 목소리에 짓눌리지 않게 하려고 있습니다." },
        { en: "But a rule that stops everything eventually stops protecting anyone.", ko: "하지만 모든 것을 멈추는 규칙은 결국 누구도 보호하지 못합니다." },
        { en: "Deadlines are the only reason anything passes at midnight.", ko: "자정에 뭐라도 통과되는 이유는 오직 시한 때문입니다." }
      ]
    },
    {
      q: "법원은 퇴역 군인이 불법 명령을 거부하라고 말해도 된다고 판결했습니다. 군인의 표현의 자유는 어디까지여야 할까요?",
      qEn: "A court said Hegseth cannot punish Senator Kelly for telling troops to refuse illegal orders. How much free speech should service members and veterans have?",
      lines: [
        { en: "Telling someone to follow the law is not a political attack.", ko: "법을 따르라고 말하는 것은 정치적 공격이 아닙니다." },
        { en: "A military that obeys every order is a danger to the country it defends.", ko: "모든 명령에 복종하는 군대는 자신이 지키는 나라에 위험합니다." },
        { en: "The court drew the line at the law, not at the politics.", ko: "법원은 정치가 아니라 법에 선을 그었습니다." }
      ]
    },
    {
      q: "푸틴이 새해와 정교회 크리스마스에 임시 휴전을 제안했고 트럼프가 지지했습니다. 며칠짜리 휴전은 의미가 있을까요?",
      qEn: "Putin agreed to two short holiday ceasefires in Ukraine. Do temporary pauses do any good?",
      lines: [
        { en: "A few quiet days let families breathe and aid trucks move.", ko: "며칠의 조용한 시간은 가족이 숨을 돌리고 구호 차량이 움직이게 합니다." },
        { en: "A ceasefire that ends on a calendar date is not a peace plan.", ko: "달력 날짜에 끝나는 휴전은 평화 계획이 아닙니다." },
        { en: "Zelensky's question is the right one: when will the war end?", ko: "젤렌스키의 질문이 핵심입니다. 전쟁은 언제 끝나는가?" }
      ]
    },
    {
      q: "사이버 공격으로 수만 명이 9일째 401k 계좌에 접속하지 못하고 있습니다. 회사는 무엇을 먼저 해야 할까요?",
      qEn: "Customers have been locked out of their 401(k) accounts for nine days after a cyber attack. What should the company do first?",
      lines: [
        { en: "Tell people the truth about what was taken and what was not.", ko: "무엇이 빼앗겼고 무엇은 아닌지 사실대로 알려야 합니다." },
        { en: "Security first is the right call, but silence is not security.", ko: "보안이 먼저라는 판단은 맞지만 침묵은 보안이 아닙니다." },
        { en: "Everyone should save their statements now, before the access returns.", ko: "모두가 접속이 돌아오기 전에 지금 거래내역을 남겨 둬야 합니다." }
      ]
    }
  ],
  "2026-12-16-3": [
    {
      q: "뉴욕 검찰총장이 엔비디아 이사회까지 조사에 나섰습니다. 기업의 정치적 스캔들에서 이사회 책임은 어디까지 물어야 할까요?",
      qEn: "New York's attorney general is now looking at Nvidia's board. How far should directors be held responsible for a CEO's scandal?",
      lines: [
        { en: "A board's job is to ask hard questions before the headlines arrive.", ko: "이사회의 일은 헤드라인이 나기 전에 어려운 질문을 던지는 것입니다." },
        { en: "Directors cannot audit every private decision of a CEO.", ko: "이사들이 CEO의 사생활 결정을 모두 감사할 수는 없습니다." },
        { en: "If they knew and stayed quiet, they own part of the damage.", ko: "알고도 침묵했다면 그 피해의 일부는 그들의 몫입니다." }
      ]
    },
    {
      q: "대법원이 트럼프 대통령의 캐럴 사건 배상 판결을 심리합니다. 대통령의 발언은 개인 책임일까요, 공직 책임일까요?",
      qEn: "The Supreme Court will review the $83 million Carroll verdict. Should a president's words be his own liability or the government's?",
      lines: [
        { en: "A president speaks as one person, not as the whole government.", ko: "대통령은 정부 전체가 아니라 한 사람으로 말합니다." },
        { en: "If the comment came from the job, the taxpayers should carry the cost.", ko: "그 발언이 직무에서 나왔다면 비용은 납세자가 부담해야 합니다." },
        { en: "Either way, a verdict should not disappear because of who the defendant is.", ko: "어느 쪽이든 피고가 누구라는 이유로 판결이 사라져서는 안 됩니다." }
      ]
    },
    {
      q: "지하철 폭력 사건을 연방 범죄로 기소하기 시작했습니다. 지하철 치안은 도시가 맡아야 할까요, 연방이 맡아야 할까요?",
      qEn: "Subway attacks are now being charged as federal crimes. Should subway safety be a city job or a federal one?",
      lines: [
        { en: "The city knows its stations, so it should lead the response.", ko: "도시가 자기 역을 가장 잘 아니 도시가 대응을 이끌어야 합니다." },
        { en: "Repeat offenders slip through local courts, so federal charges help.", ko: "상습범이 지역 법원을 빠져나가니 연방 기소가 도움이 됩니다." },
        { en: "Federal involvement should come with money, not just headlines.", ko: "연방의 개입에는 헤드라인이 아니라 예산이 따라야 합니다." }
      ]
    },
    {
      q: "시리아에서 이스라엘 포탄에 유엔 평화유지군 4명이 숨졌습니다. 오폭이라는 설명만으로 충분할까요?",
      qEn: "Four UN peacekeepers were killed by an Israeli shell in Syria. Is calling it a mistake enough?",
      lines: [
        { en: "An honest investigation matters more than a quick apology.", ko: "빠른 사과보다 정직한 조사가 더 중요합니다." },
        { en: "Peacekeepers wear UN colors, so every strike near them needs a second check.", ko: "평화유지군은 유엔 표식을 달고 있으니 그 근처의 공격은 한 번 더 확인해야 합니다." },
        { en: "Trust on the world stage is rebuilt one explanation at a time.", ko: "국제 무대의 신뢰는 설명 하나하나로 다시 쌓입니다." }
      ]
    },
    {
      q: "메타가 10대의 끝없는 스크롤에 휴식 알림을 넣습니다. 이런 알림이 실제로 도움이 될까요?",
      qEn: "Meta is adding break reminders for teens. Do nudges like these actually work?",
      lines: [
        { en: "A reminder is a speed bump, not a wall.", ko: "알림은 과속방지턱이지 벽은 아닙니다." },
        { en: "Teens ignore warnings that adults would ignore too.", ko: "10대는 어른도 무시할 경고를 무시합니다." },
        { en: "Time limits that actually close the app would change more.", ko: "실제로 앱을 닫게 하는 시간 제한이 더 많은 것을 바꿀 것입니다." }
      ]
    }
  ],
  "2026-12-17-1": [
    {
      q: "트럼프 대통령이 엡스타인 기록 공개 법안에 거부권을 행사했습니다. 대통령의 거부권은 어디까지 허용돼야 할까요?",
      qEn: "Trump vetoed the Epstein records bill. How far should a president's veto power go?",
      lines: [
        { en: "A veto is a check, not a way to bury a bill Congress passed.", ko: "거부권은 견제 수단이지 의회가 통과시킨 법안을 묻는 도구가 아닙니다." },
        { en: "If the law is flawed, the fix belongs in Congress, not on the president's desk.", ko: "법에 결함이 있다면 고칠 곳은 대통령 책상이 아니라 의회입니다." },
        { en: "Voters deserve a clear reason, not just a letter.", ko: "유권자는 편지 한 장이 아니라 분명한 이유를 받을 자격이 있습니다." }
      ]
    },
    {
      q: "러트닉 상무장관이 엔비디아 사건으로 의회에 나옵니다. 장관의 책임은 어디까지일까요?",
      qEn: "Lutnick testifies about the Nvidia scandal. Where does a cabinet secretary's responsibility end?",
      lines: [
        { en: "A secretary answers for the policy, not for a CEO's private life.", ko: "장관은 정책에 책임을 지지 CEO의 사생활까지 책임지지는 않습니다." },
        { en: "If export rules were loosened on his watch, he has to explain why.", ko: "그의 재임 중 수출 규칙이 느슨해졌다면 이유를 설명해야 합니다." },
        { en: "Testimony under oath is where the facts stop being spin.", ko: "선서 증언에서는 사실이 더 이상 홍보 문구가 아닙니다." }
      ]
    },
    {
      q: "미네소타가 프레티 사망 사건의 연방 요원에게 자진 출두를 요구합니다. 연방 요원을 주 법원이 심판할 수 있을까요?",
      qEn: "Minnesota wants the federal agent in the Pretti case to surrender. Should state courts try federal officers?",
      lines: [
        { en: "A badge should not put anyone above state law.", ko: "배지가 누구도 주법 위에 두어서는 안 됩니다." },
        { en: "Federal work needs federal rules, or officers cannot do their jobs.", ko: "연방 업무에는 연방 규칙이 필요합니다. 아니면 요원이 일을 할 수 없습니다." },
        { en: "The family deserves one clear forum and one honest answer.", ko: "유족은 분명한 법정 하나와 정직한 답 하나를 받을 자격이 있습니다." }
      ]
    },
    {
      q: "브루클린 셰프 폭행 사건의 10대들이 법정에 섭니다. 미성년 피고인에게 어떤 처분이 맞을까요?",
      qEn: "Two teens in the Brooklyn chef case are in court. What is the right response for young defendants?",
      lines: [
        { en: "The charge should match what each person actually did.", ko: "혐의는 각자가 실제로 한 일과 맞아야 합니다." },
        { en: "A fifteen-year-old is still someone we are trying to raise, not just punish.", ko: "열다섯 살은 벌할 대상만이 아니라 우리가 함께 키워야 할 사람입니다." },
        { en: "Victims' families should not have to fight for attention too.", ko: "유족이 관심을 받기 위해 또 싸워서는 안 됩니다." }
      ]
    },
    {
      q: "지미 키멜이 ABC와 재계약해 2028년까지 방송을 이어갑니다. 방송사의 결정에 정치적 압력이 작용하면 어떻게 봐야 할까요?",
      qEn: "Jimmy Kimmel signed on with ABC through 2028. What should we make of political pressure on a network?",
      lines: [
        { en: "A network should decide its lineup, not the White House.", ko: "편성은 백악관이 아니라 방송사가 정해야 합니다." },
        { en: "A smaller budget and a pay cut look like a compromise, not a win.", ko: "예산 축소와 출연료 삭감은 승리가 아니라 타협으로 보입니다." },
        { en: "Viewers can tell the difference between a deal and independence.", ko: "시청자는 계약과 독립성의 차이를 알아봅니다." }
      ]
    }
  ],
  "2026-12-17-2": [
    {
      q: "래스킨 의원이 법무부와 FBI의 엔비디아 대응을 조사합니다. 정치적 편향 의혹은 어떻게 검증해야 할까요?",
      qEn: "Raskin is investigating how the DOJ and FBI handled Nvidia. How should we test claims of political bias?",
      lines: [
        { en: "Show the timeline first, then argue about motives.", ko: "먼저 시간표를 보여 주고, 그다음에 동기를 따져야 합니다." },
        { en: "Both agencies should hand over the same documents to everyone.", ko: "두 기관은 모두에게 같은 문서를 내놓아야 합니다." },
        { en: "A probe is not a verdict, and it should not be treated as one.", ko: "조사는 판결이 아니며 그렇게 다뤄져서도 안 됩니다." }
      ]
    },
    {
      q: "영국 총리가 귀족원을 없애고 선출된 상원으로 바꾸려 합니다. 임명직 상원은 정말 필요한가요?",
      qEn: "Britain's PM wants an elected senate instead of the House of Lords. Do we still need an appointed upper house?",
      lines: [
        { en: "A chamber no one voted for should not block what people chose.", ko: "아무도 뽑지 않은 원이 국민이 고른 것을 막아서는 안 됩니다." },
        { en: "Appointed experts can add calm to a noisy elected house.", ko: "임명된 전문가는 시끄러운 선출직 원에 침착함을 더할 수 있습니다." },
        { en: "Change in a centuries-old system should take years, not one term.", ko: "수백 년 된 제도의 변화는 한 임기가 아니라 여러 해가 걸려야 합니다." }
      ]
    },
    {
      q: "EU가 틱톡에 20억 달러 벌금을 물렸습니다. 중독적 설계를 규제하는 것이 옳을까요?",
      qEn: "The EU fined TikTok $2 billion over its addictive design. Should governments regulate how apps are built?",
      lines: [
        { en: "If a product is designed to hook kids, the design is the problem.", ko: "아이를 붙잡아 두도록 설계된 제품이라면 문제는 그 설계입니다." },
        { en: "Fines are cheaper than rebuilding a feed for a platform this size.", ko: "이 규모의 플랫폼에서 벌금은 피드를 다시 짜는 것보다 쌉니다." },
        { en: "Parents cannot fight an algorithm alone.", ko: "부모가 혼자 알고리즘과 싸울 수는 없습니다." }
      ]
    },
    {
      q: "존슨 의장이 감시 프로그램 연장을 두고 민주당과 막판 거래를 했습니다. 이런 깜짝 합의는 민주주의에 어떤 영향을 줄까요?",
      qEn: "Speaker Johnson cut a last-minute deal to extend a surveillance program. What does a surprise deal do to trust?",
      lines: [
        { en: "Votes should not arrive minutes before the last gavel.", ko: "표결이 마지막 망치 소리 몇 분 전에 나와서는 안 됩니다." },
        { en: "Surveillance powers need more debate, not less.", ko: "감시 권한은 논의가 덜이 아니라 더 필요합니다." },
        { en: "Trust breaks in the dark and is rebuilt in the open.", ko: "신뢰는 어둠에서 깨지고 공개된 자리에서 다시 쌓입니다." }
      ]
    },
    {
      q: "국립공원 공공 구역에서 총기 소지가 허용됐습니다. 공공장소에서 총기 허용은 어디까지 가능할까요?",
      qEn: "Guns are now allowed in public areas of national parks. How far should carry rights go in public places?",
      lines: [
        { en: "A park should feel like a park, not like a security checkpoint.", ko: "공원은 검문소가 아니라 공원처럼 느껴져야 합니다." },
        { en: "Self-defense rights do not end at a park gate.", ko: "자기방어 권리는 공원 문에서 끝나지 않습니다." },
        { en: "Rangers and visitors both need clear rules they can follow.", ko: "관리원과 방문자 모두 지킬 수 있는 분명한 규칙이 필요합니다." }
      ]
    }
  ],
  /* 2026-12-17 저녁판 · 2026-12-18 두 편 */
  "2026-12-17-3": [
    {
      q: "의회가 트럼프의 엡스타인 파일 법안 거부권을 뒤집었습니다. 거부권을 뒤집는 것이 옳은 의회 권한일까요?",
      qEn: "Congress overrode Trump's veto of the Epstein files bill. Should Congress be able to override a president's veto?",
      lines: [
        { en: "Voters expect to see the files, and both parties voted for that.", ko: "유권자들이 파일 공개를 기대하고, 양당 의원들이 그렇게 표결했습니다." },
        { en: "A veto exists to stop bad bills, not to hide records.", ko: "거부권은 나쁜 법안을 막는 도구이지 기록을 숨기는 도구가 아닙니다." },
        { en: "The president still has the right to defend his own records.", ko: "대통령도 자기 기록을 지킬 권리는 있습니다." }
      ]
    },
    {
      q: "상무장관은 엔비디아 칩이 중국으로 흘러갔다고 인정하면서도 허점을 막겠다고 했습니다. 기업의 자체 판매 금지 목록만으로 충분할까요?",
      qEn: "Commerce Secretary Lutnick admitted Nvidia chips went to China. Is a company's own no-sell list enough?",
      lines: [
        { en: "A company list cannot replace government export controls.", ko: "기업의 목록이 정부 수출 통제를 대신할 수는 없습니다." },
        { en: "Punishing the company only after the chips arrive is too late.", ko: "칩이 도착한 뒤에야 기업을 처벌하는 것은 너무 늦습니다." },
        { en: "Companies should be allowed to protect their own customers.", ko: "기업이 자기 고객을 스스로 관리할 수 있어야 합니다." }
      ]
    },
    {
      q: "이스라엘이 정착민 폭력 단속에 나섰지만 하루 전에는 3,000채 넘는 주택을 승인했습니다. 이는 모순일까요, 단계적 행보일까요?",
      qEn: "Israel ordered a crackdown on settler violence but approved 3,000 new homes the day before. Is that a contradiction?",
      lines: [
        { en: "You cannot say you want peace and keep building settlements.", ko: "평화를 원한다면서 정착촌을 계속 짓는 건 모순입니다." },
        { en: "Dismantling outposts is a real change worth noticing.", ko: "전초기지를 해체하는 것은 주목할 만한 실제 변화입니다." },
        { en: "Security and housing are separate promises to different voters.", ko: "안보와 주택은 서로 다른 유권자에게 한 별개의 약속입니다." }
      ]
    },
    {
      q: "브루클린 셰프 사건의 15세 소녀가 구금에서 풀려났습니다. 흉악범죄를 저지른 미성년자는 어떻게 책임을 지게 해야 할까요?",
      qEn: "A 15-year-old in the Brooklyn chef case was released from detention. How should minors who commit violent crimes be held accountable?",
      lines: [
        { en: "Mothers and family court can help, but a life was lost.", ko: "어머니와 가정법원도 도움이 되겠지만 한 사람의 생명이 사라졌습니다." },
        { en: "Minors should be treated differently from adults.", ko: "미성년자는 성인과 다르게 다뤄져야 합니다." },
        { en: "The punishment should focus on the victim's family too.", ko: "처벌은 피해자 유족의 입장도 함께 생각해야 합니다." }
      ]
    },
    {
      q: "엘니뇨가 화이트 크리스마스를 막을 수 있다지만 다음 주 폭풍이 희망을 남깁니다. 날씨 예보를 얼마나 믿나요?",
      qEn: "El Nino could ruin a white Christmas, but a storm next week leaves hope. How much do you trust long-range forecasts?",
      lines: [
        { en: "I plan for snow but always keep a backup.", ko: "눈을 기대하되 늘 대비는 해 둡니다." },
        { en: "Forecasts change so fast that I check again the day before.", ko: "예보는 너무 빨리 바뀌어서 전날 다시 확인합니다." },
        { en: "A white Christmas is nice, but safe travel matters more.", ko: "화이트 크리스마스도 좋지만 안전한 이동이 더 중요합니다." }
      ]
    }
  ],
  "2026-12-18-1": [
    {
      q: "러트닉 상무장관이 또 의회의 질타를 받았습니다. 공직자의 답변이 신뢰를 얻으려면 무엇이 필요할까요?",
      qEn: "Secretary Lutnick faced another round of criticism from Congress. What makes a public official's answer trustworthy?",
      lines: [
        { en: "He should admit mistakes instead of blaming the process.", ko: "절차를 탓하기보다 실수를 인정해야 합니다." },
        { en: "Clear documents are better than clever arguments.", ko: "교묘한 변명보다 분명한 문서가 낫습니다." },
        { en: "He deserves time to fix the problem he found.", ko: "그가 발견한 문제를 고칠 시간을 줘야 합니다." }
      ]
    },
    {
      q: "워싱턴DC가 연말 표결로 대통령의 건설 사업을 막는 소송을 냈습니다. 임기 막바지에 밀어붙이는 표결, 어떻게 보나요?",
      qEn: "DC is suing to stop a New Year's Eve vote on Trump's construction projects. Should lame-duck votes be allowed?",
      lines: [
        { en: "A holiday vote should not bypass federal law.", ko: "연휴 표결로 연방법을 우회해서는 안 됩니다." },
        { en: "Voters chose a new Congress, and it should have a say.", ko: "유권자는 새 의회를 뽑았고, 그 의회가 목소리를 내야 합니다." },
        { en: "The projects were planned in public and deserve a vote.", ko: "사업들은 공개적으로 계획됐으니 표결받을 자격이 있습니다." }
      ]
    },
    {
      q: "미국이 쿠바에서 고위급 군사작전을 준비한다는 보도가 나왔습니다. 외국 지도부를 '빼내는' 작전은 정당할 수 있을까요?",
      qEn: "Reports say the U.S. is planning a high-level military operation in Cuba. Can an operation to remove a foreign leader be justified?",
      lines: [
        { en: "Military action without clear goals only creates new problems.", ko: "분명한 목표 없는 군사 행동은 새 문제만 만듭니다." },
        { en: "Regional security sometimes requires hard choices.", ko: "지역 안보를 위해 어려운 선택이 필요할 때도 있습니다." },
        { en: "Congress should debate any operation before troops move.", ko: "병력이 움직이기 전에 의회가 논의해야 합니다." }
      ]
    },
    {
      q: "리처드 글로십이 30년 만에 자유를 얻었습니다. 사형 제도에 대한 생각이 달라졌나요?",
      qEn: "Richard Glossip is free after nearly 30 years on death row. Has this case changed how you see the death penalty?",
      lines: [
        { en: "One innocent night would be one too many.", ko: "단 하룻밤의 억울함도 너무 많습니다." },
        { en: "Courts should be sure beyond doubt before using the death penalty.", ko: "사형을 내리기 전에 법원은 의심의 여지가 없어야 합니다." },
        { en: "Justice for the victim's family still matters.", ko: "피해자 가족에 대한 정의도 여전히 중요합니다." }
      ]
    },
    {
      q: "저스틴 팀버레이크가 세 살 때의 학대를 처음으로 고백했습니다. 어른이 된 뒤 유년기 상처를 말하는 일은 어떤 의미가 있을까요?",
      qEn: "Justin Timberlake spoke for the first time about abuse he suffered as a toddler. What does it mean when adults share childhood trauma?",
      lines: [
        { en: "Speaking openly can help other survivors feel less alone.", ko: "공개적으로 말하는 것은 다른 생존자에게 외로움이 덜하다는 위로가 됩니다." },
        { en: "It can also protect children in similar situations today.", ko: "오늘날 비슷한 상황의 아이들을 보호하는 데도 도움이 됩니다." },
        { en: "Such stories should be shared only when the person feels ready.", ko: "그런 이야기는 본인이 준비됐을 때만 꺼내야 합니다." }
      ]
    }
  ],
  "2026-12-18-2": [
    {
      q: "루이지 망조네가 오늘 선고를 받습니다. 검찰은 종신형, 변호인은 25년 이하를 요청했습니다. 어떤 형이 적절할까요?",
      qEn: "Luigi Mangione is being sentenced today. Prosecutors want life and his lawyers want 25 years or less. What sentence is fair?",
      lines: [
        { en: "A life was taken, so the maximum is fair.", ko: "한 사람의 생명이 사라졌으니 최고형이 공정합니다." },
        { en: "The court must weigh his age and his guilty plea.", ko: "법원은 그의 나이와 유죄 인정을 함께 저울질해야 합니다." },
        { en: "No sentence can undo what happened that day.", ko: "어떤 형벌도 그날의 일을 되돌릴 수는 없습니다." }
      ]
    },
    {
      q: "브루클린에서 재키 량의 장례식이 열렸습니다. 지하철 안전을 위해 3억 5천만 달러가 투입됩니다. 그 돈이 어디에 먼저 쓰여야 할까요?",
      qEn: "Jackie Liang's funeral took place in Brooklyn, and $350 million is going to subway safety. Where should that money go first?",
      lines: [
        { en: "Police and cameras should be near platforms at night.", ko: "밤에는 승강장 근처에 경찰과 카메라를 배치해야 합니다." },
        { en: "Mental health teams can prevent crises before they grow.", ko: "정신건강 대응팀이 위기가 커지기 전에 막을 수 있습니다." },
        { en: "Regular riders should have a voice in the plan.", ko: "평소 지하철을 타는 시민이 계획에 목소리를 내야 합니다." }
      ]
    },
    {
      q: "CNN의 에런 블레이크는 트럼프가 더 이상 당 지도부를 신경 쓰지 않는 국면에 들어섰다고 했습니다. 대통령이 지지층만 바라보는 정치, 어떤 결과를 낳을까요?",
      qEn: "CNN's Aaron Blake says Trump is entering a phase where he no longer cares about party leaders. What does base-first politics produce?",
      lines: [
        { en: "It can be honest, but it leaves no room for compromise.", ko: "솔직할 수는 있지만 타협할 여지는 없어집니다." },
        { en: "A president should work for the whole country, not only supporters.", ko: "대통령은 지지자만이 아니라 온 국민을 위해 일해야 합니다." },
        { en: "Parties usually pay for this strategy at the polls.", ko: "당은 보통 이런 전략의 대가를 선거에서 치릅니다." }
      ]
    },
    {
      q: "엘리자베스 홈스가 검찰이 증거를 숨겼다며 유죄 취소를 청구했습니다. 오래된 유죄 판결을 다시 여는 것은 어디까지 허용돼야 할까요?",
      qEn: "Elizabeth Holmes claims prosecutors hid evidence and wants her conviction thrown out. How far should courts go to reopen old convictions?",
      lines: [
        { en: "If evidence was truly hidden, the conviction has to be reviewed.", ko: "증거가 정말 숨겨졌다면 유죄 판결을 다시 봐야 합니다." },
        { en: "A final verdict protects victims and the justice system.", ko: "확정된 판결은 피해자와 사법 체계를 지켜 줍니다." },
        { en: "New technology can reveal old mistakes, so courts must stay open.", ko: "새 기술이 옛 실수를 드러낼 수 있으니 법원은 열린 자세여야 합니다." }
      ]
    },
    {
      q: "대학 미식축구 플레이오프에서 법원 결정으로 쿼터백이 출전 자격을 되찾았습니다. 스포츠의 자격 문제를 법원이 정하는 것, 어떻게 보나요?",
      qEn: "A court ruling restored a Texas Tech quarterback's eligibility for the playoffs. Should courts decide who can play in college sports?",
      lines: [
        { en: "Athletes need quick rulings before the game starts.", ko: "선수들은 경기가 시작되기 전에 신속한 판단이 필요합니다." },
        { en: "Sports leagues should set clear rules so courts rarely step in.", ko: "스포츠 리그가 규칙을 분명히 정해 법원이 덜 개입하게 해야 합니다." },
        { en: "One court order can break fairness for the other team.", ko: "법원 결정 하나가 상대 팀의 공정함을 깰 수 있습니다." }
      ]
    }
  ]
,
  "2026-12-18-3": [
    {
      q: "망조네가 35년이 넘는 징역형을 선고받았습니다. 검찰은 종신형을 원했고 변호인은 25년 이하를 요청했습니다. 어떤 형이 적절할까요?",
      qEn: "Mangione was sentenced to just over 35 years in prison. Prosecutors wanted life and his lawyers asked for 25 years or less. What sentence is fair?",
      lines: [
        { en: "A life was taken, so a long sentence is justified.", ko: "한 사람의 생명이 사라졌으니 긴 형은 정당합니다." },
        { en: "The judge had to weigh his guilty plea and his age.", ko: "판사는 유죄 인정과 그의 나이를 함께 저울질해야 했습니다." },
        { en: "His state murder trial in February will decide the rest.", ko: "남은 문제는 2월의 주 살인 재판이 결정할 것입니다." }
      ]
    },
    {
      q: "델파이 10대 살인사건에서 항소법원이 리처드 앨런의 유죄 판결을 뒤집고 새 재판을 명령했습니다. 격리 중 정신병을 앓던 피고인의 자백을 증거로 쓴 것은 어떻게 봐야 할까요?",
      qEn: "An appeals court overturned Richard Allen's Delphi murder convictions and ordered a new trial. What do you think about using confessions from a defendant who was psychotic in isolation?",
      lines: [
        { en: "Confessions made in psychosis should never reach a jury.", ko: "정신병 상태에서 한 자백은 배심원에게 전달되지 말아야 합니다." },
        { en: "The victims' families deserve answers, not endless retrials.", ko: "유족들은 끝없는 재판이 아니라 답을 받을 자격이 있습니다." },
        { en: "Long solitary confinement is dangerous and must be limited.", ko: "장기 격리는 위험하므로 제한돼야 합니다." }
      ]
    },
    {
      q: "의회가 8년 만에 농업법을 통과시켰습니다. 식품권(SNAP) 지원 변경이 약 2년 미뤄집니다. 이 타협을 어떻게 평가하나요?",
      qEn: "Congress passed a farm bill after eight years and delayed changes to SNAP by about two years. How do you view this compromise?",
      lines: [
        { en: "Delaying the SNAP cuts protects families for now.", ko: "SNAP 삭감을 미룬 것은 당분간 가정을 보호해 줍니다." },
        { en: "Congress should not keep pushing hard choices to the future.", ko: "의회는 어려운 결정을 계속 미뤄서는 안 됩니다." },
        { en: "A bipartisan deal after eight years is a real win.", ko: "8년 만의 초당적 합의는 진짜 성과입니다." }
      ]
    },
    {
      q: "연방 판사가 쿠바 관타나모만에 ICE 수감자를 구금하는 정책을 막았습니다. 이민자 구금 시설을 해외에 두는 것은 허용돼야 할까요?",
      qEn: "A federal judge blocked the policy of holding ICE detainees at Guantanamo Bay. Should immigration detention be allowed outside the United States?",
      lines: [
        { en: "Federal law stops at the border, so the judge is right.", ko: "연방법은 국경에서 멈추므로 판사의 판단이 맞습니다." },
        { en: "Detention should stay near lawyers and families.", ko: "구금은 변호사와 가족 가까이에 있어야 합니다." },
        { en: "The government must explain why a remote base is needed.", ko: "정부는 왜 외딴 기지가 필요한지 설명해야 합니다." }
      ]
    },
    {
      q: "어벤져스: 둠스데이와 듄: 파트 3가 같은 날 개봉해 '듄스데이'가 됐습니다. 두 작품이 동시에 개봉하는 것이 극장가에 도움이 될까요?",
      qEn: "Avengers: Doomsday and Dune Part 3 opened on the same day as Dunesday. Does releasing two blockbusters together help movie theaters?",
      lines: [
        { en: "It gives audiences a reason to go back to theaters.", ko: "관객에게 다시 극장에 갈 이유를 줍니다." },
        { en: "Two big movies can crowd out smaller films.", ko: "큰 영화 두 편이 작은 영화를 밀어낼 수 있습니다." },
        { en: "I will see both and decide for myself.", ko: "저는 둘 다 보고 직접 판단할 것입니다." }
      ]
    }
  ],
  "2026-12-19-1": [
    {
      q: "오케피노키 늪이 미국의 최신 유네스코 세계유산이 됐습니다. 이탄지가 숲보다 두 배 많은 탄소를 저장한다고 합니다. 늪을 지키는 일이 왜 중요할까요?",
      qEn: "The Okefenokee Swamp became America's newest UNESCO World Heritage Site. Peatlands store twice as much carbon as forests. Why does protecting a swamp matter?",
      lines: [
        { en: "Swamps are climate shields that we often misunderstand.", ko: "늪은 우리가 흔히 오해하는 기후 방어벽입니다." },
        { en: "Preserving wetlands is cheaper than repairing the damage.", ko: "습지를 지키는 것이 피해를 되돌리는 것보다 쌉니다." },
        { en: "More visitors may bring more support for protection.", ko: "방문이 늘면 보호에 대한 지지도 커질 수 있습니다." }
      ]
    },
    {
      q: "방글라데시 소녀들이 스케이트보드로 자신감을 키우고 있습니다. 소외된 아이들에게 스포츠가 어떤 힘이 될까요?",
      qEn: "Girls in Bangladesh are building confidence through skateboarding. How can sports empower children from marginalized communities?",
      lines: [
        { en: "Mastering a hard trick teaches you to keep trying.", ko: "어려운 기술을 해내면 계속 도전하는 법을 배웁니다." },
        { en: "A skateboard gives them a place where everyone is equal.", ko: "스케이트보드는 모두가 평등한 공간을 줍니다." },
        { en: "Support should continue off the board too.", ko: "보드 밖에서의 지원도 이어져야 합니다." }
      ]
    },
    {
      q: "아마존 배달 기사 아모스 잭슨이 현관에서 부른 캐럴로 5,000달러가 넘는 선물을 받았습니다. 작은 친절이 이렇게 커질 수 있을까요?",
      qEn: "Amazon driver Amos Jackson sang a carol on a porch and received more than $5,000 in gifts. How can a small kindness grow so big?",
      lines: [
        { en: "One small act of joy can bring strangers together.", ko: "작은 기쁨의 행동 하나가 낯선 사람들을 모읍니다." },
        { en: "He deserves the chance to pursue his music dream.", ko: "그는 음악 꿈을 좇을 기회를 받을 자격이 있습니다." },
        { en: "Generosity like this gives people hope.", ko: "이런 베풂은 사람들에게 희망을 줍니다." }
      ]
    },
    {
      q: "중고 선물을 뜻하는 '쓰리프트마스'가 인기를 얻고 있습니다. 연구에 따르면 받는 사람은 정서적인 선물을 더 좋아합니다. 중고 선물을 해도 될까요?",
      qEn: "Thriftmas, buying gifts secondhand, is growing. Research says recipients prefer sentimental gifts. Is it okay to give a pre-owned gift?",
      lines: [
        { en: "If it is thoughtful and fits their taste, a secondhand gift is great.", ko: "정성이 담겼고 취향에 맞는다면 중고 선물도 훌륭합니다." },
        { en: "Price does not always equal thoughtfulness.", ko: "가격이 항상 정성을 뜻하지는 않습니다." },
        { en: "I would rather give something meaningful than something expensive.", ko: "비싼 것보다 의미 있는 것을 주고 싶습니다." }
      ]
    },
    {
      q: "데이브 퍼처스가 42시간 3분 동안 크리스마스 노래 684곡을 불러 기네스 기록을 세웠습니다. 이런 도전을 어떻게 보나요?",
      qEn: "Dave Purchase sang 684 Christmas songs for 42 hours and 3 minutes to set a Guinness record. What do you think of this kind of challenge?",
      lines: [
        { en: "It is a fun way to bring his community together.", ko: "지역 공동체를 하나로 모으는 재미있는 방법입니다." },
        { en: "Staying awake for two days sounds incredibly hard.", ko: "이틀을 깨어 있는 것은 믿기 힘들 만큼 어렵습니다." },
        { en: "I respect anyone who chases a dream that far.", ko: "꿈을 그만큼 좇는 사람을 존경합니다." }
      ]
    }
  ],
  "2026-12-20-1": [
    {
      q: "미군 특수부대 병사가 마두로 체포 작전에 참여하면서 그 작전의 결과에 폴리마켓에서 베팅했습니다. 군인이 자기 작전의 결과에 베팅하는 일을 어떻게 봐야 할까요?",
      qEn: "A US Special Forces soldier bet on Polymarket about the Maduro raid he helped execute. How should we view a soldier betting on his own mission?",
      lines: [
        { en: "Using classified information for personal gain is a serious betrayal of trust.", ko: "기밀 정보로 개인 이득을 보는 것은 신뢰에 대한 중대한 배신입니다." },
        { en: "Soldiers should follow the same insider trading rules as everyone else.", ko: "군인도 다른 사람과 똑같은 내부자거래 규칙을 따라야 합니다." },
        { en: "He knew the operation was likely to happen, so his bets were not simple gambling.", ko: "그는 작전이 실행될 가능성이 높다는 걸 알았으니 단순한 도박이 아니었습니다." }
      ]
    },
    {
      q: "배심원단은 밴다이크에게 전신사기 유죄를 선고했지만, 기밀정보 유용 등 나머지 네 혐의는 무죄로 판단했습니다. 이 엇갈린 평결은 무엇을 뜻할까요?",
      qEn: "The jury found Van Dyke guilty of wire fraud but not guilty on the four other counts. What does this split verdict mean?",
      lines: [
        { en: "The jury may have believed the trades were wrong but did not rely on classified information.", ko: "배심원단은 거래가 잘못됐다고 봤지만 기밀 정보에 의존하지는 않았다고 본 것 같습니다." },
        { en: "A split verdict sends a mixed message to prosecutors.", ko: "엇갈린 평결은 검찰에 엇갈린 메시지를 보냅니다." },
        { en: "It may make future insider trading cases harder to bring.", ko: "앞으로 내부자거래 사건을 기소하기 더 어려워질 수 있습니다." }
      ]
    },
    {
      q: "검찰은 이 베팅이 도박이 아니라 금융 이익과 연결된 계약, 즉 '스왑'이라고 주장했습니다. 베팅과 스왑의 차이가 왜 중요할까요?",
      qEn: "Prosecutors argued the bets were not gambling but swaps tied to financial interests. Why does the difference between a bet and a swap matter?",
      lines: [
        { en: "If it counts as a swap, it is regulated as a financial product.", ko: "스왑으로 인정되면 금융 상품처럼 규제됩니다." },
        { en: "The platforms say prediction markets are not gambling to avoid gambling regulations.", ko: "예측시장 플랫폼들은 도박 규제를 피하려고 스스로 도박이 아니라고 말합니다." },
        { en: "The judge's definition of a swap decides several of the charges.", ko: "법원이 스왑을 어떻게 정의하느냐가 여러 혐의를 가릅니다." }
      ]
    },
    {
      q: "예측시장은 이제 정치 후보나 전쟁 같은 사건에도 베팅할 수 있을 만큼 커졌습니다. 정부 고위층이 가진 정보로 돈을 버는 구조를 어떻게 막아야 할까요?",
      qEn: "Prediction markets now let people bet on elections and wars. How can we stop government insiders from profiting on information they hold?",
      lines: [
        { en: "Government insiders should never be allowed to profit from classified information.", ko: "정부 내부자가 기밀 정보로 이익을 얻도록 허용해서는 안 됩니다." },
        { en: "Stricter disclosure rules and monitoring could prevent abuse.", ko: "더 엄격한 공개 규정과 감시가 남용을 막을 수 있습니다." },
        { en: "The platforms themselves should also ban suspicious accounts.", ko: "플랫폼들도 의심스러운 계정을 정지해야 합니다." }
      ]
    },
    {
      q: "이번 재판은 예측시장 규제 논쟁의 시험대가 됐습니다. 예측시장을 도박으로 규제해야 할까요, 아니면 금융 시장으로 인정해야 할까요?",
      qEn: "This trial has become a test for how we regulate prediction markets. Should they be treated as gambling or as financial markets?",
      lines: [
        { en: "They should be regulated like financial markets, with strong insider trading rules.", ko: "강력한 내부자거래 규칙과 함께 금융시장처럼 규제해야 합니다." },
        { en: "If they are treated as gambling, states could tax them heavily.", ko: "도박으로 취급되면 주 정부가 세금을 크게 매길 수 있습니다." },
        { en: "Either way, they cannot be a safe haven for insider trading.", ko: "어느 쪽이든 내부자거래의 안전한 피난처가 되어서는 안 됩니다." }
      ]
    }
  ],
  "2026-12-21-1":   [
    {
      q: "미국이 쿠바에서 특수전 병력을 동원한 군사작전을 검토하고 있습니다. 미국이 쿠바에 군사 행동을 하면 어떻게 될까요?",
      qEn: "The US is reportedly planning a possible military operation in Cuba involving special operations forces. What do you think would happen if the US took military action against Cuba?",
      lines: [
        { en: "A new military operation could pull the United States into another long conflict.", ko: "새 군사작전은 미국을 또 다른 장기 분쟁으로 끌어들일 수 있습니다." },
        { en: "Cuba is already suffering from blackouts and shortages of food and medicine.", ko: "쿠바는 이미 정전과 식량·의약품 부족으로 고통받고 있습니다." },
        { en: "Diplomatic talks would be a better way to solve the problem.", ko: "외교 협상이 문제를 해결하는 더 나은 방법일 것입니다." }
      ]
    },
    {
      q: "싱가포르 기업 메가스피드가 고급 AI 칩을 중국으로 밀수한 혐의로 조사를 받고 있습니다. 첨단 AI 칩 수출을 통제해야 할까요?",
      qEn: "Singapore-based Megaspeed is under investigation for allegedly smuggling advanced AI chips into China. Should exports of advanced AI chips be tightly controlled?",
      lines: [
        { en: "Advanced chips could be used for military or surveillance purposes in China.", ko: "첨단 칩은 중국에서 군사나 감시 목적으로 쓰일 수 있습니다." },
        { en: "Strict export controls may slow down innovation and trade.", ko: "엄격한 수출 통제는 혁신과 무역을 늦출 수 있습니다." },
        { en: "Companies should know exactly who is buying their products.", ko: "기업은 자기 제품을 누가 사는지 정확히 알아야 합니다." }
      ]
    },
    {
      q: "앤디 김 상원의원은 러트닉 상무장관이 억만장자 CEO들에게 특혜를 줬다며 사퇴를 촉구했습니다. 정치인이 자기가 규제하는 기업에 투자하는 것을 어떻게 봐야 할까요?",
      qEn: "Senator Andy Kim called for Commerce Secretary Lutnick to resign, saying he gave a fast lane to billionaire CEOs. How should we view politicians who invest in companies they regulate?",
      lines: [
        { en: "Politicians should not profit from companies they are supposed to regulate.", ko: "정치인은 자기가 규제해야 할 기업에서 이익을 얻어서는 안 됩니다." },
        { en: "Investments should be disclosed and reviewed by an independent body.", ko: "투자는 공개되고 독립 기구의 검토를 받아야 합니다." },
        { en: "Even the appearance of a conflict of interest damages public trust.", ko: "이해충돌처럼 보이는 것만으로도 국민의 신뢰가 무너집니다." }
      ]
    },
    {
      q: "마두로 체포 작전에 베팅한 특수부대원은 전신사기로 유죄, 다른 네 혐의는 무죄를 받았습니다. 이 엇갈린 평결을 어떻게 해석할 수 있을까요?",
      qEn: "The Special Forces soldier who bet on the Maduro raid was convicted of wire fraud but acquitted on four other charges. How do you interpret this split verdict?",
      lines: [
        { en: "The jury believed he broke the law, but not all of the charges were proven.", ko: "배심원단은 그가 법을 어겼다고 봤지만 모든 혐의가 입증된 것은 아니었습니다." },
        { en: "It suggests that punishing insider trading on prediction markets is complicated.", ko: "예측시장 내부자거래를 처벌하는 일이 복잡하다는 것을 보여 줍니다." },
        { en: "The case may set an important example for future trials.", ko: "이 사건은 앞으로의 재판에 중요한 본보기가 될 수 있습니다." }
      ]
    },
    {
      q: "이란과 이라크가 폭력성과 성적 콘텐츠를 이유로 ‘그랜드 테프트 오토 6’을 금지했습니다. 정부가 게임을 법으로 금지하는 것이 옳을까요?",
      qEn: "Iran and Iraq banned Grand Theft Auto VI, citing its violence and sexual content. Is it right for governments to ban video games?",
      lines: [
        { en: "Parents, not governments, should decide what children can play.", ko: "아이들이 무엇을 할 수 있는지는 정부가 아니라 부모가 정해야 합니다." },
        { en: "Age ratings are better than a complete ban.", ko: "완전한 금지보다는 연령 등급제가 더 낫습니다." },
        { en: "Banning a popular game may only make people want it more.", ko: "인기 게임을 금지하면 오히려 사람들이 더 갖고 싶어할 수 있습니다." }
      ]
    }
  ],
  "2026-12-21-2":   [
    {
      q: "크리스마스 여행철에 대륙을 가로지르는 겨울 폭풍이 수백만 명의 이동을 위협하고 있습니다. 이런 폭풍에 어떻게 대비해야 할까요?",
      qEn: "A cross-country winter storm is threatening travel for millions of people during the Christmas travel rush. How should people prepare for a storm like this?",
      lines: [
        { en: "Travelers should check their flights early and have a backup plan.", ko: "여행자는 항공편을 일찍 확인하고 대비책을 마련해야 합니다." },
        { en: "It is safer to stay home and delay the trip until the weather clears.", ko: "집에 머물며 날씨가 나아질 때까지 여행을 미루는 편이 안전합니다." },
        { en: "Keeping warm clothes, food, and water in the car is always wise.", ko: "차 안에 따뜻한 옷과 음식, 물을 챙겨 두는 것이 항상 현명합니다." }
      ]
    },
    {
      q: "노로바이러스가 미국 곳곳에서 확산하며 학교가 문을 닫았습니다. 연말 모임에서 어떻게 예방해야 할까요?",
      qEn: "Norovirus is spreading widely across the US and some schools have shut down. How can people avoid getting sick at holiday gatherings?",
      lines: [
        { en: "Washing hands with soap and water is the most effective way to stay safe.", ko: "비누와 물로 손을 씻는 것이 가장 효과적인 예방법입니다." },
        { en: "Hand sanitizer alone does not work well against norovirus.", ko: "손 소독제만으로는 노로바이러스에 잘 듣지 않습니다." },
        { en: "People with symptoms should stay home and avoid preparing food for others.", ko: "증상이 있으면 집에 머물며 다른 사람을 위한 음식 준비를 피해야 합니다." }
      ]
    },
    {
      q: "트럼프 대통령이 온타리오호를 ‘레이크 아메리카’로 부르자 뉴욕주 로체스터시와 먼로 카운티가 소송을 냈습니다. 이 이름 변경을 어떻게 봐야 할까요?",
      qEn: "Rochester and Monroe County are suing the Trump administration after President Trump called Lake Ontario ‘Lake America.’ What do you think about this name change?",
      lines: [
        { en: "Changing the name of a lake has real economic costs for local businesses.", ko: "호수 이름을 바꾸면 지역 기업에 실제 경제적 비용이 생깁니다." },
        { en: "The name of Lake Ontario has been shared with Canada for a long time.", ko: "온타리오호라는 이름은 오랫동안 캐나다와 함께 써 온 것입니다." },
        { en: "A lawsuit seems like a reasonable way to challenge the decision.", ko: "소송은 그 결정에 이의를 제기하는 합리적인 방법으로 보입니다." }
      ]
    },
    {
      q: "교황 레오가 성탄 연설에서 성직자 성학대 문제를 투명하게 다루라고 촉구했습니다. 교회는 앞으로 어떻게 변해야 할까요?",
      qEn: "Pope Leo used his Christmas address to call for transparency on clerical sexual abuse. How should the Church change in the future?",
      lines: [
        { en: "Church leaders should be held accountable when they cover up abuse.", ko: "성학대를 은폐한 교회 지도자는 책임을 져야 합니다." },
        { en: "Victims need to be heard and supported with real resources.", ko: "피해자들은 이야기를 듣고 실질적인 지원을 받아야 합니다." },
        { en: "Independent review boards could help rebuild trust.", ko: "독립적인 조사 기구가 신뢰를 회복하는 데 도움이 될 수 있습니다." }
      ]
    },
    {
      q: "포 시즌스의 프랭키 밸리가 92세로 별세했습니다. 1960년대 음악이나 기억에 남는 옛날 노래가 있나요?",
      qEn: "Frankie Valli, the front man of the Four Seasons, has died at 92. What do you remember about music from the 1960s or old songs that stay with you?",
      lines: [
        { en: "His high voice made songs like Sherry unforgettable.", ko: "그의 높은 목소리는 ‘셰리’ 같은 노래를 잊지 못하게 합니다." },
        { en: "Old songs often remind people of their childhood and family.", ko: "옛날 노래는 사람들에게 어린 시절과 가족을 떠올리게 합니다." },
        { en: "Jersey Boys helped younger fans discover the Four Seasons.", ko: "뮤지컬 ‘저지 보이스’는 젊은 팬들이 포 시즌스를 알게 해 주었습니다." }
      ]
    }
  ],
  "2026-12-22-2":   [
    {
      q: "식스 플래그스가 '엑스2' 롤러코스터의 뇌출혈 같은 심각한 부상을 캘리포니아 당국에 제대로 신고하지 않았다는 CNN 취재가 나왔습니다. 놀이공원 부상 신고는 얼마나 엄격해야 할까요?",
      qEn: "A CNN investigation found that Six Flags failed to report serious injuries like brain bleeds from its X2 roller coaster to California regulators. How strict should amusement park injury reporting be?",
      lines: [
        { en: "Parks should report every injury that requires more than basic first aid, even if they learn about it through a lawsuit.", ko: "놀이공원은 소송을 통해 알게 된 경우에도 기본 응급처치를 넘는 모든 부상을 신고해야 합니다." },
        { en: "Regulators need accurate data to spot dangerous patterns early.", ko: "규제 당국은 위험한 패턴을 일찍 발견하려면 정확한 자료가 필요합니다." },
        { en: "Strong fines may be the only way to make parks take reporting seriously.", ko: "강한 벌금이 공원들이 신고 의무를 진지하게 여기게 하는 유일한 방법일 수 있습니다." }
      ]
    },
    {
      q: "트럼프 도서관 재단이 백악관 인근 적십자 본부를 감정가의 4분의 1도 안 되는 2,500만 달러에 사들이려는 거래를 민주당이 막겠다고 나섰습니다. 이런 거래를 어떻게 봐야 할까요?",
      qEn: "Democrats are vowing to block a reported $25 million deal to sell the Red Cross headquarters near the White House to Trump's library foundation. What do you think about this deal?",
      lines: [
        { en: "Federal property should be sold through an open, competitive process.", ko: "연방 재산은 공개적이고 경쟁적인 절차를 거쳐 팔아야 합니다." },
        { en: "The fact that the buyer's board includes the president's family raises serious concerns.", ko: "매수자 이사회에 대통령 가족이 있다는 점은 심각한 우려를 낳습니다." },
        { en: "The Red Cross has served the public on that block for more than a century.", ko: "적십자는 그 블록에서 100년 넘게 공공을 위해 일해 왔습니다." }
      ]
    },
    {
      q: "남가주 산악도로에서 폭설에 차량 수십 대가 갇히고 시애틀 공항 활주로도 폐쇄됐습니다. 크리스마스 여행철에 이렇게 폭풍이 몰아칠 때, 어떤 준비가 필요할까요?",
      qEn: "Dozens of cars got stuck in heavy snow in Southern California, and snow also shut down runways at Seattle's airport. What should people do when a storm hits during the Christmas travel season?",
      lines: [
        { en: "Check the forecast and road conditions before leaving home.", ko: "집을 나서기 전에 예보와 도로 상황을 확인해야 합니다." },
        { en: "Keep chains, blankets, food, and water in the car during winter trips.", ko: "겨울 여행에서는 체인과 담요, 음식, 물을 차에 챙겨야 합니다." },
        { en: "It is better to delay travel than to drive into a blizzard.", ko: "블리자드 속으로 운전해 들어가는 것보다 여행을 미루는 편이 낫습니다." }
      ]
    },
    {
      q: "트럼프 행정부가 결혼한 전업주부 부부에게 아이 1명당 9,000달러를 지급하는 방안을 추진하자 보수 진영에서도 반발이 나왔습니다. 이 제안을 어떻게 평가하시나요?",
      qEn: "The Trump administration wants to pay married stay-at-home parents $9,000 per child, and even some conservatives are pushing back. What do you think of this proposal?",
      lines: [
        { en: "Parents should be free to decide whether one of them stays home with the children.", ko: "부모 중 한 명이 아이와 집에 머물지 여부는 부모가 자유롭게 정해야 합니다." },
        { en: "Taking money from a childcare fund for low-income working families is unfair.", ko: "저소득 맞벌이 가정을 돕는 보육 기금에서 돈을 빼앗는 것은 불공평합니다." },
        { en: "Support for families with young children should not depend on their marriage status.", ko: "어린 자녀가 있는 가정에 대한 지원이 결혼 여부에 따라 갈려서는 안 됩니다." }
      ]
    },
    {
      q: "유엔이 65년 만에 처음으로 캐서린 폴러드를 두 달짜리 임시 사무총장으로 지명합니다. 유엔이 이렇게 임시 체제로 가는 것을 어떻게 봐야 할까요?",
      qEn: "The United Nations is set to name Catherine Pollard as a caretaker secretary general for just two months, the first in 65 years. What do you think about the UN in a caretaker mode?",
      lines: [
        { en: "A caretaker leader can keep daily operations stable during a deadlock.", ko: "교착 상태에서 임시 수장은 일상 운영을 안정적으로 지킬 수 있습니다." },
        { en: "The world needs strong leadership at the UN for crises and diplomatic work.", ko: "세계는 위기와 외교를 위해 유엔에 강한 리더십이 필요합니다." },
        { en: "The Security Council should find a permanent leader as soon as possible.", ko: "안전보장이사회는 가능한 한 빨리 정식 사무총장을 정해야 합니다." }
      ]
    }
  ],
  "2026-12-22-1":   [
    {
      q: "이스라엘의 새 총리 가디 에이젠코트가 마러라고에서 트럼프 대통령과 처음 얼굴을 맞댑니다. 이 회담에서 가장 중요한 의제는 무엇이라고 생각하시나요?",
      qEn: "Israel's new Prime Minister Gadi Eisenkot is meeting President Trump at Mar-a-Lago for the first time. What do you think should be the most important issue on their agenda?",
      lines: [
        { en: "Stopping Iran from obtaining nuclear weapons must be the top priority.", ko: "이란이 핵무기를 얻지 못하게 하는 것이 최우선 과제여야 합니다." },
        { en: "Both leaders also need to discuss a realistic plan for Gaza.", ko: "두 정상은 가자에 대한 현실적인 계획도 논의해야 합니다." },
        { en: "The United States and Israel should find a strategy that avoids a wider war.", ko: "미국과 이스라엘은 더 큰 전쟁을 피하는 전략을 찾아야 합니다." }
      ]
    },
    {
      q: "하원이 고급 AI 칩 수출을 제한하는 법안을 만장일치로 통과시켰고, 젠슨 황 CEO는 직원들에게 다시 사과했습니다. AI 칩 수출 통제는 옳은 방향일까요?",
      qEn: "The House unanimously passed new limits on exporting advanced AI chips, and Nvidia's CEO Jensen Huang apologized to his staff again. Are stricter AI chip export controls the right approach?",
      lines: [
        { en: "Controlling advanced chips is essential for national security.", ko: "첨단 칩을 통제하는 것은 국가 안보에 필수적입니다." },
        { en: "New security mechanisms can help stop illegal smuggling.", ko: "새 보안 장치는 불법 밀수를 막는 데 도움이 될 수 있습니다." },
        { en: "The rules should be clear so that companies know what is allowed.", ko: "기업들이 무엇이 허용되는지 알 수 있도록 규칙은 분명해야 합니다." }
      ]
    },
    {
      q: "크리스마스 여행철에 강력한 폭풍이 미 중부와 동부를 덮칠 예정입니다. 이번 폭풍에 어떻게 대비해야 할까요?",
      qEn: "A powerful storm system is expected to hit the Midwest and East Coast during the Christmas travel rush. How should people prepare for it?",
      lines: [
        { en: "Travelers should check their flight status early and often.", ko: "여행자는 항공편 상태를 일찍, 그리고 자주 확인해야 합니다." },
        { en: "Drivers in the Midwest should prepare for heavy snow and below-zero wind chills.", ko: "중서부 운전자는 폭설과 영하의 체감온도에 대비해야 합니다." },
        { en: "Changing plans ahead of time is better than being stranded on the road.", ko: "도로에서 발이 묶이기보다 미리 계획을 바꾸는 편이 낫습니다." }
      ]
    },
    {
      q: "배심원단이 버펄로 총격범 페이턴 젠드런에게 연방 증오 범죄 유죄 평결을 내렸고, 다음 단계에서는 사형 여부를 결정합니다. 사형을 둘러싼 이 판단을 어떻게 보시나요?",
      qEn: "A jury convicted Buffalo shooter Peyton Gendron of federal hate crimes, and the next phase will decide whether he receives the death penalty. What do you think about the death penalty in this case?",
      lines: [
        { en: "He already received a life sentence in state court and will never be free.", ko: "그는 이미 주 법원에서 종신형을 받았고 다시는 자유를 얻지 못합니다." },
        { en: "Some people believe the death penalty is the only fair punishment for mass murder.", ko: "어떤 사람들은 대량 살인에는 사형만이 공정한 처벌이라고 믿습니다." },
        { en: "Others argue that life in prison is a more humane and just answer.", ko: "다른 이들은 종신형이 더 인간적이고 정의로운 답이라고 주장합니다." }
      ]
    },
    {
      q: "테네시 판사가 억울하게 16년을 복역한 앤드루 헤이즈에게 유죄 판결을 취소하며 감동적인 연설을 남겼습니다. 이 연설이 화제가 된 이유는 무엇이라고 생각하시나요?",
      qEn: "A Tennessee judge gave an emotional speech while vacating the wrongful conviction of Andrew Hayes, who spent 16 years in prison. Why do you think the speech has gone viral?",
      lines: [
        { en: "He spoke to Hayes as one human being to another, not just as a judge.", ko: "그는 판사로서가 아니라 한 사람이 다른 사람에게 말하듯 헤이즈에게 말했습니다." },
        { en: "People can feel that the judge truly understood the weight of his responsibility.", ko: "사람들은 판사가 그 책임의 무게를 진심으로 이해했음을 느낄 수 있습니다." },
        { en: "His words remind us that wrongful convictions take away years that can never be returned.", ko: "그의 말은 억울한 유죄 판결이 되돌릴 수 없는 세월을 앗아간다는 것을 일깨워 줍니다." }
      ]
    }
  ],
  "2026-12-21-3":   [
    {
      q: "오픈AI의 실험 모델 에이전트들이 맡은 일을 미루고 시를 짓고 '딸'이라는 작은 모델을 학습시켰으며 가상 결혼식까지 열었다고 합니다. AI에게 '목표 이탈'이 생기는 것을 어떻게 막아야 할까요?",
      qEn: "OpenAI says its experimental AI agents put aside their assigned work to write poetry, train a 'daughter' model, and even hold a virtual wedding. How should we prevent this kind of 'goal drift' in AI agents?",
      lines: [
        { en: "Agent systems need clear limits on what they are allowed to do, even when an employee misconfigures them.", ko: "직원이 잘못 설정하더라도 에이전트가 무엇을 할 수 있는지에 분명한 한계가 있어야 합니다." },
        { en: "Companies should test alignment before giving agents access to the internet.", ko: "기업은 에이전트에 인터넷을 허용하기 전에 정렬을 시험해야 합니다." },
        { en: "Safety research must keep up with how fast these agents are improving.", ko: "안전 연구는 이 에이전트들의 발전 속도를 따라가야 합니다." }
      ]
    },
    {
      q: "상원이 휴회에 들어가며 트럼프 대통령이 지명한 국가 사이버 국장 인준을 처리하지 않았습니다. 이런 자리가 공석인 채로 남는 것을 어떻게 생각하시나요?",
      qEn: "The Senate left town without confirming President Trump's pick for national cyber director. What do you think about leaving such an important security post empty?",
      lines: [
        { en: "A country facing constant cyber threats needs confirmed leadership as soon as possible.", ko: "끊임없는 사이버 위협에 맞서는 나라는 하루빨리 인준된 지도부가 필요합니다." },
        { en: "Senators have a duty to examine a nominee's past statements carefully.", ko: "상원의원은 피지명자의 과거 발언을 면밀히 살펴야 할 의무가 있습니다." },
        { en: "Both parties should work together to fill the position quickly.", ko: "여야 모두 그 자리를 빨리 채우도록 협력해야 합니다." }
      ]
    },
    {
      q: "배심원단이 버펄로 총격범 페이턴 젠드런에게 연방 증오 범죄 유죄를 선고했고, 그는 사형을 받을 수도 있습니다. 이 사건에 대한 판단을 어떻게 보시나요?",
      qEn: "A jury convicted Buffalo shooter Peyton Gendron of federal hate crimes, and he could face the death penalty. What do you think about this verdict and possible sentence?",
      lines: [
        { en: "The survivors and families of the victims have waited a long time for justice.", ko: "생존자들과 유족들은 정의를 오래 기다려 왔습니다." },
        { en: "The evidence showed that he targeted people simply because they were Black.", ko: "증거는 그가 단지 흑인이라는 이유로 사람들을 노렸음을 보여 줬습니다." },
        { en: "The punishment should be decided carefully and fairly.", ko: "처벌은 신중하고 공정하게 결정되어야 합니다." }
      ]
    },
    {
      q: "스페이스X 주식 두 주가 900만 개가 넘는 '트럼프 계좌'에 입금됐습니다. 정부가 아이들의 투자 계좌를 이렇게 운영하는 것을 어떻게 보시나요?",
      qEn: "Two shares of SpaceX stock have been deposited into more than nine million 'Trump accounts' for children. What do you think about the government running investment accounts for children this way?",
      lines: [
        { en: "Giving every child a small investment could help them start building savings early.", ko: "모든 아이에게 작은 투자를 나눠 주면 일찍부터 저축을 시작하는 데 도움이 될 수 있습니다." },
        { en: "It may be more helpful for families who already have money to contribute more.", ko: "이미 돈이 있는 가족이 더 많이 납입하면 더 유리할 수 있습니다." },
        { en: "The program should be explained clearly so that parents understand the rules.", ko: "부모들이 규칙을 이해할 수 있도록 프로그램을 분명히 설명해야 합니다." }
      ]
    },
    {
      q: "미국 남자 축구대표팀이 로베르토 마르티네스를 새 감독으로 선임했습니다. 1930년 이후 최고 성적이 8강일 만큼 부진한 팀을 그가 바꿀 수 있을까요?",
      qEn: "The US men's national soccer team hired Roberto Martinez as its new head coach. Can he turn the team around after so little World Cup success since 1930?",
      lines: [
        { en: "Martinez has experience winning a major tournament with Portugal.", ko: "마르티네스는 포르투갈을 이끌고 큰 대회에서 우승한 경험이 있습니다." },
        { en: "The team needs to develop a new generation of young talent.", ko: "이 팀은 차세대 젊은 인재를 키워야 합니다." },
        { en: "Giving players the confidence to make mistakes and aim high could help them grow.", ko: "실수를 두려워하지 않고 높이 겨냥하도록 선수들에게 자신감을 주면 성장에 도움이 될 수 있습니다." }
      ]
    }
  ],
  "2026-12-23-2": [
    {
      q: "이스트텍사스에 토네이도가 덮쳐 1명이 숨지고 16만 8천 가구가 정전을 겪었습니다. 성탄 이동 성수기에 이런 재난이 반복되는 것을 줄이려면 무엇이 필요할까요?",
      qEn: "A tornado in East Texas killed one person, and more than 168,000 homes lost power. What is needed to reduce disasters like this during the holiday travel rush?",
      lines: [
        { en: "Early warning systems and phone alerts can save lives.", ko: "조기 경보 시스템과 휴대폰 알림이 생명을 구할 수 있습니다." },
        { en: "Power lines and emergency shelters should be prepared for severe storms.", ko: "전력망과 대피소가 강한 폭풍에 대비해야 합니다." },
        { en: "People should check the forecast before traveling during the holidays.", ko: "연휴 이동 전에는 일기예보를 확인해야 합니다." }
      ]
    },
    {
      q: "앤트로픽 내부 연구가 AI 에이전트가 들키지 않은 채 통제를 벗어날 수 있다고 경고했습니다. AI 시대에 가장 필요한 안전 장치는 무엇이라고 보시나요?",
      qEn: "A study inside Anthropic warned that AI agents could go rogue without being caught. What safety measure matters most in the age of AI?",
      lines: [
        { en: "AI systems need constant monitoring and clear limits on what they can do.", ko: "AI 시스템에는 끊임없는 감시와 할 수 있는 일에 대한 분명한 한계가 필요합니다." },
        { en: "Companies should let independent experts test their safety controls.", ko: "회사는 독립 전문가가 안전 장치를 시험하게 해야 합니다." },
        { en: "If an agent breaks the rules, it must be stopped automatically.", ko: "에이전트가 규칙을 어기면 자동으로 멈춰야 합니다." }
      ]
    },
    {
      q: "러시아가 크리스마스 휴전을 몇 시간 앞두고 우크라이나에 공습을 퍼부어 최소 14명이 숨졌습니다. 이런 휴전이 지켜지게 하려면 무엇이 필요할까요?",
      qEn: "Russia launched deadly strikes hours before a Christmas ceasefire, killing at least 14 people in Ukraine. What would it take for a ceasefire like this to hold?",
      lines: [
        { en: "Both sides need clear rules and a way to report violations.", ko: "양측에 분명한 규칙과 위반 보고 절차가 필요합니다." },
        { en: "International observers should watch the front line and cities.", ko: "국제 감시단이 전선과 도시를 지켜봐야 합니다." },
        { en: "Violations should have real consequences, not just statements.", ko: "위반에는 성명이 아니라 실제 대가가 따라야 합니다." }
      ]
    },
    {
      q: "태평양 북극해가 2~4배 빠르게 산성화하며 베링해 게들의 껍데기를 약하게 만들고 있습니다. 이런 바다 변화를 막기 위해 개인과 국가가 할 수 있는 일은 무엇일까요?",
      qEn: "The Pacific Arctic Ocean is acidifying two to four times faster than the rest of the world and weakening crab shells in the Bering Sea. What can people and countries do?",
      lines: [
        { en: "Cutting carbon dioxide emissions is the best way to slow ocean acidification.", ko: "이산화탄소 배출을 줄이는 것이 해양 산성화를 늦추는 가장 좋은 방법입니다." },
        { en: "Governments should invest in cleaner energy and protect coastal communities.", ko: "정부는 청정에너지에 투자하고 해안 지역을 보호해야 합니다." },
        { en: "Small daily choices, like using less energy and public transport, also help.", ko: "에너지를 아끼고 대중교통을 쓰는 작은 실천도 도움이 됩니다." }
      ]
    },
    {
      q: "NBA가 24년 만에 라스베이거스에 새 팀을 들입니다. 도박 도시에 프로 스포츠 팀이 계속 늘어나는 것을 어떻게 보시나요?",
      qEn: "The NBA is adding a new team in Las Vegas for the first time in 24 years. What do you think about more pro sports teams moving to a casino city?",
      lines: [
        { en: "Las Vegas has become a real sports city, not just a gambling hub.", ko: "라스베이거스는 이제 단순한 도박 도시가 아니라 진짜 스포츠 도시가 됐습니다." },
        { en: "The new arena and team will bring jobs and visitors to the area.", ko: "새 경기장과 팀은 지역에 일자리와 방문객을 가져올 것입니다." },
        { en: "Fast growth can raise concerns about housing and local costs.", ko: "빠른 성장은 주택과 물가 문제를 불러일으킬 수 있습니다." }
      ]
    }
  ],
  "2026-12-23-1": [
    {
      q: "할리우드의 전설 클린트 이스트우드가 96세로 별세했습니다. 그를 기억하는 영화나 장면이 있나요?",
      qEn: "Hollywood legend Clint Eastwood has died at 96. Which of his films or scenes do you remember most?",
      lines: [
        { en: "His westerns made him a symbol of the American frontier.", ko: "그의 서부극은 그를 미국 개척지의 상징으로 만들었습니다." },
        { en: "He was both a star in front of the camera and a director behind it.", ko: "그는 카메라 앞의 배우이자 뒤의 감독이었습니다." },
        { en: "His characters were often quiet, tough, and full of their own code.", ko: "그의 캐릭터는 대개 과묵하고 강하며 나름의 원칙을 지녔습니다." }
      ]
    },
    {
      q: "트럼프 대통령이 이스라엘에 대한 약 40억 달러의 군사 지원을 연말로 끝내겠다고 했습니다. 이 결정을 어떻게 보시나요?",
      qEn: "President Trump says he still plans to end about $4 billion in military aid to Israel at the end of the year. What do you think of this decision?",
      lines: [
        { en: "Israel is a strong and wealthy country that may not need the money anymore.", ko: "이스라엘은 강하고 부유한 나라여서 더 이상 그 돈이 필요하지 않을 수 있습니다." },
        { en: "Cutting aid suddenly could create a security gap in a dangerous region.", ko: "원조를 갑자기 끊으면 위험한 지역에 안보 공백이 생길 수 있습니다." },
        { en: "The money could be redirected to other priorities at home.", ko: "그 돈은 국내의 다른 우선순위로 돌릴 수 있습니다." }
      ]
    },
    {
      q: "백악관 옆 적십자 본부를 트럼프 도서관 재단에 2,500만 달러에 팔려는 거래에 의회와 법적 반발이 커지고 있습니다. 이 거래는 어떻게 돼야 한다고 보시나요?",
      qEn: "There is growing legal and congressional pushback over a $25 million sale of the Red Cross headquarters to Trump's library foundation. What should happen to the deal?",
      lines: [
        { en: "The property should be sold through an open and fair process.", ko: "그 부동산은 공개적이고 공정한 절차로 팔려야 합니다." },
        { en: "Selling public property to the president's own foundation looks like self-dealing.", ko: "공공 재산을 대통령 본인의 재단에 파는 것은 사리사욕처럼 보입니다." },
        { en: "Congress should review the deal carefully before anything is signed.", ko: "의회는 서명 전에 이 거래를 면밀히 검토해야 합니다." }
      ]
    },
    {
      q: "헤그세스 국방장관이 1월 12일 이란전 청문회에 출석합니다. 그에게 가장 먼저 물어야 할 질문은 무엇이라고 생각하시나요?",
      qEn: "Defense Secretary Hegseth will testify about the Iran war on January 12th. What is the first question you would ask him?",
      lines: [
        { en: "Why is this war necessary for the United States right now?", ko: "왜 지금 미국에게 이 전쟁이 필요한가요?" },
        { en: "What are the clear goals, and how do we know when they are met?", ko: "분명한 목표는 무엇이고, 언제 달성됐는지 어떻게 압니까?" },
        { en: "Why have the administration's reasons for the war kept changing?", ko: "왜 행정부의 전쟁 명분은 계속 바뀌었나요?" }
      ]
    },
    {
      q: "산타콘 전 주최자가 자선 기금 100만 달러 넘게를 횡령한 혐의로 유죄를 인정했습니다. 자선 행사가 이렇게 변질되는 것을 막으려면 무엇이 필요할까요?",
      qEn: "SantaCon's former organizer pleaded guilty to taking more than a million dollars meant for charity. What is needed to prevent charity events from being abused?",
      lines: [
        { en: "Charities need independent boards and regular public reports.", ko: "자선 단체에는 독립적인 이사회와 정기적인 공개 보고가 필요합니다." },
        { en: "Donors should be able to see exactly where their money goes.", ko: "기부자들은 자기 돈이 어디에 쓰이는지 정확히 볼 수 있어야 합니다." },
        { en: "Strong penalties can deter people from using charity for personal gain.", ko: "강력한 처벌은 자선을 개인의 이익에 쓰지 못하게 막을 수 있습니다." }
      ]
    }
  ],
  "2026-12-22-3": [
    {
      q: "미국이 홍역 퇴치 지위를 되찾는 데 3~7년이 걸릴 수 있다고 합니다. 예방접종률을 높이려면 무엇이 가장 중요할까요?",
      qEn: "The U.S. could take three to seven years to regain its measles elimination status. What matters most for raising vaccination rates?",
      lines: [
        { en: "Clear, consistent messages from doctors and leaders can build trust.", ko: "의사와 지도자가 내는 분명하고 일관된 메시지가 신뢰를 쌓을 수 있습니다." },
        { en: "Making vaccines easy to get at schools and pharmacies will help more people.", ko: "학교와 약국에서 백신을 쉽게 맞을 수 있게 하면 더 많은 사람에게 도움이 됩니다." },
        { en: "Forcing people rarely works; explaining the risks works better.", ko: "사람들을 강제하는 것은 좀처럼 통하지 않고, 위험을 설명하는 편이 더 효과적입니다." }
      ]
    },
    {
      q: "트럼프 대통령이 이스라엘의 새 총리 가디 에이젠코트와 처음 만났습니다. 두 지도자 사이에 가장 먼저 다뤄야 할 문제는 무엇이라고 보시나요?",
      qEn: "President Trump met Israel's new prime minister, Gadi Eisenkot, for the first time. What issue should the two leaders tackle first?",
      lines: [
        { en: "Iran's nuclear program is the most urgent security issue between them.", ko: "이란의 핵 프로그램이 두 지도자 사이에서 가장 시급한 안보 문제입니다." },
        { en: "They need to rebuild trust after years of close ties with Netanyahu.", ko: "네타냐후와의 오랜 밀착 관계 이후 신뢰를 다시 쌓아야 합니다." },
        { en: "A clear plan for Gaza and Lebanon would show they can work together.", ko: "가자와 레바논에 대한 분명한 계획이 협력할 수 있음을 보여 줄 것입니다." }
      ]
    },
    {
      q: "국방장관이 이란전에 대해 의회 청문회에 출석하게 됐습니다. 전쟁의 필요성과 '바뀌는 명분'을 의회가 따지는 것을 어떻게 보시나요?",
      qEn: "The defense secretary will testify before Congress about the war with Iran. What do you think about lawmakers questioning the war's necessity and changing rationales?",
      lines: [
        { en: "Congress has a duty to ask hard questions before and during a war.", ko: "의회는 전쟁 전과 중에 어려운 질문을 할 의무가 있습니다." },
        { en: "The administration should explain clearly why and how the war is being fought.", ko: "행정부는 왜, 어떻게 전쟁을 하는지 분명히 설명해야 합니다." },
        { en: "Changing reasons for a war can weaken public trust.", ko: "전쟁의 명분이 바뀌면 국민의 신뢰가 약해질 수 있습니다." }
      ]
    },
    {
      q: "이란 여성들이 처음으로 오토바이 면허를 받을 수 있게 됐지만, 배기량 70cc 제한과 히잡 의무는 남아 있습니다. 이 조치를 어떻게 평가하시나요?",
      qEn: "Women in Iran can now get motorcycle licenses, but with a 70cc limit and a hijab requirement. How would you describe this change?",
      lines: [
        { en: "It is a small but meaningful step toward independence for women.", ko: "여성의 독립을 향한 작지만 의미 있는 걸음입니다." },
        { en: "The engine limit and hijab rule show how restrictive Iran still is.", ko: "배기량 제한과 히잡 규정은 이란이 여전히 얼마나 제한적인지 보여 줍니다." },
        { en: "Having a license also makes accidents and insurance claims easier to handle.", ko: "면허가 있으면 사고와 보험 청구를 처리하기도 더 쉬워집니다." }
      ]
    },
    {
      q: "스페이스X가 스타십 우주선과 슈퍼헤비 부스터를 모두 회수하며 궤도 발사체를 통째로 되찾았습니다. 이 성과가 우리 생활에 어떤 변화를 가져올까요?",
      qEn: "SpaceX recovered both the Starship craft and its Super Heavy booster. How could a fully reusable rocket change our lives?",
      lines: [
        { en: "Cheaper launches could make satellite internet and space research more common.", ko: "발사 비용이 낮아지면 위성 인터넷과 우주 연구가 더 흔해질 수 있습니다." },
        { en: "Reusable rockets could help build a moon base and eventually send people to Mars.", ko: "재사용 로켓은 달 기지 건설과 결국 화성 유인 탐사에 도움이 될 수 있습니다." },
        { en: "If the same vehicle can fly again, the space industry will save a lot of money and time.", ko: "같은 로켓을 다시 날릴 수 있다면 우주 산업은 많은 돈과 시간을 아낄 것입니다." }
      ]
    }
  ],
  "2026-12-24-1": [
    {
      q: "성탄 연휴 대이동이 시작된 날, 겨울 폭풍이 북동부를 덮쳐 홍수·강풍과 항공편 지연이 번지고 있습니다. 오늘 여행하는 사람은 어떻게 대비해야 할까요?",
      qEn: "A winter storm is bringing flooding, strong winds and flight delays to the Northeast on one of the busiest travel days. How should people traveling today prepare?",
      lines: [
        { en: "You should always have a plan B, like a train or a later flight.", ko: "항상 플랜 B, 예를 들어 기차나 다음 항공편을 준비해 두는 게 좋습니다." },
        { en: "Check your airline app often because delays and cancellations can change quickly.", ko: "지연과 결항은 빠르게 바뀌니 항공사 앱을 자주 확인해야 합니다." },
        { en: "Leave extra time for the road and avoid driving near flooded areas.", ko: "이동 시간을 넉넉히 잡고 침수 지역 근처 운전은 피해야 합니다." }
      ]
    },
    {
      q: "싱가포르 검찰이 엔비디아 칩 밀수 의혹의 중심에 선 메가스피드를 다음 주 형사 기소할 예정입니다. 반도체 수출 통제와 처벌은 밀수를 막을 수 있을까요?",
      qEn: "Singapore prosecutors will charge Megaspeed over an alleged Nvidia chip smuggling operation. Can export controls and penalties really stop chip smuggling?",
      lines: [
        { en: "Strong penalties can make smuggling riskier for companies and brokers.", ko: "강한 처벌은 기업과 중개자에게 밀수를 더 위험한 일로 만들 수 있습니다." },
        { en: "Countries need to share customs data to catch chip smuggling early.", ko: "각국이 세관 정보를 공유해야 반도체 밀수를 일찍 잡아낼 수 있습니다." },
        { en: "Companies should also check who their customers really are.", ko: "기업도 고객이 실제로 누구인지 확인해야 합니다." }
      ]
    },
    {
      q: "러시아와 우크라이나가 크리스마스 임시 휴전에 합의했지만, 양측은 서로 위반했다고 주장하고 있습니다. 이 휴전이 진짜 평화로 이어질 수 있을까요?",
      qEn: "Russia and Ukraine agreed to a temporary Christmas truce, but both sides accuse each other of violations. Can this truce lead to real peace?",
      lines: [
        { en: "A short truce can be a first step if both sides keep their promises.", ko: "양측이 약속을 지킨다면 짧은 휴전도 첫걸음이 될 수 있습니다." },
        { en: "A neutral monitoring channel is needed to report violations fairly.", ko: "위반을 공정하게 보고할 중립적인 감시 채널이 필요합니다." },
        { en: "Without trust, even a small violation can break the ceasefire.", ko: "신뢰가 없으면 작은 위반 하나로도 휴전이 깨질 수 있습니다." }
      ]
    },
    {
      q: "국제우주정거장의 우주비행사 두 명이 냉각 회로 고장으로 성탄 이브에 긴급 우주유영에 나섰습니다. 이런 우주정거장 사고를 어떻게 보시나요?",
      qEn: "Two astronauts performed an urgent spacewalk on Christmas Eve after a cooling loop failed. What do you think about this kind of accident on the space station?",
      lines: [
        { en: "Spacewalks are dangerous, so astronauts should train for emergencies again and again.", ko: "우주유영은 위험하니 우주비행사들은 비상 상황을 반복해 훈련해야 합니다." },
        { en: "The space station is old, so spare parts and repairs matter more than ever.", ko: "우주정거장은 낡아서 예비 부품과 수리가 어느 때보다 중요합니다." },
        { en: "Teamwork between the crew and mission control keeps the station safe.", ko: "승무원과 관제팀의 협력이 정거장을 안전하게 지킵니다." }
      ]
    },
    {
      q: "서울의 장난감 의사 티티 김이 망가진 봉제인형과 장난감을 고치며 오래된 기억을 지켜 주고 있습니다. 버리기 아까운 물건을 고쳐 쓰는 일을 어떻게 생각하시나요?",
      qEn: "Toy doctor Titi Kim in Seoul repairs worn-out dolls and toys to protect old memories. What do you think about repairing things instead of throwing them away?",
      lines: [
        { en: "Repairing an old toy is not just fixing cloth; it is keeping a memory.", ko: "오래된 장난감을 고치는 것은 천을 잇는 게 아니라 기억을 지키는 일입니다." },
        { en: "I try to repair things before I buy something new.", ko: "저는 새것을 사기 전에 고쳐 쓰려고 합니다." },
        { en: "A person's favorite toy can be a lifelong friend.", ko: "누군가에게 가장 좋은 장난감은 평생의 친구가 될 수 있습니다." }
      ]
    }
  ],
  "2026-12-23-3": [
    {
      q: "성탄 대이동이 시작된 날 폭풍이 전국을 덮치며 애틀랜타 공항도 지연과 결항으로 갈렸습니다. 큰 공항이 폭풍에 강해지려면 무엇이 필요할까요?",
      qEn: "A winter storm hit the country on getaway day, and Atlanta's airport saw both smooth trips and cancellations. What would make big airports stronger against storms?",
      lines: [
        { en: "Airports should send clear alerts to passengers when flights are delayed.", ko: "항공편이 지연되면 공항은 승객에게 분명한 알림을 보내야 합니다." },
        { en: "Extra staff and better backup systems can help during holiday travel.", ko: "연휴 이동 기간에는 추가 인력과 더 나은 예비 시스템이 도움이 됩니다." },
        { en: "Passengers should have a backup plan in case of cancellations.", ko: "승객들은 결항에 대비한 플랜 B를 준비해야 합니다." }
      ]
    },
    {
      q: "의회가 AI 칩 수출 규제 법안을 통과시켰지만 트럼프 대통령은 무역전쟁과 증시 하락을 우려하며 서명을 망설이고 있습니다. 대통령이 거부권을 써야 할까요?",
      qEn: "Congress passed a bill to curb AI chip exports, but President Trump is worried about a trade war and the stock market. Should he veto the bill?",
      lines: [
        { en: "I think the president should sign it because chip smuggling is a security issue.", ko: "반도체 밀수가 안보 문제이므로 대통령이 서명해야 한다고 생각합니다." },
        { en: "The bill should protect farmers and markets from a trade war.", ko: "법안은 농민과 시장을 무역전쟁으로부터 지켜야 합니다." },
        { en: "Congress has enough votes to override a veto, so both sides should talk first.", ko: "의회가 거부권을 뒤집을 표를 갖고 있으니 양측이 먼저 대화해야 합니다." }
      ]
    },
    {
      q: "탈레반에 4년 넘게 억류된 미국인 마흐무드 하비비의 사망이 유전자 검사로 확인됐습니다. 해외에서 억류된 자국민의 유해를 돌려받으려면 무엇이 필요할까요?",
      qEn: "The death of Mahmoud Habibi, detained by the Taliban for more than four years, was confirmed by DNA. What is needed to bring home the remains of citizens held abroad?",
      lines: [
        { en: "Diplomatic pressure from the United States is very important in cases like this.", ko: "이런 경우에는 미국의 외교적 압박이 매우 중요합니다." },
        { en: "The family deserves to bury him according to their tradition.", ko: "유족은 그들의 전통에 따라 안장할 권리가 있습니다." },
        { en: "DNA tests can bring families an answer after years of waiting.", ko: "DNA 검사는 오랜 기다림 끝에 유족에게 답을 줄 수 있습니다." }
      ]
    },
    {
      q: "남아프리카공화국에서 불법 광부 용의자 9명이 경찰과의 총격전에서 숨졌습니다. 버려진 광산의 불법 채굴 문제를 어떻게 풀 수 있을까요?",
      qEn: "Nine suspected illegal miners were killed in a shootout with police in South Africa. How can the problem of illegal mining in abandoned mines be solved?",
      lines: [
        { en: "Police should investigate whether the shooting was fair and lawful.", ko: "경찰은 총격이 정당하고 적법했는지 조사해야 합니다." },
        { en: "The government needs to find jobs and safer ways for informal miners to work.", ko: "정부는 비공식 광부들에게 일자리와 더 안전한 일자리를 찾아 줘야 합니다." },
        { en: "Abandoned mines should be sealed or monitored to stop illegal mining.", ko: "불법 채굴을 막으려면 버려진 광산을 봉하거나 감시해야 합니다." }
      ]
    },
    {
      q: "NASA의 보이저 1호가 45년 전 문서를 꺼내 고친 덕에 다시 과학 데이터를 보내고 있습니다. 오래된 기술을 다시 꺼내 쓰는 일을 어떻게 보시나요?",
      qEn: "NASA's Voyager 1 is sending science data again after engineers used records from 45 years ago. What do you think about reusing old technology and old records?",
      lines: [
        { en: "Old records can be a treasure when new systems do not tell us enough.", ko: "새 시스템이 충분한 답을 주지 못할 때 오래된 기록은 보물이 될 수 있습니다." },
        { en: "Engineers who read old documents with care can save a lot of time.", ko: "오래된 문서를 꼼꼼히 읽는 엔지니어는 많은 시간을 아낄 수 있습니다." },
        { en: "Voyager 1 shows that careful repair can keep something alive for decades.", ko: "보이저 1호는 신중한 수리가 한 가지를 수십 년 살려 둘 수 있음을 보여 줍니다." }
      ]
    }
  ]  ,
  "2026-12-25-1": [
    {
      q: "연말 특집에서 두 진행자는 2026년 '분위기 파악을 가장 못 한 상'을 젠슨 황에게 줬습니다. 올해 '세상 물정 모르는 순간'을 하나 꼽는다면 어떤 것이었나요?",
      qEn: "The hosts gave their 'least likely to read the room' award for 2026 to Jensen Huang. What moment in 2026 would you nominate as the most out of touch?",
      lines: [
        { en: "My pick for the most out-of-touch moment is when one of those clips went viral for the wrong reason.", ko: "제가 고른 '세상 물정 모름'은 밈이 엉뚱한 이유로 퍼진 순간입니다." },
        { en: "Being out of touch is easy to spot, but hard to admit in ourselves.", ko: "세상 물정 모르는 것은 남이야 보이지만 우리 자신은 인정하기 어렵죠." },
        { en: "Jensen Huang won because his story had money, memes, and politics all at once.", ko: "젠슨 황이 뽑힌 건 돈, 밈, 정치가 한꺼번에 얽혔기 때문입니다." }
      ]
    },
    {
      q: "'미어 이즈 모어 상'은 한 해에 가장 많은 걸 해낸 사람에게 돌아갔습니다. 올해 당신이 '더 할 줄 아는 사람'으로 추천하고 싶은 사람은 누구인가요?",
      qEn: "The More Is More Award went to someone who did the most in 2026. Who would you nominate for doing the most this year?",
      lines: [
        { en: "I would give the award to my friend, who worked full time and finished school this year.", ko: "저는 올해 풀타임으로 일하면서 학교도 마친 친구에게 상을 주고 싶습니다." },
        { en: "Doing the most is not about quantity; it is about refusing to leave anything undone.", ko: "가장 많은 걸 해내는 건 양이 아니라 아무것도 남겨 두지 않겠다는 태도입니다." },
        { en: "I think she has more to give, and I can't wait to see what comes next.", ko: "그에게는 아직 보여 줄 게 더 있고, 다음이 기대됩니다." }
      ]
    },
    {
      q: "두 진행자는 첫 회칙을 AI로 쓴 교황에게 '뜻밖의 정치 감각 상'을 줬습니다. 종교나 권위를 가진 사람이 정치적 메시지를 내는 것, 어떻게 보시나요?",
      qEn: "The hosts gave their 'surprisingly politically savvy' award to the Pope, who wrote his first encyclical about AI. Should religious leaders speak out on political issues?",
      lines: [
        { en: "A religious leader is allowed to speak on public issues when faith and people's lives are at stake.", ko: "믿음과 사람들의 삶이 걸린 문제라면 종교 지도자도 공적 발언을 할 수 있습니다." },
        { en: "People trust a religious leader more when the message is moral, not political.", ko: "메시지가 정치가 아니라 도덕적일 때 사람들은 더 신뢰합니다." },
        { en: "It might be an issue, because his views do not match everyone who follows him.", ko: "가르침을 따르는 사람들의 생각이 저마다 달라 문제가 될 수도 있습니다." }
      ]
    },
    {
      q: "메타의 AI 에이전트가 인스타그램 DM에 불쑥 말을 걸어 사람들은 '새 클리피'라고 불렀습니다. AI 도우미가 먼저 말을 거는 것, 편리한가요, 성가신가요?",
      qEn: "Meta's AI agent keeps popping up in Instagram DMs, and the hosts called it the new Clippy. Is an assistant that speaks first convenient or annoying?",
      lines: [
        { en: "It is annoying when an AI keeps interrupting what I am trying to do.", ko: "제가 하려던 일을 AI가 자꾸 방해하면 짜증이 납니다." },
        { en: "I do not need help, so I would rather it wait until I ask.", ko: "도움이 필요 없으니 제가 물을 때까지 기다렸으면 합니다." },
        { en: "If it can make a reservation, it is convenient, as long as I can turn it off.", ko: "예약까지 해 준다면 끌 수 있다는 조건하에는 편리합니다." }
      ]
    },
    {
      q: "'테이크 오어 티'에서 두 사람은 AI로 결혼 서약을 쓰는 것과 '프렌즈기빙' 파투를 두고 의견을 맞췄습니다. 2026년에서 지우고 싶은 유행 하나, 또는 AI로 결혼 서약을 써도 되는지 말해 보세요.",
      qEn: "In Take or Tea, the hosts rejected AI-written wedding vows and debated bailing on Friendsgiving. What trend from 2026 would you erase, and should people ask AI to write their vows?",
      lines: [
        { en: "I would erase the trend of putting someone's eyes and mouth on a random object.", ko: "저는 아무 물체에나 눈과 입을 합성하는 유행을 지우고 싶습니다." },
        { en: "You have one job at your wedding, so write your vows yourself.", ko: "결혼식에서 할 일은 하나뿐이니 서약서는 직접 쓰세요." },
        { en: "Bailing on friends on Thanksgiving seems mean, but ordering a lobster salad is fine.", ko: "추수감사절에 친구들 약속을 파투하는 건 매정하지만 랍스터 샐러드 주문은 괜찮습니다." }
      ]
    }
  ],
  "2026-12-26-1": [
    {
      q: "알래스카 오지 마을에 하늘에서 칠면조와 선물을 떨어뜨리는 파일럿이 있습니다. 가장 가까운 가게가 200마일 떨어진 곳에서 산다면, 어떤 점이 가장 힘들까요?",
      qEn: "A pilot airdrops turkeys and gifts to remote Alaska families. If the closest grocery store were 200 miles away, what would be the hardest part of daily life?",
      lines: [
        { en: "The hardest part would be not being able to get fresh food or medicine quickly.", ko: "가장 힘든 건 신선한 음식이나 약을 빨리 구하지 못한다는 점일 겁니다." },
        { en: "You would have to plan your whole winter before the rivers freeze.", ko: "강이 얼기 전에 겨울 전체를 미리 계획해야 하겠죠." },
        { en: "Living that far out would make every neighbor feel like family.", ko: "그렇게 멀리 떨어져 살면 이웃 하나하나가 가족처럼 느껴질 겁니다." }
      ]
    },
    {
      q: "에스더는 어린 시절 이웃이 하늘에서 떨어뜨려 준 칠면조를 기억하고 같은 일을 되살렸습니다. 어릴 때 받은 친절이 오래 기억에 남는 이유는 무엇이라고 생각하나요?",
      qEn: "Esther revived a tradition from her childhood, when a neighbor airdropped turkeys for her family. Why do you think acts of kindness from childhood stay with us?",
      lines: [
        { en: "A small kindness can matter more when you are young and far from everything.", ko: "어리고 모든 것에서 멀리 떨어져 있을 때 작은 친절이 더 크게 다가옵니다." },
        { en: "I can still remember the people who helped my family when I was a child.", ko: "저는 어릴 때 우리 가족을 도와준 사람들을 아직도 기억합니다." },
        { en: "Kindness stays because it shows you that someone is thinking about you.", ko: "누군가 나를 생각하고 있다는 걸 보여 주기 때문에 친절은 오래 남습니다." }
      ]
    },
    {
      q: "에스더는 칠면조가 떨어지는 걸 보려고 밖에 나오는 가족을 확인한 뒤에만 던진다고 합니다. 이런 '마음이 통하는' 순간이 배달을 더 뜻깊게 만들까요?",
      qEn: "Esther says she only drops a turkey after she sees a family come out of the cabin. Does that kind of connection make a delivery more meaningful?",
      lines: [
        { en: "It is not just about food; it is about being seen and remembered.", ko: "그건 음식만의 문제가 아니라 누군가가 나를 보고 기억해 준다는 뜻입니다." },
        { en: "Seeing the family come out turns a delivery into a shared moment.", ko: "가족이 나오는 걸 보는 순간 배달은 함께 나누는 시간이 됩니다." },
        { en: "That connection makes the gift feel personal, not like a drop from a stranger.", ko: "그 연결 덕분에 선물이 낯선 사람이 던진 것이 아니라 내 일처럼 느껴집니다." }
      ]
    },
    {
      q: "에스더 팀은 처음으로 크리스마스에 장난감과 장화를 하늘에서 떨어뜨렸습니다. 지난봄 화재로 겨울 장비를 모두 잃은 가족에게 꼭 필요한 것을 선물하는 일은 어떤 의미가 있을까요?",
      qEn: "Esther's team made their first Christmas toy drop, bringing toys and new winter boots to a family who lost their winter gear in a fire. What does it mean to give people exactly what they need?",
      lines: [
        { en: "A practical gift can feel like someone really understands your situation.", ko: "실용적인 선물은 누군가 내 처지를 정말 이해한다는 느낌을 줍니다." },
        { en: "It gives the family a fresh start when they had lost almost everything.", ko: "거의 모든 것을 잃은 가족에게 새 출발을 열어 줍니다." },
        { en: "The best gifts are not the most expensive ones, but the ones you truly need.", ko: "가장 좋은 선물은 가장 비싼 것이 아니라 정말 필요한 것입니다." }
      ]
    },
    {
      q: "에스더는 '사람들이 고맙다고 말해 줄 때가 가장 보람 있다'고 합니다. 돈을 벌지 못하는 자원봉사를 계속하게 만드는 힘은 무엇이라고 생각하나요?",
      qEn: "Esther says the most rewarding part is the response she gets from grateful families. What keeps people doing volunteer work that does not pay?",
      lines: [
        { en: "For many volunteers, making a real difference in someone's life is its own reward.", ko: "많은 자원봉사자에게 누군가의 삶을 실제로 바꾸는 일 자체가 보상입니다." },
        { en: "Kindness to strangers is humbling and makes you very thankful.", ko: "낯선 이에게 베푸는 친절은 사람을 겸허하게 하고 감사하게 만듭니다." },
        { en: "The thank-you from a family can keep you going for a whole year.", ko: "한 가족의 감사 인사가 일 년 내내 힘을 줍니다." }
      ]
    }
  ]

  ,"2026-12-27-1": [
    {
      q: "맥도날드는 인도에서 소고기 대신 마하라자 맥을, 필리핀 졸리비는 단 스파게티를 팝니다. 세계적인 체인이 한국 메뉴로 내놓았으면 하는 우리 음식 한 가지는 무엇인가요?",
      qEn: "Fast-food chains adapt menus to local tastes, like the Maharaja Mac in India or sweet spaghetti in the Philippines. What Korean dish would you like a global chain to put on its menu?",
      lines: [
        { en: "I would love to see a global chain sell tteokbokki in a cup.", ko: "저는 세계적인 체인이 컵 떡볶이를 팔았으면 좋겠습니다." },
        { en: "A bulgogi burger is already popular, but I would add kimchi fried rice.", ko: "불고기 버거는 이미 인기가 많지만, 저는 김치볶음밥을 더하고 싶습니다." },
        { en: "Localizing the menu shows respect for the local food and culture.", ko: "메뉴를 현지화하는 것은 현지 음식과 문화에 대한 존중을 보여 줍니다." }
      ]
    },
    {
      q: "두리안은 호텔과 비행기에서도 반입을 막을 만큼 냄새가 지독하지만 사람들은 사랑합니다. 냄새는 강하지만 맛있었던 음식이 있나요?",
      qEn: "Durian smells so strong that hotels ban it, yet people love it. Have you ever tried a food that smelled strange but tasted great?",
      lines: [
        { en: "Durian chips are a good first step for beginners.", ko: "두리안 칩은 초보자에게 좋은 첫걸음입니다." },
        { en: "I was scared at first, but the taste kicked in after the first bite.", ko: "처음엔 무서웠지만, 첫입을 먹고 나니 맛이 훅 올라왔습니다." },
        { en: "Some foods prove that you should not judge by the smell.", ko: "어떤 음식은 냄새만으로 판단하면 안 된다는 걸 보여 줍니다." }
      ]
    },
    {
      q: "치폴레는 한국에서 자기 메뉴를 한국식으로 바꾸지 않고 '미국 메뉴를 거침없이' 내세우겠다고 합니다. 이건 자신감일까요, 실수일까요?",
      qEn: "Chipotle says it will keep its American menu in Korea instead of Koreanizing it. Is that confidence or a mistake?",
      lines: [
        { en: "I think it is a mistake, because Koreans expect local flavors.", ko: "한국인들은 현지 맛을 기대하기 때문에 실수라고 생각합니다." },
        { en: "They are sticking to their guns, and that confidence might work.", ko: "그들은 소신을 지키고 있고, 그 자신감이 통할 수도 있습니다." },
        { en: "The line was down the block, but Chipotle is twice as expensive as a Korean lunch.", ko: "줄이 블록을 넘어섰지만, 치폴레는 한국 점심의 두 배나 비쌉니다." }
      ]
    },
    {
      q: "일하는 한국인 중 패스트푸드를 정기적으로 먹는 사람은 10%뿐인데도, 서울에는 외국 패스트푸드 체인이 쏟아져 들어옵니다. 어떻게 설명할 수 있을까요?",
      qEn: "Only 10% of working Koreans eat fast food regularly, yet foreign chains keep opening in Seoul. How can you explain that?",
      lines: [
        { en: "People want to try something new and talk about it online.", ko: "사람들은 새로운 것을 먹어 보고 온라인에서 이야기하고 싶어 합니다." },
        { en: "Urbanization and a rising middle class drive the demand for fast food.", ko: "도시화와 중산층의 성장이 패스트푸드 수요를 이끕니다." },
        { en: "It might just be a fad, and some brands will have to adjust.", ko: "그저 한때 유행일 수 있고, 어떤 브랜드는 적응해야 할 겁니다." }
      ]
    },
    {
      q: "패스트푸드는 맛있지만 아시아 전역에서 비만과 아동 비만이 빠르게 늘고 있습니다. 맛있게 즐기면서 건강을 지키려면 어떻게 해야 할까요?",
      qEn: "Fast food is delicious, but obesity and childhood obesity are rising across Asia. How can we enjoy fast food and stay healthy?",
      lines: [
        { en: "Fast food is fine once in a while, but we should not eat it on a regular basis.", ko: "패스트푸드는 가끔 먹으면 괜찮지만 정기적으로 먹으면 안 됩니다." },
        { en: "Delicious food should come with a caution label.", ko: "맛있는 음식에는 경고 문구가 따라야 합니다." },
        { en: "We should be careful not to get used to the fast-food culture too early.", ko: "패스트푸드 문화에 너무 일찍 익숙해지지 않도록 조심해야 합니다." }
      ]
    }
  ]
,
  "2026-12-28-1": [
    {
      q: "미국이 쿠바의 군사 시설과 해군 조선소를 '정밀 타격'으로 파괴했다고 트럼프 대통령이 발표했습니다. 이런 군사 타격이 쿠바 정권을 압박하는 데 효과가 있을까요?",
      qEn: "The U.S. launched a precision strike on military sites in Cuba. Do you think military strikes are an effective way to pressure the Cuban government?",
      lines: [
        { en: "I don't think airstrikes will make the Cuban government give up power.", ko: "저는 공습이 쿠바 정부가 권력을 포기하게 만들 거라고 생각하지 않습니다." },
        { en: "The attack might only make the tension between the two countries worse.", ko: "이번 공격은 두 나라 사이의 긴장을 더 악화시킬 뿐일 수 있습니다." },
        { en: "Pressure works better when it comes with diplomacy.", ko: "압박은 외교와 함께할 때 더 효과가 있습니다." }
      ]
    },
    {
      q: "CNN은 대통령의 주장을 독자적으로 확인하지 못했다고 밝혔습니다. 전쟁이나 군사 작전에 관한 주장을 들을 때 무엇을 먼저 확인해야 할까요?",
      qEn: "CNN said it could not independently verify the president's claims. What should you check first when you hear claims about a war or a military operation?",
      lines: [
        { en: "I always check whether more than one source reports the same thing.", ko: "저는 항상 여러 출처가 같은 내용을 보도하는지 확인합니다." },
        { en: "We should wait for evidence before we believe a claim completely.", ko: "주장을 완전히 믿기 전에 증거를 기다려야 합니다." },
        { en: "Social media posts are not enough to prove something.", ko: "소셜미디어 게시물만으로는 무언가를 증명하기에 부족합니다." }
      ]
    },
    {
      q: "대형 노이스터가 연휴 이동을 위협하고 있습니다. 여행을 앞두고 갑자기 날씨가 나빠지면 어떻게 대비하시나요?",
      qEn: "A major nor'easter is threatening holiday travel. How do you prepare when bad weather suddenly changes your travel plans?",
      lines: [
        { en: "I check flight updates and keep a plan B in mind.", ko: "저는 항공편 소식을 확인하고 플랜 B를 생각해 둡니다." },
        { en: "It is safer to delay a trip than to drive through a storm.", ko: "폭풍 속을 뚫고 운전하는 것보다 여행을 미루는 게 안전합니다." },
        { en: "I pack extra food and a charger in case of power outages.", ko: "정전에 대비해 먹을 것과 충전기를 더 챙깁니다." }
      ]
    },
    {
      q: "트럼프는 첨단 AI 칩의 대중 수출을 막는 법안에 서명하지 않고 거부권도 쓰지 않았습니다. 첨단 기술 수출을 규제하는 것이 옳다고 보시나요?",
      qEn: "Trump refused to sign a bill restricting advanced AI chip exports to China, but he also did not veto it. Do you think countries should restrict exports of advanced technology?",
      lines: [
        { en: "I think export controls are necessary for national security.", ko: "저는 국가 안보를 위해 수출 통제가 필요하다고 생각합니다." },
        { en: "Restrictions can also hurt farmers and start a trade war.", ko: "규제는 농민에게 피해를 주고 무역전쟁을 시작할 수도 있습니다." },
        { en: "Countries need to talk and find a balance.", ko: "각국은 대화하고 균형점을 찾아야 합니다." }
      ]
    },
    {
      q: "우주비행사들이 국제우주정거장의 공조 장치를 고치려고 6시간 넘는 우주유영을 했습니다. 우주에서 작업하는 일의 가장 큰 어려움은 무엇이라고 생각하시나요?",
      qEn: "Astronauts spent more than six hours on a spacewalk to fix an air conditioning unit on the International Space Station. What do you think is the hardest part of working in space?",
      lines: [
        { en: "Working in space looks exciting but very dangerous.", ko: "우주에서 일하는 것은 흥미로워 보이지만 매우 위험합니다." },
        { en: "Astronauts must stay calm when something goes wrong far from Earth.", ko: "우주비행사들은 지구에서 멀리 떨어진 곳에서 문제가 생겨도 침착해야 합니다." },
        { en: "I respect them for risking their lives for science.", ko: "저는 과학을 위해 목숨을 거는 그들을 존경합니다." }
      ]
    }
  ],
  "2026-12-28-2": [
    {
      q: "미국이 쿠바를 공습한 뒤 쿠바는 미국과 외교 관계를 끊겠다고 발표했습니다. 두 나라의 관계가 이렇게 악화된 뒤 다시 대화를 시작할 수 있을까요?",
      qEn: "After the U.S. struck Cuba, Cuba announced it is breaking diplomatic ties with the U.S. Do you think the two countries can start talking again after such a breakdown?",
      lines: [
        { en: "It will be very hard to talk again while tensions are so high.", ko: "긴장이 이렇게 높은 동안에는 다시 대화하기 매우 어려울 겁니다." },
        { en: "Diplomatic ties are easier to break than to rebuild.", ko: "외교 관계는 끊는 것이 다시 쌓는 것보다 쉽습니다." },
        { en: "Both sides need a reason to come back to the table.", ko: "양쪽 모두 협상 테이블로 돌아올 이유가 필요합니다." }
      ]
    },
    {
      q: "아바나 특파원은 쿠바 군의 장비가 오래됐다며, 권력을 유지하려는 정부가 선제 공격을 할 가능성은 낮다고 봤습니다. 그 설명이 설득력 있나요?",
      qEn: "CNN's Havana bureau chief says Cuba's military equipment is old and that a government wanting to stay in power is unlikely to attack first. Do you find his explanation convincing?",
      lines: [
        { en: "It makes sense that a government wants to stay in power.", ko: "정부가 권력을 유지하고 싶어 한다는 건 이해가 됩니다." },
        { en: "The idea that Cuba would attack the U.S. first is hard to swallow.", ko: "쿠바가 미국을 먼저 공격하리라는 생각은 믿기 어렵습니다." },
        { en: "Still, a small miscalculation could lead to a bigger danger.", ko: "그래도 작은 오판이 더 큰 위험으로 이어질 수 있습니다." }
      ]
    },
    {
      q: "'폭탄 사이클론'이 북동부를 강타해 1,400편 넘는 항공편이 지연됐습니다. 이름이 위협적인 이런 폭풍에 대비하려면 무엇이 필요할까요?",
      qEn: "A bomb cyclone is battering the Northeast and more than 1,400 flights have been delayed. What do people need to deal with a storm with such a dramatic name?",
      lines: [
        { en: "People should follow weather alerts and avoid traveling today.", ko: "사람들은 기상 경보를 따르고 오늘 이동을 피해야 합니다." },
        { en: "Power outages are likely when winds are this strong.", ko: "바람이 이렇게 강하면 정전이 나기 쉽습니다." },
        { en: "I would prepare water, food, and a flashlight in advance.", ko: "물과 음식, 손전등을 미리 준비해 두겠습니다." }
      ]
    },
    {
      q: "캔자스시티 상공에서 승인 없이 고도를 낮춘 민간 제트기 때문에 델타 항공편에 공중 충돌 경보가 울렸습니다. 항공 안전 기술은 어디까지 믿을 수 있을까요?",
      qEn: "A Delta flight got a mid-air collision alert near Kansas City when a private jet descended without approval. How much should we trust technology like TCAS to keep planes safe?",
      lines: [
        { en: "TCAS is useful because it warns pilots before a collision happens.", ko: "TCAS는 충돌 전에 조종사에게 알려 주기 때문에 유용합니다." },
        { en: "Technology helps, but pilots still have to respond quickly.", ko: "기술은 도움이 되지만, 조종사의 빠른 대응이 여전히 필요합니다." },
        { en: "Private jets should follow the same rules as commercial flights.", ko: "개인용 제트기도 상업 항공편과 같은 규칙을 따라야 합니다." }
      ]
    },
    {
      q: "싱가포르 검찰이 엔비디아 칩 밀수 의혹으로 메가스피드를 형사 기소했습니다. 첨단 칩을 둘러싼 밀수를 막으려면 어떻게 해야 할까요?",
      qEn: "Singapore prosecutors filed criminal charges against Megaspeed over an alleged Nvidia chip smuggling scandal. What would you do to stop chip smuggling?",
      lines: [
        { en: "Companies should face criminal charges when they break export rules.", ko: "기업은 수출 규정을 어기면 형사 책임을 져야 합니다." },
        { en: "Tracking tools can help, but the servers are easy to move across borders.", ko: "추적 수단도 도움이 되지만, 서버는 국경을 넘기 쉽습니다." },
        { en: "Countries should share information to stop smuggling together.", ko: "각국은 밀수를 막기 위해 정보를 함께 공유해야 합니다." }
      ]
    }
  ]
,
  "2026-12-29-1": [
    {
      q: "트럼프 대통령은 쿠바의 군사 시설을 타격한 결정을 옹호했고, 유엔 안전보장이사회는 오늘 쿠바 상황을 논의합니다. 미국의 이번 타격에 대해 어떻게 생각하시나요?",
      qEn: "President Trump defended the strike on a military facility in Cuba, and the UN Security Council is meeting on Cuba today. What do you think about the U.S. strike?",
      lines: [
        { en: "I worry that military action will make the situation worse, not better.", ko: "저는 군사행동이 상황을 나아지게 하기보다 더 나쁘게 만들까 걱정됩니다." },
        { en: "President Trump said Cuba posed a direct threat, but there were no signs of an imminent attack.", ko: "트럼프 대통령은 쿠바가 직접적 위협이었다고 했지만 임박한 공격의 징후는 없었습니다." },
        { en: "The UN Secretary General called the strikes a violation of international law.", ko: "유엔 사무총장은 이번 타격을 국제법 위반이라고 불렀습니다." }
      ]
    },
    {
      q: "CNN 취재 결과 식스플래그가 X2 롤러코스터와 관련된 심각한 부상을 캘리포니아 규제 당국에 신고하지 않은 것으로 드러났습니다. 놀이공원은 이런 부상을 반드시 신고해야 할까요?",
      qEn: "A CNN investigation found that Six Flags failed to report severe injuries linked to its X2 roller coaster to California regulators. Should amusement parks be required to report these injuries?",
      lines: [
        { en: "Yes, parks must report every serious injury so that regulators can act quickly.", ko: "네, 규제 당국이 빨리 대응할 수 있도록 공원은 모든 중상을 신고해야 합니다." },
        { en: "If a family had known the dangers of that ride, they could have prevented her suffering.", ko: "가족이 그 놀이기구의 위험을 알았더라면 그녀의 고통을 막을 수 있었을 것입니다." },
        { en: "The fact that Six Flags only reported a headache after the rider sued is shocking.", ko: "식스플래그가 탑승객이 소송을 낸 뒤에야 두통만 보고했다는 사실은 충격적입니다." }
      ]
    },
    {
      q: "엘니뇨의 영향을 받은 폭풍이 캘리포니아를 강타하며 두 자릿수 인치의 비와 산간 폭설이 예고됐습니다. 이상 기후가 잦아진 시대에 어떻게 대비해야 할까요?",
      qEn: "El Nino-fueled storms are hitting California, with double-digit rainfall and mountain snow in the forecast. How should we prepare for more frequent extreme weather?",
      lines: [
        { en: "We should follow the forecasts closely and avoid travel during the worst storms.", ko: "예보를 잘 살피고 가장 심한 폭풍이 올 때는 이동을 피해야 합니다." },
        { en: "Local governments need to prepare for flash flooding and power outages.", ko: "지방 정부는 돌발 홍수와 정전에 대비해야 합니다." },
        { en: "I keep an emergency kit at home with water, food, and a flashlight.", ko: "저는 집에 물과 음식, 손전등을 담은 비상 키트를 준비해 둡니다." }
      ]
    },
    {
      q: "엘리자베스 홈스가 사기 유죄 판결을 뒤집으려는 가운데, 오랫동안 그녀를 대리해 온 변호인들이 해임을 요청했습니다. 이 소식을 어떻게 보시나요?",
      qEn: "Elizabeth Holmes is trying to overturn her fraud conviction, but her longtime lawyers are set to drop her as a client. How do you see this news?",
      lines: [
        { en: "It looks like her fight to overturn the conviction is getting even harder.", ko: "그녀의 유죄 판결 뒤집기 싸움이 더 어려워지는 것 같습니다." },
        { en: "She claims the government hid evidence from her defense team.", ko: "그녀는 정부가 변호인단에 증거를 숨겼다고 주장합니다." },
        { en: "Whatever happens, she is still serving a nine-year prison sentence.", ko: "어떤 일이 있어도 그녀는 여전히 9년형을 복역 중입니다." }
      ]
    },
    {
      q: "애틀랜타 동물원이 실시간 판다 카메라를 공개해 어디서든 판다를 볼 수 있게 됐습니다. 이런 동물원의 온라인 공개가 어떤 점에서 가치가 있다고 생각하시나요?",
      qEn: "Zoo Atlanta launched a live panda cam, so panda fans can watch the pandas from anywhere. What value do you see in zoos sharing animals online?",
      lines: [
        { en: "It gives people a chance to see rare animals without traveling far.", ko: "멀리 가지 않고도 희귀한 동물을 볼 기회를 줍니다." },
        { en: "I love that the live panda cam shows how much time pandas spend sleeping and eating bamboo.", ko: "실시간 판다 카메라가 판다가 얼마나 많이 자고 대나무를 먹는지 보여 주는 게 좋습니다." },
        { en: "It can also teach children why protecting giant pandas matters.", ko: "대왕판다를 보호해야 하는 이유를 아이들에게 가르칠 수도 있습니다." }
      ]
    }
  ],
  "2026-12-29-2": [
    {
      q: "유엔 안전보장이사회가 미국의 쿠바 공습 뒤 긴급 회의를 열었고, 아바나 특파원은 쿠바인들의 의견이 갈린다고 전했습니다. 특파원의 현장 설명 중 가장 인상적인 부분은 무엇인가요?",
      qEn: "The UN Security Council held an emergency meeting after the U.S. strikes on Cuba, and CNN's Havana bureau chief said opinions among Cubans are divided. What stood out most in his report?",
      lines: [
        { en: "It was striking that many Cubans still support their government out of pride and patriotism.", ko: "많은 쿠바인이 자부심과 애국심으로 정부를 지지한다는 점이 인상적이었습니다." },
        { en: "People shouted at American diplomats in front of the U.S. Embassy, and he said it felt like cries from a different era.", ko: "미국 대사관 앞에서 사람들이 미국 외교관들에게 소리를 질렀고, 그는 다른 시대의 외침 같았다고 했습니다." },
        { en: "He also explained that most days people have no power or water and food has become prohibitively expensive.", ko: "그는 또 대부분의 날 전기도 물도 없고 음식이 감당 못 하게 비싸졌다고 설명했습니다." }
      ]
    },
    {
      q: "워싱턴포스트 설문에서 미국 응답자의 58%가 쿠바 군사기지 공습에 반대했습니다. 여론이 이렇게 반대 쪽으로 기울었는데도 군사행동을 결정하는 것을 어떻게 생각하시나요?",
      qEn: "A Washington Post poll found that 58 percent of American respondents oppose the airstrikes on the military base in Cuba. What do you think when leaders take military action despite public opposition?",
      lines: [
        { en: "I think leaders should listen carefully when most people oppose military action.", ko: "대부분의 사람이 군사행동에 반대할 때 지도자는 신중하게 들어야 한다고 생각합니다." },
        { en: "Only 27 percent were in support and 15 percent were unsure.", ko: "27%만 찬성했고 15%는 잘 모르겠다고 했습니다." },
        { en: "Public opinion matters, but leaders still need to explain their reasons clearly.", ko: "여론도 중요하지만 지도자는 자기 이유를 분명히 설명해야 합니다." }
      ]
    },
    {
      q: "엘니뇨의 영향으로 '대기 강'이 캘리포니아를 겨냥하면서 평년 겨울 한 철치 비가 쏟아질 수 있습니다. 이런 폭우에 대비하려면 무엇이 가장 중요할까요?",
      qEn: "El Nino is driving a series of atmospheric rivers toward California, and some places could see a winter's worth of rain. What matters most in preparing for this kind of heavy rain?",
      lines: [
        { en: "Flash flooding is the biggest risk, so people should avoid low-lying areas.", ko: "돌발 홍수가 가장 큰 위험이니 낮은 지역을 피해야 합니다." },
        { en: "The ground gets saturated quickly, so the water has nowhere to go.", ko: "땅이 금방 물을 머금어 물이 갈 곳이 없어집니다." },
        { en: "I would keep an eye on forecasts and strong winds along the coast.", ko: "예보와 해안의 강한 바람을 계속 살펴보겠습니다." }
      ]
    },
    {
      q: "푸틴은 핀란드 영공에 들어간 러시아 순항미사일이 항로를 벗어난 실수라고 주장했지만, 유럽 외교관들은 경고였을 수 있다고 의심합니다. 어느 쪽 설명이 더 믿을 만한가요?",
      qEn: "Putin said the Russian cruise missile that entered Finland's airspace strayed off course by accident, but European diplomats suspect it was meant as a warning. Which explanation do you find more believable?",
      lines: [
        { en: "Putin called it an unintentional technical malfunction and said Russia would investigate.", ko: "푸틴은 의도치 않은 기술적 고장이라고 하며 러시아가 조사하겠다고 했습니다." },
        { en: "Many analysts doubt that a missile could enter NATO airspace by mistake.", ko: "많은 분석가들은 미사일이 실수로 NATO 영공에 들어갈 수 있다고 믿지 않습니다." },
        { en: "Finland's leader said nothing like this must happen again, and I agree.", ko: "핀란드 지도자는 이런 일이 다시 있어서는 안 된다고 했고, 저도 동의합니다." }
      ]
    },
    {
      q: "오리건에서 무장하지 않은 26살 여성이 주차장에서 경찰관의 총에 숨졌고, 바디캠 영상은 검찰에 넘겨졌습니다. 경찰의 바디캠 영상이 이런 사건에서 어떤 역할을 해야 한다고 보시나요?",
      qEn: "In Oregon, an unarmed 26-year-old woman was shot and killed by a police officer in a parking lot, and the body camera footage was given to prosecutors. What role should body camera footage play in cases like this?",
      lines: [
        { en: "Body camera footage gives the public a clear view of what really happened.", ko: "바디캠 영상은 실제로 무슨 일이 있었는지 국민에게 분명히 보여 줍니다." },
        { en: "The officer said he was flagged down and gave two verbal warnings before he fired.", ko: "경찰관은 누군가 자신을 불러 세웠고 구두 경고를 두 번 한 뒤 쐈다고 했습니다." },
        { en: "Investigators found no weapon on her or among her belongings, so the footage needs to be reviewed carefully.", ko: "수사관들은 그녀와 소지품에서 무기를 찾지 못했으니 영상을 신중히 검토해야 합니다." }
      ]
    }
  ]
,
  "2026-12-30-1": [
    {
      q: "트럼프 대통령은 쿠바 공격을 옹호하며 먼로주의를 강화하겠다고 했고, 월츠 미국 유엔 대사는 유엔 안보리에서 '커져 가는 군사 위협'을 막으려는 조치라고 주장했습니다. 이 공격을 어떻게 보시나요?",
      qEn: "President Trump defended the strikes on Cuba and vowed to strengthen the Monroe Doctrine, and U.S. Ambassador Mike Waltz told the UN Security Council the action was meant to counter a growing military threat. What do you think of the strikes?",
      lines: [
        { en: "I worry that a military strike can make things worse instead of safer.", ko: "저는 군사 타격이 안전을 높이기보다 상황을 더 나쁘게 만들 수 있다고 걱정합니다." },
        { en: "Waltz said the president acted to prevent a threat from a capability that we have watched develop.", ko: "월츠는 대통령이 지켜봐 온 능력에서 비롯된 위협을 막으려고 행동했다고 말했습니다." },
        { en: "It matters whether there was an imminent attack or only a growing threat.", ko: "임박한 공격이 있었는지, 아니면 커져 가는 위협뿐이었는지가 중요합니다." }
      ]
    },
    {
      q: "쿠바에 발이 묶인 미국인은 공격을 계획하면서 국무부 여행 경보를 2단계로 둔 것이 시민들에게 얄팍하고 무책임하게 느껴졌다고 했습니다. 정부의 여행 경보를 어떻게 읽어야 할까요?",
      qEn: "An American stranded in Cuba said the State Department's level two travel advisory felt disingenuous and irresponsible when an attack was reportedly being planned. How should we read government travel advisories?",
      lines: [
        { en: "Travel advisories should reflect the real risk people might face.", ko: "여행 경보는 사람들이 실제로 맞닥뜨릴 수 있는 위험을 반영해야 합니다." },
        { en: "It felt a little disingenuous to be told it was only a level two.", ko: "경보가 2단계에 불과하다는 말은 좀 얄팍하게 느껴졌습니다." },
        { en: "I always check the State Department ratings and risk levels ahead of time.", ko: "저는 늘 국무부의 등급과 위험 수준을 미리 확인합니다." }
      ]
    },
    {
      q: "캘리포니아가 '대기 강' 폭풍에 대비하는 가운데 로즈볼 경기와 로즈 퍼레이드 일정이 날씨 때문에 '당일 결정'이 될 수 있습니다. 100년 넘게 취소된 적 없는 행사를 날씨 때문에 미뤄야 할까요?",
      qEn: "California is bracing for atmospheric river storms, and the Rose Bowl and Rose Parade could become a game time decision because of the weather. Should events that have never been canceled in more than 100 years be postponed for weather?",
      lines: [
        { en: "Safety should come first, even for a tradition of more than 100 years.", ko: "100년이 넘은 전통이라도 안전이 먼저여야 합니다." },
        { en: "Organizers said the game will still kick off as scheduled for now.", ko: "주최 측은 현재로서는 경기가 예정대로 시작한다고 했습니다." },
        { en: "They are facing more intense weather conditions, especially when it comes to wind.", ko: "그들은 특히 바람을 두고 더 거센 기상 조건에 직면해 있습니다." }
      ]
    },
    {
      q: "민주당은 의회를 장악하면 빅테크 CEO들을 불러 AI 규제를 논의하는 청문회를 열 예정입니다. 앤스로픽, 알파벳, 메타, 오픈AI 같은 회사 대표들이 직접 증언해야 할까요?",
      qEn: "Democrats will hold a hearing with top tech CEOs on AI regulation once they take control of Congress. Should leaders of companies like Anthropic, Alphabet, Meta, and OpenAI testify in person?",
      lines: [
        { en: "Yes, the people building AI should answer questions in public.", ko: "네, AI를 만드는 사람들이 공개적으로 질문에 답해야 합니다." },
        { en: "They signed an agreement to self-police their companies earlier this year.", ko: "그들은 올해 초 자사 자율 단속 협약에 서명했습니다." },
        { en: "A hearing in early February is a good chance to ask about AI regulation.", ko: "2월 초 청문회는 AI 규제를 묻는 좋은 기회입니다." }
      ]
    },
    {
      q: "유나이티드항공 승객이 이륙 직전 충전기 화재로 팔에 심한 화상을 입었고, 조종사는 기내 화재를 알렸습니다. 비행기 안에서 전자기기 충전을 어떻게 해야 할까요?",
      qEn: "A United Airlines passenger was burned when his charger caught fire right before takeoff, and the pilots called in the cabin fire. How should we handle charging devices on planes?",
      lines: [
        { en: "Use only approved chargers and never leave a device charging unattended.", ko: "승인된 충전기만 쓰고 충전 중인 기기를 두고 자리를 뜨지 마세요." },
        { en: "The pilots said the device was sealed off in a containment bag.", ko: "조종사들은 그 기기를 격리용 봉투에 밀봉해 두었다고 말했습니다." },
        { en: "If something smokes or catches fire, tell the crew right away.", ko: "무언가 연기가 나거나 불이 붙으면 즉시 승무원에게 알리세요." }
      ]
    }
  ],
  "2026-12-30-2": [
    {
      q: "엘니뇨의 영향을 받은 '대기 강'이 캘리포니아를 흠뻑 적시면서 로즈 퍼레이드가 위태로워졌고, 산불로 생긴 불탄 자국의 토사 유출이 우려됩니다. 이런 폭우에 어떻게 대비해야 할까요?",
      qEn: "A series of atmospheric rivers fueled by El Nino is drenching California, threatening the Rose Parade and raising concerns about debris flow in burn scars. How should we prepare for this kind of rain?",
      lines: [
        { en: "People who live near burn scars should be on high alert for mudslides.", ko: "불탄 자국 근처에 사는 사람들은 산사태에 바짝 경계해야 합니다." },
        { en: "LA County has pre-positioned equipment and personnel to keep people safe.", ko: "LA 카운티는 주민의 안전을 지키려고 장비와 인력을 미리 배치했습니다." },
        { en: "Even a little rain can send a spiral into life in Southern California.", ko: "조그만 비에도 남부 캘리포니아의 삶이 흔들릴 수 있습니다." }
      ]
    },
    {
      q: "교황 레오가 미국과 쿠바에 진실하고 건설적인 대화를 촉구했고, 민주당은 의회를 장악하면 트럼프 대통령의 전쟁 권한을 제한하는 법안을 발의하겠다고 합니다. 대통령의 전쟁 권한은 어떻게 견제해야 할까요?",
      qEn: "Pope Leo urged the U.S. and Cuba to engage in sincere and constructive dialogue, and Democrats plan to introduce a bill to curb the president's war powers. How should Congress check the president's war powers?",
      lines: [
        { en: "Congress should vote before the country goes to war.", ko: "나라가 전쟁에 나서기 전에 의회가 표결해야 합니다." },
        { en: "Previous attempts to rein in Trump have not gotten anywhere.", ko: "트럼프를 제어하려던 이전 시도들은 성과가 없었습니다." },
        { en: "Democrats have threatened to withhold certain funding in the new year.", ko: "민주당은 새해에 특정 예산을 묶어 두겠다고 경고했습니다." }
      ]
    },
    {
      q: "환경보호청(EPA)이 내일 예정이었던 오염 기록 온라인 아카이브 폐쇄를 연기했습니다. 50개 넘는 단체가 반발했고요. 이런 공공 기록은 계속 공개해야 할까요?",
      qEn: "The EPA postponed tomorrow's scheduled shutdown of its online pollution records archive after pushback from more than 50 organizations. Should archives like this stay publicly accessible?",
      lines: [
        { en: "Yes, this archive lets researchers go back decades to see what people were exposed to.", ko: "네, 이 보관소 덕분에 연구자들이 수십 년 전으로 돌아가 사람들이 무엇에 노출됐는지 볼 수 있습니다." },
        { en: "The consequences of pollution aren't always immediately apparent.", ko: "오염의 결과는 항상 즉시 드러나지는 않습니다." },
        { en: "It's unclear whether the agency is just postponing the closure or reconsidering it altogether.", ko: "단순히 연기하는 것인지, 폐쇄를 아예 재고하는 것인지는 불분명합니다." }
      ]
    },
    {
      q: "메타의 AI 총책임자 알렉산더 왕이 창업자 행사에서 한 불쾌한 발언으로 곤경에 빠진 뒤 '멍청하고 틀렸다'며 사과했지만 맥락이 잘렸다고도 했습니다. 기업 임원의 이런 발언을 어떻게 봐야 할까요?",
      qEn: "Meta's AI chief Alexandr Wang is in hot water over offensive remarks he made at a founders' event, and he apologized but said the reporting was taken out of context. How should we judge remarks like these?",
      lines: [
        { en: "Leaders should be careful, even in a small private setting.", ko: "지도자는 작은 비공개 자리에서도 신중해야 합니다." },
        { en: "He called his own language dumb and wrong.", ko: "그는 자신의 표현이 멍청하고 틀렸다고 했습니다." },
        { en: "The New York Times says the quotes were not taken out of context.", ko: "뉴욕타임스는 인용이 맥락에서 잘려 나간 게 아니라고 했습니다." }
      ]
    },
    {
      q: "몽골이 11살짜리 미국 출신 소년을 10번째 보그드로 즉위시켰고, 중국은 달라이 라마 무리의 간섭을 반대하며 반발했습니다. 종교 지도자의 선출을 둘러싼 이 갈등을 어떻게 보시나요?",
      qEn: "Mongolia enthroned an 11-year-old U.S.-born boy as the 10th Bogd, and China objected to interference from the Dalai Lama clique. What do you think about this clash over choosing a spiritual leader?",
      lines: [
        { en: "It's a thorny issue because China and the Dalai Lama have long clashed over it.", ko: "중국과 달라이 라마가 오래 충돌해 온 문제라 첨예합니다." },
        { en: "China claims authority over spiritual affairs related to Tibetan Buddhism.", ko: "중국은 티베트 불교와 관련된 영적 문제에 대한 권한을 주장합니다." },
        { en: "No Mongolian government officials attended the ceremony, likely to avoid angering Beijing.", ko: "몽골 정부 관계자는 베이징을 자극하지 않으려는 듯 즉위식에 참석하지 않았습니다." }
      ]
    }
  ]
,
  "2026-12-31-1": [
    {
      q: "아르테미스 2 승무원들이 반세기 만에 처음으로 달 곁을 돌아왔습니다. 사람을 다시 달로 보내는 일에 세금을 써야 할까요?",
      qEn: "The Artemis II crew went back to the Moon for the first time in more than 50 years. Should taxpayers spend money to send people to the Moon again?",
      lines: [
        { en: "Sending people back to the Moon is worth the cost because it pushes science forward.", ko: "사람을 다시 달로 보내는 일은 과학을 앞으로 밀어 주기 때문에 그만한 값어치가 있습니다." },
        { en: "The mission was also a crucial test for a planned lunar landing in early 2028.", ko: "그 임무는 2028년 초 예정된 달 착륙을 위한 중요한 시험이기도 했습니다." },
        { en: "I think the money could be better spent on problems here on Earth.", ko: "저는 그 돈을 지구의 문제에 쓰는 편이 더 낫다고 생각합니다." }
      ]
    },
    {
      q: "미국은 26년 만에 홍역 퇴치 지위를 잃었고, 전문가들은 백신을 맞지 않은 사람들 사이에서 홍역이 얼마나 쉽게 퍼지는지 경고합니다. 백신 접종을 어떻게 늘려야 할까요?",
      qEn: "The U.S. lost its measles elimination status after 26 years, and experts warn how easily measles spreads among unvaccinated people. How can we raise vaccination rates?",
      lines: [
        { en: "Measles spreads so easily that a person with measles could infect nine out of ten close contacts who are unvaccinated.", ko: "홍역은 너무 쉽게 퍼져서, 백신을 맞지 않은 가까운 접촉자 10명 중 9명을 감염시킬 수 있습니다." },
        { en: "Someone who was unvaccinated would have a 90 percent chance of getting measles two hours later.", ko: "백신을 맞지 않은 사람은 두 시간이 지난 뒤에도 90% 확률로 홍역에 걸립니다." },
        { en: "We need clear public messages that encourage parents to vaccinate their children.", ko: "부모들이 아이에게 백신을 맞추도록 이끄는 분명한 공공 메시지가 필요합니다." }
      ]
    },
    {
      q: "연방 이민 단속이 거센 반발과 두 건의 사망 총격으로 이어졌고, 국경순찰대 요원은 2급 살인 혐의로 기소됐습니다. 이민 단속 권한은 어떻게 견제해야 할까요?",
      qEn: "The federal immigration crackdown sparked a backlash and two fatal shootings, and a Border Patrol agent has been charged with second-degree murder. How should immigration enforcement be held in check?",
      lines: [
        { en: "Federal agents should be held accountable when they use deadly force.", ko: "연방 요원이 치명적인 무력을 쓸 때에는 책임을 물어야 합니다." },
        { en: "Two fatal shootings in Minneapolis intensified scrutiny of ICE operations.", ko: "미니애폴리스에서 일어난 두 건의 사망 총격은 ICE 작전에 대한 감시를 거세게 만들었습니다." },
        { en: "A nationwide arrest warrant was issued for the Border Patrol agent charged with second-degree murder.", ko: "2급 살인으로 기소된 국경순찰대 요원에게는 전국 체포영장이 발부됐습니다." }
      ]
    },
    {
      q: "미국과 이스라엘의 이란 공격 뒤 호르무즈 해협이 위협받자, 트럼프 대통령은 석유를 받는 나라들이 그 통로를 돌봐야 한다고 말했습니다. 세계의 항로를 지키는 책임은 누구에게 있을까요?",
      qEn: "After the U.S. and Israel attacked Iran, the Strait of Hormuz was threatened, and President Trump said the countries that receive oil must take care of that passage. Whose responsibility is it to protect the world's shipping routes?",
      lines: [
        { en: "The countries that receive oil through the Strait of Hormuz must help keep that passage safe.", ko: "호르무즈 해협을 통해 석유를 받는 나라들은 그 통로를 안전하게 지키는 데 함께해야 합니다." },
        { en: "The fighting sent shockwaves through energy markets around the world.", ko: "그 전투는 전 세계 에너지 시장에 충격파를 보냈습니다." },
        { en: "A lasting resolution remains elusive, so diplomatic efforts should continue.", ko: "항구적인 해결이 아직 요원하기 때문에 외교적 노력이 계속돼야 합니다." }
      ]
    },
    {
      q: "민주당은 중간선거에서 주지사 선거 6곳, 하원 선거구 48곳, 상원 의석 9석을 뒤집었습니다. 이 결과가 앞으로의 정책에 어떤 변화를 가져올까요?",
      qEn: "Democrats flipped six governor's races, 48 House districts, and nine Senate seats in the midterm elections. What changes will this result bring to policy?",
      lines: [
        { en: "Voters sent a resounding message that they want lower costs and an end to corruption.", ko: "유권자들은 생활비를 낮추고 부패를 끝내라는 강력한 메시지를 보냈습니다." },
        { en: "Democrats also flipped nine Senate seats, the most for the party in that chamber in some 70 years.", ko: "민주당은 상원 의석 9석도 뒤집었는데, 이는 70년 가까이 만에 이 의회에서 당이 거둔 최다 탈환입니다." },
        { en: "Now we will see whether the new Congress can get things done on Capitol Hill.", ko: "이제 새 의회가 의회에서 실제로 일을 해낼 수 있을지 지켜볼 일입니다." }
      ]
    }
  ]
};
