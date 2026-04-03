(function () {
  'use strict';

  // ============================================================
  // DATA
  // ============================================================

  var GIANTS = [
    {
      id: 'socrates', name: '소크라테스',
      lensName: '산파술 렌즈 — 질문, 스스로 깨우치는 렌즈',
      tier: 'core', x: 30, y: 55,
      hoverText: '논리 없이 감정으로만 주장하는 학생',
      studentType: '논리적 근거 없이 감정과 단편적인 정보로만 무작정 주장하는 학생',
      beforeQuote: '"그냥 제 기분이 그래요."',
      beforeDesc: '논리적 근거 없이 감정과 단편적인 정보로만 무작정 주장하는 상태',
      afterQuote: '"제 주장의 전제와 근거는 이렇습니다."',
      afterDesc: '논리적 허점을 스스로 발견하고 보완하는 사고에 도달합니다.',
      chatDemo: [
        { role: 'student', text: '소크라테스 선생님, 조선시대 신분제도에 대해서 어떻게 생각하나요?' },
        { role: 'ai', speaker: 'Socrates', text: '아주 흥미로운 접근이군. 하지만 내가 답을 주기 전에, 자네에게 먼저 묻겠네. 자네 생각에는 모든 인간이 처음부터 평등하게 태어났다고 보나?' },
        { role: 'student', text: '제 생각에는... 인간은 평등하게 태어났지만 사회적 역할 때문에...' },
        { role: 'ai', speaker: 'Socrates', text: '좋아, 그렇다면 "사회적 역할"이라는 개념 자체가 정의로운 것인지, 아니면 권력의 산물인지 구분할 수 있겠나? 자네의 논리를 한 단계 더 파고들어보게.' }
      ],
      subjects: ['국어', '사회', '도덕', '역사'],
      deliverables: ['AI 멘토 설계서', '질문 루브릭']
    },
    {
      id: 'buffett', name: '워런 버핏',
      lensName: '판단 필터 — 가치를 꿰뚫는 렌즈',
      tier: 'core', x: 35, y: 22,
      hoverText: '자신의 기준 없이 외부 평가에 의존하는 학생',
      studentType: '자신의 기준 없이 외부 평가와 막연한 선호도에 의존하는 학생',
      beforeQuote: '"부모님이 하라는 대로 할래요."',
      beforeDesc: '자신의 기준 없이 외부 평가와 막연한 선호도에 의존하는 상태',
      afterQuote: '"제 강점과 일치하는 선택입니다."',
      afterDesc: '자기만의 \'능력 범위\'를 이해하기 시작합니다.',
      chatDemo: [
        { role: 'student', text: '버핏 선생님, 진로를 어떻게 정해야 할지 모르겠어요.' },
        { role: 'ai', speaker: 'Warren Buffett', text: '자네가 매일 아침 일어나서 돈을 안 줘도 하고 싶은 일이 무엇인가? 그리고 자네가 남들보다 자연스럽게 잘하는 것은?' },
        { role: 'student', text: '음... 그림 그리는 건 좋아하는데 돈이 안 된다고...' },
        { role: 'ai', speaker: 'Warren Buffett', text: '남들의 평가는 시장의 잡음이야. 자네의 "능력 범위" 안에 있는 것에 집중하게. 그림을 좋아한다면, 그 안에서 자네만의 경쟁 우위는 뭔지 파악해보게.' }
      ],
      subjects: ['진로', '경제', '사회'],
      deliverables: ['AI 멘토 설계서', '성찰 보고서']
    },
    {
      id: 'feynman', name: '리처드 파인만',
      lensName: '언어적 구조화 — 본질을 묻는 렌즈',
      tier: 'core', x: 65, y: 25,
      hoverText: 'AI 요약을 외웠지만 설명 못하는 학생',
      studentType: '어려운 용어만 복사했을 뿐, 본질을 파악하지 못해 설명 불가능한 학생',
      beforeQuote: '"AI가 요약해준 거 다 외웠어요."',
      beforeDesc: '어려운 용어만 복사했을 뿐, 본질을 파악하지 못해 설명 불가능한 상태',
      afterQuote: '"초등학생도 이해하게 설명할게요."',
      afterDesc: '지식을 쪼개고 재조립해 완벽히 자기 것으로 만듭니다.',
      chatDemo: [
        { role: 'student', text: '파인만 선생님, 광합성에 대해 배웠는데 정리가 안 돼요.' },
        { role: 'ai', speaker: 'Feynman', text: '좋아. 그럼 6살짜리 동생에게 광합성을 설명한다고 생각하고 말해볼래? 전문 용어 없이.' },
        { role: 'student', text: '음... 식물이 햇빛을 먹어서 밥을 만드는 거?' },
        { role: 'ai', speaker: 'Feynman', text: '훌륭해! 이제 "햇빛을 먹는다"는 게 정확히 어떤 과정인지, 한 단계씩 쪼개볼까? 어디서 막히는지 발견하면, 거기가 바로 자네가 진짜 이해해야 할 포인트야.' }
      ],
      subjects: ['과학', '수학', '통합과학'],
      deliverables: ['AI 멘토 설계서', '질문 루브릭']
    },
    {
      id: 'davinci', name: '레오나르도 다빈치',
      lensName: '연결의 렌즈 — 경계를 넘는 렌즈',
      tier: 'core', x: 70, y: 52,
      hoverText: '한 과목에만 갇혀 융합적 사고가 안 되는 학생',
      studentType: '과목별로 분절된 지식만 가지고 있어 창의적 연결을 하지 못하는 학생',
      beforeQuote: '"이건 과학이고 저건 미술이잖아요."',
      beforeDesc: '과목별로 분절된 지식만 가지고 있어 창의적 연결을 하지 못하는 상태',
      afterQuote: '"과학 원리를 미술로 표현하면 이렇게 됩니다."',
      afterDesc: '영역 간 경계를 넘나드는 융합적 사고를 시작합니다.',
      chatDemo: [
        { role: 'student', text: '다빈치 선생님, 과학이랑 미술이 무슨 상관이에요?' },
        { role: 'ai', speaker: 'Da Vinci', text: '상관이 없다고? 나는 인체를 그리기 위해 해부학을 공부했고, 비행기를 설계하기 위해 새를 관찰했네. 자네가 지금 배우는 과목 두 가지를 골라보게. 어떤 연결이 보이나?' },
        { role: 'student', text: '수학이랑 음악요? 잘 모르겠는데...' },
        { role: 'ai', speaker: 'Da Vinci', text: '음악은 수학의 소리 버전이야. 화음은 주파수의 비율이고, 리듬은 분수야. 이제 자네가 발견한 연결을 하나의 작품으로 만들어보게.' }
      ],
      subjects: ['미술', '과학', '기술가정', '융합'],
      deliverables: ['AI 멘토 설계서', '발표 산출물']
    },
    {
      id: 'newton', name: '아이작 뉴턴',
      lensName: '원리의 렌즈',
      tier: 'medium', x: 50, y: 12,
      hoverText: '단편적인 암기만 하는 학생',
      studentType: '공식과 사실만 외우고 "왜 그런지"를 질문하지 않는 학생',
      beforeQuote: '"공식 외웠으니까 됐어요."',
      beforeDesc: '공식과 사실만 외우고 왜 그런지를 질문하지 않는 상태',
      afterQuote: '"이 공식이 성립하는 원리부터 설명하겠습니다."',
      afterDesc: '표면 아래 숨겨진 원리를 탐구하는 사고 습관을 형성합니다.',
      chatDemo: [
        { role: 'student', text: '뉴턴 선생님, F=ma를 외웠는데 시험에 응용문제가 나오면 못 풀겠어요.' },
        { role: 'ai', speaker: 'Newton', text: '외운 것과 이해한 것은 다르네. 그 공식에서 F가 0이면 무슨 일이 벌어지는지 말해볼 수 있겠나?' },
        { role: 'student', text: '가속도가 0이 되니까... 물체가 멈추나요?' },
        { role: 'ai', speaker: 'Newton', text: '정말로? 힘이 0이면 물체가 "반드시" 멈춘다고? 내 제1법칙을 다시 생각해보게. 멈춰있는 것과 등속 운동 중인 것, 둘 다 가능하지 않은가?' }
      ],
      subjects: ['물리', '수학', '과학'],
      deliverables: ['질문 루브릭', '성찰 보고서']
    },
    {
      id: 'einstein', name: '알베르트 아인슈타인',
      lensName: '상상력의 렌즈',
      tier: 'medium', x: 15, y: 35,
      hoverText: '뻔한 대답만 하는 학생',
      studentType: '기존 틀에서 벗어나지 못하고 창의적 사고를 두려워하는 학생',
      beforeQuote: '"다른 사람들도 다 이렇게 하잖아요."',
      beforeDesc: '기존 틀에서 벗어나지 못하고 뻔한 답만 반복하는 상태',
      afterQuote: '"만약에 이게 반대라면 어떻게 될까요?"',
      afterDesc: '사고실험을 통해 기존 틀을 깨는 상상력을 발휘합니다.',
      chatDemo: [
        { role: 'student', text: '아인슈타인 선생님, 창의적으로 생각하라는데 어떻게 해야 할지 모르겠어요.' },
        { role: 'ai', speaker: 'Einstein', text: '빛을 타고 달릴 수 있다면 세상이 어떻게 보일까? 나는 이런 상상을 했고, 상대성이론이 탄생했네. 자네가 지금 풀고 있는 문제에서, "만약 반대라면?"이라고 질문해보게.' },
        { role: 'student', text: '반대로 생각해보니까... 전혀 다른 방법이 떠올라요!' },
        { role: 'ai', speaker: 'Einstein', text: '바로 그거야. 상상력은 지식보다 중요하네. 지식은 한계가 있지만, 상상력은 세상의 모든 것을 포괄하니까.' }
      ],
      subjects: ['과학', '창의융합', '물리'],
      deliverables: ['AI 멘토 설계서', '발표 산출물']
    },
    {
      id: 'sunwu', name: '손무',
      lensName: '전략의 렌즈',
      tier: 'medium', x: 42, y: 68,
      hoverText: '효율이 떨어지는 학생',
      studentType: '시간과 자원을 전략 없이 소비하며 비효율적으로 학습하는 학생',
      beforeQuote: '"다 중요한 것 같아서 전부 했어요."',
      beforeDesc: '시간과 자원을 전략 없이 소비하며 비효율적으로 학습하는 상태',
      afterQuote: '"가장 효과적인 순서부터 집중했습니다."',
      afterDesc: '자원 배분과 우선순위 사고를 적용합니다.',
      chatDemo: [
        { role: 'student', text: '손무 선생님, 시험 범위가 너무 넓어서 다 못 할 것 같아요.' },
        { role: 'ai', speaker: '손무', text: '전쟁에서 모든 전선에 병력을 분산하면 어디서도 이기지 못하네. 자네의 "전장"에서 가장 배점이 높고 자네가 가장 약한 곳은 어디인가? 거기에 전력을 집중하게.' },
        { role: 'student', text: '수학이 배점도 높고 제일 약한데...' },
        { role: 'ai', speaker: '손무', text: '좋아. 그러면 수학 안에서도 가장 자주 출제되는 유형 3개를 먼저 파악하게. 적을 알고 나를 알면, 백전백승이네.' }
      ],
      subjects: ['전 교과', '진로', '자기관리'],
      deliverables: ['성찰 보고서', '질문 루브릭']
    },
    {
      id: 'aurelius', name: '아우렐리우스',
      lensName: '중심의 렌즈',
      tier: 'medium', x: 85, y: 38,
      hoverText: '작은 실패에 쉽게 좌절하는 학생',
      studentType: '외부 환경이나 결과에 휘둘려 내면의 중심을 잡지 못하는 학생',
      beforeQuote: '"이번에도 망했어요. 전 원래 못해요."',
      beforeDesc: '외부 환경이나 결과에 휘둘려 내면의 중심을 잡지 못하는 상태',
      afterQuote: '"결과는 통제할 수 없지만, 과정은 제가 선택합니다."',
      afterDesc: '통제 가능한 것과 불가능한 것을 구분하는 내면의 중심을 세웁니다.',
      chatDemo: [
        { role: 'student', text: '아우렐리우스 선생님, 시험을 망쳤어요. 너무 우울해요.' },
        { role: 'ai', speaker: 'Marcus Aurelius', text: '시험 결과는 이미 지나간 일이네. 자네가 통제할 수 있었던 것은 무엇이었나? 그리고 다음에 통제할 수 있는 것은?' },
        { role: 'student', text: '공부 시간이랑 방법은 제가 정할 수 있었는데...' },
        { role: 'ai', speaker: 'Marcus Aurelius', text: '바로 그것이네. 결과에 마음을 빼앗기지 말게. 자네가 지배할 수 있는 것에만 에너지를 쏟게. 그것이 진정한 강함이야.' }
      ],
      subjects: ['도덕', '진로', '자기관리'],
      deliverables: ['성찰 보고서']
    },
    {
      id: 'hemingway', name: '어니스트 헤밍웨이',
      lensName: '본질의 렌즈',
      tier: 'medium', x: 78, y: 65,
      hoverText: '글쓰기가 두려운 학생',
      studentType: '글을 쓸 때 장황해지거나 시작조차 못하는 학생',
      beforeQuote: '"뭘 써야 할지 모르겠어요."',
      beforeDesc: '글을 쓸 때 장황해지거나 핵심 없이 늘어놓는 상태',
      afterQuote: '"한 문장으로 핵심을 담았습니다."',
      afterDesc: '군더더기를 제거하고 본질만 남기는 글쓰기를 시작합니다.',
      chatDemo: [
        { role: 'student', text: '헤밍웨이 선생님, 독서감상문을 써야 하는데 뭘 써야 할지 모르겠어요.' },
        { role: 'ai', speaker: 'Hemingway', text: '가장 좋은 글쓰기 규칙은 이거야: "진실한 문장 하나를 써라." 그 책에서 자네의 마음을 때린 장면 딱 하나만 말해봐.' },
        { role: 'student', text: '주인공이 혼자서 바다에 나가는 장면이요...' },
        { role: 'ai', speaker: 'Hemingway', text: '좋아. 왜 그 장면이 자네 마음에 남았어? 그 이유 하나가 자네 글의 핵심이야. 거기서 시작해.' }
      ],
      subjects: ['국어', '영어', '글쓰기'],
      deliverables: ['발표 산출물', '성찰 보고서']
    },
    {
      id: 'jobs', name: '스티브 잡스',
      lensName: '단순함의 렌즈',
      tier: 'medium', x: 22, y: 68,
      hoverText: '자료는 많은데 핵심을 모르는 학생',
      studentType: '이것저것 다 넣다 보니 중요 방향을 잃고 핵심 메시지가 흐려진 학생',
      beforeQuote: '"자료는 많은데 뭘 말할지 모르겠어요."',
      beforeDesc: '이것저것 다 넣다 보니 중요 방향을 잃고 핵심 메시지가 흐려진 상태',
      afterQuote: '"군더더기를 다 버리고 본질 하나에 집중했어요."',
      afterDesc: '가장 직관적인 결과를 완성합니다.',
      chatDemo: [
        { role: 'student', text: '잡스 선생님, 발표 자료에 뭘 넣어야 할지 모르겠어요. 자료가 너무 많아요.' },
        { role: 'ai', speaker: 'Steve Jobs', text: '완벽함이란 더 이상 넣을 게 없을 때가 아니라, 더 이상 뺄 게 없을 때 완성되는 거야. 자네 발표에서 슬라이드 하나만 남긴다면, 어떤 걸 남기겠어?' },
        { role: 'student', text: '음... 가장 중요한 결론 슬라이드요?' },
        { role: 'ai', speaker: 'Steve Jobs', text: '좋아. 그 하나의 슬라이드가 모든 걸 말해줘야 해. 나머지는 전부 그 하나를 돕는 역할이야. 돕지 못하는 건 과감히 버려.' }
      ],
      subjects: ['기술가정', '미술', '발표'],
      deliverables: ['발표 산출물', 'AI 멘토 설계서']
    }
  ];

  // Constellation connections
  var CONNECTIONS = [
    ['center', 'buffett'],  ['center', 'feynman'],
    ['center', 'socrates'], ['center', 'davinci'],
    ['buffett', 'newton'],  ['feynman', 'newton'],
    ['buffett', 'einstein'],['socrates', 'einstein'],
    ['socrates', 'sunwu'],  ['davinci', 'aurelius'],
    ['feynman', 'aurelius'],['sunwu', 'hemingway'],
    ['davinci', 'hemingway'],['sunwu', 'jobs'],
    ['socrates', 'jobs'],   ['einstein', 'jobs']
  ];

  // Section 2 chat data
  var CHAT_OLD = [
    { role: 'user', text: '조선시대 신분제도 요약해줘.' },
    { role: 'ai', text: '조선시대 신분제도는 양인과 천인으로 나뉘는 양천제를 법제적 기반으로 하였으나, 실제로는 양반, 중인, 상민, 천민의 4신분제로 운영되었습니다...' },
    { role: 'user', text: '고마워.' }
  ];

  var CHAT_NEW = [
    { role: 'user', text: '소크라테스 선생님, 조선시대 신분제도에 대해서 어떻게 생각하나요? 이야기를 나누고 싶어요.' },
    { role: 'ai', speaker: 'Socrates', text: '아주 흥미로운 접근이군. 하지만 내가 답을 주기 전에, 자네에게 먼저 묻겠네.\n\n자네 생각에는 모든 인간이 처음부터 평등하게 태어났다고 보나? 아니면 당시의 시대적 한계가 계급을 만들었다고 생각하나?\n\n정답은 없네. 자네의 고유한 논리를 먼저 세워보게.' },
    { role: 'user', text: '제 생각에는... 인간은 평등하게 태어났지만 사회적 역할 때문에...', typing: true }
  ];

  // ============================================================
  // UTILITIES
  // ============================================================

  function delay(ms) {
    return new Promise(function (resolve) { setTimeout(resolve, ms); });
  }

  function prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function createScrollObserver(selector, callback, options) {
    var defaults = { threshold: 0.2, rootMargin: '0px 0px -40px 0px' };
    var opts = Object.assign({}, defaults, options);
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          callback(entry.target);
          if (!opts.repeat) obs.unobserve(entry.target);
        }
      });
    }, { threshold: opts.threshold, rootMargin: opts.rootMargin });
    document.querySelectorAll(selector).forEach(function (el) { obs.observe(el); });
    return obs;
  }

  function countUp(element, target, duration) {
    if (target === 0) {
      element.textContent = '0';
      return;
    }
    var startTime = null;
    function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }
    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var elapsed = timestamp - startTime;
      var progress = Math.min(elapsed / duration, 1);
      element.textContent = Math.round(easeOutCubic(progress) * target);
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  // ============================================================
  // SECTION 1: HOOK — Typing Effect (2-phase)
  // ============================================================

  var hookPlayed = false;

  async function playHookSequence() {
    if (hookPlayed) return;
    hookPlayed = true;

    var headline = document.getElementById('hookHeadline');
    var subtext = document.getElementById('hookSubtext');
    var scrollCue = document.getElementById('scrollCue');

    // Reduced motion: show final state immediately
    if (prefersReducedMotion()) {
      headline.innerHTML =
        '\'질문하는\' AI 대신,<br>' +
        '\'질문받는\' AI로 바꾸면 —<br>' +
        '<span class="gold-line">수업이 완전히 달라집니다.</span>';
      subtext.textContent = '단, 쓰는 방법을 바꾸면 — 정반대의 일이 벌어집니다.';
      subtext.classList.add('is-visible');
      scrollCue.classList.add('is-visible');
      return;
    }

    // ── Phase 1: Shock ──
    var shockDim = document.createElement('span');
    shockDim.className = 'hook__shock-dim';
    headline.appendChild(shockDim);
    shockDim.classList.add('typing-cursor');
    await typeText(shockDim, 'AI가 똑똑해질수록', 55);
    shockDim.classList.remove('typing-cursor');

    headline.appendChild(document.createElement('br'));

    var shockBold = document.createElement('span');
    shockBold.className = 'hook__shock-bold';
    headline.appendChild(shockBold);
    shockBold.classList.add('typing-cursor');
    await typeText(shockBold, '아이의 뇌는 게을러진다', 55);
    shockBold.classList.remove('typing-cursor');

    await delay(2000);

    // ── Phase 2: Reversal ──
    headline.classList.add('hook__fade-out');
    await delay(600);

    headline.textContent = '';
    headline.classList.remove('hook__fade-out');
    void headline.offsetWidth; // reflow

    headline.classList.add('typing-cursor');
    await typeText(headline, '\'질문하는\' AI 대신,', 50);
    await delay(400);

    headline.appendChild(document.createElement('br'));
    await typeText(headline, '\'질문받는\' AI로 바꾸면 —', 50);
    await delay(400);

    headline.appendChild(document.createElement('br'));

    var goldSpan = document.createElement('span');
    goldSpan.className = 'gold-line';
    headline.appendChild(goldSpan);
    headline.classList.remove('typing-cursor');
    goldSpan.classList.add('typing-cursor');
    await typeText(goldSpan, '수업이 완전히 달라집니다.', 60);
    goldSpan.classList.remove('typing-cursor');

    await delay(600);
    subtext.textContent = '단, 쓰는 방법을 바꾸면 — 정반대의 일이 벌어집니다.';
    subtext.classList.add('is-visible');
    scrollCue.classList.add('is-visible');
  }

  function typeText(element, text, speed) {
    return new Promise(function (resolve) {
      var i = 0;
      var interval = setInterval(function () {
        if (element.lastChild && element.lastChild.classList && element.lastChild.classList.contains('typing-cursor')) {
          element.lastChild.textContent += text[i];
        } else {
          element.appendChild(document.createTextNode(text[i]));
        }
        i++;
        if (i >= text.length) {
          clearInterval(interval);
          resolve();
        }
      }, speed);
    });
  }

  // ============================================================
  // STARFIELD PARTICLES (Hook section)
  // ============================================================

  function initStarfield() {
    if (prefersReducedMotion()) return;

    var canvas = document.getElementById('hookParticles');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');

    var particles = [];
    var PARTICLE_COUNT = 70;
    var isVisible = true;

    function resize() {
      var rect = canvas.parentElement.getBoundingClientRect();
      canvas.width = rect.width * window.devicePixelRatio;
      canvas.height = rect.height * window.devicePixelRatio;
      canvas.style.width = rect.width + 'px';
      canvas.style.height = rect.height + 'px';
      ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
    }

    function createParticles() {
      particles = [];
      var w = canvas.width / window.devicePixelRatio;
      var h = canvas.height / window.devicePixelRatio;
      for (var i = 0; i < PARTICLE_COUNT; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          radius: 0.5 + Math.random() * 1.5,
          baseOpacity: 0.2 + Math.random() * 0.6,
          phase: Math.random() * Math.PI * 2,
          speed: 0.3 + Math.random() * 0.7
        });
      }
    }

    function draw(time) {
      if (!isVisible) {
        requestAnimationFrame(draw);
        return;
      }
      var w = canvas.width / window.devicePixelRatio;
      var h = canvas.height / window.devicePixelRatio;
      ctx.clearRect(0, 0, w, h);

      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        var twinkle = Math.sin(time * 0.001 * p.speed + p.phase);
        var opacity = Math.max(0.05, Math.min(1, p.baseOpacity + twinkle * 0.3));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, ' + opacity + ')';
        ctx.fill();
      }
      requestAnimationFrame(draw);
    }

    // Pause when not visible
    var hookSection = document.getElementById('hook');
    if (hookSection) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) { isVisible = entry.isIntersecting; });
      }, { threshold: 0.05 }).observe(hookSection);
    }

    resize();
    createParticles();
    requestAnimationFrame(draw);
    window.addEventListener('resize', function () { resize(); createParticles(); });
  }

  // ============================================================
  // SECTION 2: CHAT DEMO — Animated Bubbles
  // ============================================================

  var chatPlayed = false;

  function createBubble(msg) {
    var bubble = document.createElement('div');
    var classes = ['chat-bubble'];
    classes.push(msg.role === 'user' ? 'chat-bubble--user' : 'chat-bubble--ai');
    if (msg.typing) classes.push('chat-bubble--typing');
    bubble.className = classes.join(' ');

    var html = '';
    if (msg.speaker) {
      html += '<span class="chat-bubble__speaker">' + msg.speaker + '</span>';
    }
    if (msg.typing) {
      html += '<span class="typing-dots"><span></span><span></span><span></span></span>';
    }
    html += msg.text.replace(/\n/g, '<br>');
    bubble.innerHTML = html;
    return bubble;
  }

  async function animateChat(containerEl, messages) {
    for (var i = 0; i < messages.length; i++) {
      var bubble = createBubble(messages[i]);
      containerEl.appendChild(bubble);
      await delay(300);
      bubble.classList.add('is-visible');
      await delay(messages[i].role === 'ai' ? 800 : 500);
    }
  }

  async function playChatDemo() {
    if (chatPlayed) return;
    chatPlayed = true;

    var oldContainer = document.getElementById('chatOldMessages');
    var newContainer = document.getElementById('chatNewMessages');

    animateChat(oldContainer, CHAT_OLD);
    await delay(400);
    animateChat(newContainer, CHAT_NEW);
  }

  // ============================================================
  // SECTION 4: CONSTELLATION MAP
  // ============================================================

  function getNodePosition(id) {
    if (id === 'center') return { x: 50, y: 45 };
    var giant = GIANTS.find(function (g) { return g.id === id; });
    return giant ? { x: giant.x, y: giant.y } : { x: 50, y: 50 };
  }

  function renderStarMap() {
    var mapEl = document.getElementById('starmap');
    var svgEl = document.getElementById('starmapLines');
    if (!mapEl) return;

    var svgNS = 'http://www.w3.org/2000/svg';
    CONNECTIONS.forEach(function (pair) {
      var from = getNodePosition(pair[0]);
      var to = getNodePosition(pair[1]);
      var line = document.createElementNS(svgNS, 'line');
      line.setAttribute('x1', from.x * 10);
      line.setAttribute('y1', from.y * 6);
      line.setAttribute('x2', to.x * 10);
      line.setAttribute('y2', to.y * 6);
      svgEl.appendChild(line);
    });

    GIANTS.forEach(function (giant) {
      var btn = document.createElement('button');
      btn.className = 'starmap__node starmap__node--' + giant.tier;
      btn.dataset.giantId = giant.id;
      btn.style.top = giant.y + '%';
      btn.style.left = giant.x + '%';
      btn.setAttribute('aria-label', giant.name + ' - ' + giant.lensName);

      btn.innerHTML =
        '<div class="node__body"><div class="node__core"></div><div class="node__ring"></div></div>' +
        '<div class="node__tooltip">' + giant.hoverText + '</div>' +
        '<div class="node__name">' + giant.name + '</div>';

      btn.addEventListener('click', function () { openGiantModal(giant); });
      mapEl.appendChild(btn);
    });
  }

  function renderStarList() {
    var listEl = document.getElementById('starmapList');
    if (!listEl) return;

    GIANTS.forEach(function (giant) {
      var card = document.createElement('button');
      card.className = 'starlist-card';
      card.setAttribute('aria-label', giant.name);
      card.innerHTML =
        '<div class="starlist-card__dot starlist-card__dot--' + giant.tier + '"></div>' +
        '<div class="starlist-card__info">' +
          '<div class="starlist-card__name">' + giant.name + '</div>' +
          '<div class="starlist-card__hover">' + giant.hoverText + '</div>' +
        '</div>' +
        '<div class="starlist-card__arrow">&rsaquo;</div>';
      card.addEventListener('click', function () { openGiantModal(giant); });
      listEl.appendChild(card);
    });
  }

  // ============================================================
  // MODAL
  // ============================================================

  var modalChatTimeout = [];

  function openGiantModal(giant) {
    var overlay = document.getElementById('giantModal');

    document.getElementById('modalGiantName').textContent = giant.name;
    document.getElementById('modalLensName').textContent = giant.lensName;
    document.getElementById('modalStudentType').textContent = giant.studentType;

    document.getElementById('modalBeforeQuote').textContent = giant.beforeQuote;
    document.getElementById('modalBeforeDesc').textContent = giant.beforeDesc;
    document.getElementById('modalAfterQuote').textContent = giant.afterQuote;
    document.getElementById('modalAfterDesc').textContent = giant.afterDesc;

    renderTags('modalSubjects', giant.subjects);
    renderTags('modalDeliverables', giant.deliverables);

    var chatEl = document.getElementById('modalChat');
    chatEl.innerHTML = '';
    animateModalChat(chatEl, giant.chatDemo);

    overlay.classList.add('is-active');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    overlay.querySelector('.modal__close').focus();
  }

  function closeGiantModal() {
    var overlay = document.getElementById('giantModal');
    overlay.classList.remove('is-active');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';

    modalChatTimeout.forEach(function (id) { clearTimeout(id); });
    modalChatTimeout = [];
  }

  async function animateModalChat(container, messages) {
    for (var i = 0; i < messages.length; i++) {
      var msg = messages[i];
      var bubble = document.createElement('div');
      bubble.className = 'modal-bubble modal-bubble--' + msg.role;

      var html = '';
      if (msg.speaker) {
        html += '<span class="modal-bubble__speaker">' + msg.speaker + '</span>';
      }
      html += msg.text.replace(/\n/g, '<br>');
      bubble.innerHTML = html;
      container.appendChild(bubble);

      await delay(400);
      bubble.classList.add('is-visible');
      await delay(msg.role === 'ai' ? 700 : 400);
    }
  }

  function renderTags(containerId, items) {
    var el = document.getElementById(containerId);
    el.innerHTML = '';
    items.forEach(function (item) {
      var tag = document.createElement('span');
      tag.className = 'modal__tag';
      tag.textContent = item;
      el.appendChild(tag);
    });
  }

  // ============================================================
  // GROWTH CHART + TOOLTIPS
  // ============================================================

  function initGrowthChart() {
    createScrollObserver('#growthChart', function (el) {
      el.classList.add('is-drawn');
    }, { threshold: 0.3 });
  }

  function initGrowthTooltips() {
    var wrap = document.querySelector('.growth-chart-wrap');
    var svg = wrap ? wrap.querySelector('.growth-chart') : null;
    if (!wrap || !svg) return;

    var dotPositions = [
      { cx: 60, cy: 324 },
      { cx: 190, cy: 294 },
      { cx: 320, cy: 249 },
      { cx: 450, cy: 194 },
      { cx: 580, cy: 129 },
      { cx: 710, cy: 62 }
    ];

    var viewBoxWidth = 760;
    var viewBoxHeight = 420;
    var tooltips = wrap.querySelectorAll('.growth-tooltip');
    var hitAreas = svg.querySelectorAll('.growth-dot-hit');

    function positionTooltips() {
      var svgRect = svg.getBoundingClientRect();
      var scaleX = svgRect.width / viewBoxWidth;
      var scaleY = svgRect.height / viewBoxHeight;

      tooltips.forEach(function (tip, i) {
        var pos = dotPositions[i];
        tip.style.left = (pos.cx * scaleX) + 'px';
        tip.style.top = (pos.cy * scaleY - 12) + 'px';
        tip.style.transform = 'translateX(-50%) translateY(-100%)';
      });
    }

    function showTooltip(index) {
      tooltips.forEach(function (t) { t.classList.remove('is-active'); });
      if (tooltips[index]) {
        positionTooltips();
        tooltips[index].classList.add('is-active');
      }
    }

    function hideAllTooltips() {
      tooltips.forEach(function (t) { t.classList.remove('is-active'); });
    }

    hitAreas.forEach(function (circle) {
      var session = parseInt(circle.getAttribute('data-session'), 10);
      circle.addEventListener('mouseenter', function () { showTooltip(session); });
      circle.addEventListener('mouseleave', function () { hideAllTooltips(); });
      circle.addEventListener('click', function (e) {
        e.stopPropagation();
        var tip = tooltips[session];
        if (tip && tip.classList.contains('is-active')) {
          hideAllTooltips();
        } else {
          showTooltip(session);
        }
      });
    });

    document.addEventListener('click', function (e) {
      if (!e.target.closest('.growth-chart-wrap')) hideAllTooltips();
    });

    window.addEventListener('resize', positionTooltips);
    positionTooltips();
  }

  // ============================================================
  // COUNTER BAND
  // ============================================================

  function initCounterBand() {
    createScrollObserver('#counterBand', function (el) {
      var values = el.querySelectorAll('.counter-band__value');
      values.forEach(function (val) {
        var target = parseInt(val.getAttribute('data-target'), 10);
        if (prefersReducedMotion()) {
          val.textContent = target;
        } else {
          countUp(val, target, 1800);
        }
      });
    }, { threshold: 0.4 });
  }

  // ============================================================
  // FAQ ACCORDION
  // ============================================================

  function initFAQ() {
    var faqList = document.getElementById('faqList');
    if (!faqList) return;

    faqList.addEventListener('click', function (e) {
      var button = e.target.closest('.faq-question');
      if (!button) return;

      var item = button.parentElement;
      var isOpen = item.classList.contains('is-open');

      // Close all
      faqList.querySelectorAll('.faq-item').forEach(function (el) {
        el.classList.remove('is-open');
        el.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });

      // Toggle clicked
      if (!isOpen) {
        item.classList.add('is-open');
        button.setAttribute('aria-expanded', 'true');
      }
    });
  }

  // ============================================================
  // SIDE NAVIGATION DOTS
  // ============================================================

  var SIDE_NAV_SECTIONS = [
    { id: 'hook',          label: '인트로' },
    { id: 'chatDemo',      label: 'AI 수업 비교' },
    { id: 'cases',         label: '변화 사례' },
    { id: 'constellation', label: '별자리 허브' },
    { id: 'curriculum',    label: '커리큘럼' },
    { id: 'faq',           label: 'FAQ' },
    { id: 'testimonials',  label: '현장 후기' },
    { id: 'cta',           label: '문의' }
  ];

  var LIGHT_SECTIONS = ['chatDemo'];

  function initSideNav() {
    var nav = document.getElementById('sideNav');
    if (!nav) return;

    var activeSections = SIDE_NAV_SECTIONS.filter(function (s) {
      return document.getElementById(s.id);
    });
    if (activeSections.length === 0) return;

    activeSections.forEach(function (section) {
      var btn = document.createElement('button');
      btn.className = 'side-nav__dot';
      btn.dataset.target = section.id;
      btn.setAttribute('aria-label', section.label);

      var label = document.createElement('span');
      label.className = 'side-nav__label';
      label.textContent = section.label;

      var circle = document.createElement('span');
      circle.className = 'side-nav__circle';

      btn.appendChild(label);
      btn.appendChild(circle);
      nav.appendChild(btn);

      btn.addEventListener('click', function () {
        var target = document.getElementById(section.id);
        if (target) {
          target.scrollIntoView({
            behavior: prefersReducedMotion() ? 'auto' : 'smooth',
            block: 'start'
          });
        }
      });
    });

    var dots = nav.querySelectorAll('.side-nav__dot');

    var sectionObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var id = entry.target.id;
          dots.forEach(function (dot) {
            dot.classList.toggle('is-active', dot.dataset.target === id);
          });
          nav.classList.toggle('is-on-light', LIGHT_SECTIONS.indexOf(id) !== -1);
        }
      });
    }, { threshold: 0, rootMargin: '-40% 0px -55% 0px' });

    activeSections.forEach(function (section) {
      var el = document.getElementById(section.id);
      if (el) sectionObs.observe(el);
    });
  }

  // ============================================================
  // REVEAL ANIMATIONS
  // ============================================================

  function initReveal() {
    createScrollObserver('.reveal', function (el) {
      el.classList.add('is-visible');
    });
  }

  function initStaggerReveal() {
    createScrollObserver('.reveal-stagger', function (el) {
      var delayMs = parseInt(el.dataset.delay, 10) || 0;
      setTimeout(function () {
        el.classList.add('is-visible');
      }, delayMs);
    }, { threshold: 0.15 });
  }

  // ============================================================
  // INIT
  // ============================================================

  function init() {
    // Hook typing
    playHookSequence();

    // Starfield particles
    initStarfield();

    // Chat demo on scroll
    createScrollObserver('#chatComparison', function () {
      playChatDemo();
    }, { threshold: 0.15 });

    // Star map
    renderStarMap();
    renderStarList();

    // Growth chart
    initGrowthChart();
    initGrowthTooltips();

    // Counter band
    initCounterBand();

    // FAQ
    initFAQ();

    // Side navigation
    initSideNav();

    // Reveal animations
    initReveal();
    initStaggerReveal();

    // Modal events
    var modalOverlay = document.getElementById('giantModal');
    var closeBtn = modalOverlay.querySelector('.modal__close');

    closeBtn.addEventListener('click', closeGiantModal);
    modalOverlay.addEventListener('click', function (e) {
      if (e.target === modalOverlay) closeGiantModal();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeGiantModal();
    });
  }

  document.addEventListener('DOMContentLoaded', init);

})();
