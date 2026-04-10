const STORAGE_KEY = "nbti-test-state";

const answerScale = [
  { label: "非常不同意", detail: "这几乎不像我", value: -2 },
  { label: "比较不同意", detail: "大多数时候不是这样", value: -1 },
  { label: "不确定", detail: "看场景，比较居中", value: 0 },
  { label: "比较同意", detail: "通常比较像我", value: 1 },
  { label: "非常同意", detail: "这就是我的典型状态", value: 2 }
];

const axisMeta = {
  NC: {
    positive: "N",
    negative: "C",
    title: "新域 x 定域",
    leftLabel: "定域 C",
    rightLabel: "新域 N",
    explanation: "你更容易被变化和可能性吸引，还是更看重秩序与可控感。"
  },
  BA: {
    positive: "B",
    negative: "A",
    title: "联结 x 边界",
    leftLabel: "边界 A",
    rightLabel: "联结 B",
    explanation: "你在关系中更偏向维系氛围，还是更重视原则与独立空间。"
  },
  TP: {
    positive: "T",
    negative: "P",
    title: "速推 x 深谋",
    leftLabel: "深谋 P",
    rightLabel: "速推 T",
    explanation: "你更像先上手推动的人，还是先理解全局再出手的人。"
  },
  IR: {
    positive: "I",
    negative: "R",
    title: "外显 x 内聚",
    leftLabel: "内聚 R",
    rightLabel: "外显 I",
    explanation: "你通常从表达和互动中充电，还是从独处和沉浸中恢复。"
  }
};

const questions = [
  {
    axis: "NC",
    direction: 1,
    hint: "看你更偏探索还是稳定",
    text: "面对陌生领域，我通常会先被“新可能”吸引，而不是先担心不确定性。"
  },
  {
    axis: "NC",
    direction: -1,
    hint: "看你更偏探索还是稳定",
    text: "如果一件事缺少明确规则或流程，我会很难真正放松地投入。"
  },
  {
    axis: "NC",
    direction: 1,
    hint: "看你更偏探索还是稳定",
    text: "我喜欢把不同圈子的经验、灵感或玩法混在一起试试看。"
  },
  {
    axis: "NC",
    direction: -1,
    hint: "看你更偏探索还是稳定",
    text: "比起“先试再说”，我更信任已经被验证过的方法。"
  },
  {
    axis: "NC",
    direction: 1,
    hint: "看你更偏探索还是稳定",
    text: "当生活变得太一成不变时，我会主动寻找变化来给自己充电。"
  },
  {
    axis: "BA",
    direction: 1,
    hint: "看你更偏关系联结还是个人边界",
    text: "我在团队里会自然留意别人有没有被忽略、尴尬或不舒服。"
  },
  {
    axis: "BA",
    direction: -1,
    hint: "看你更偏关系联结还是个人边界",
    text: "即使大家都很热情，我也需要清晰的个人边界和独立空间。"
  },
  {
    axis: "BA",
    direction: 1,
    hint: "看你更偏关系联结还是个人边界",
    text: "做决定时，我会在乎它是否会伤害关系或破坏气氛。"
  },
  {
    axis: "BA",
    direction: -1,
    hint: "看你更偏关系联结还是个人边界",
    text: "遇到分歧时，我宁可把话说清，也不想为了和气而含糊过去。"
  },
  {
    axis: "BA",
    direction: 1,
    hint: "看你更偏关系联结还是个人边界",
    text: "别人愿意依赖我、找我商量，会让我感到自己很有价值。"
  },
  {
    axis: "TP",
    direction: 1,
    hint: "看你更偏先行动还是先谋划",
    text: "我常常先把事情推进起来，再根据反馈快速修正。"
  },
  {
    axis: "TP",
    direction: -1,
    hint: "看你更偏先行动还是先谋划",
    text: "在没有想明白逻辑或全局之前，我不喜欢仓促表态或行动。"
  },
  {
    axis: "TP",
    direction: 1,
    hint: "看你更偏先行动还是先谋划",
    text: "我会被“先做出一个版本”这种状态激活，而不是等到万无一失。"
  },
  {
    axis: "TP",
    direction: -1,
    hint: "看你更偏先行动还是先谋划",
    text: "如果准备时间太少，我容易因为担心遗漏而迟迟不想开始。"
  },
  {
    axis: "TP",
    direction: 1,
    hint: "看你更偏先行动还是先谋划",
    text: "比起长时间讨论，我更愿意边做边看结果。"
  },
  {
    axis: "IR",
    direction: 1,
    hint: "看你更偏外放表达还是内在蓄能",
    text: "长时间不和人交流时，我的状态反而会慢慢往下掉。"
  },
  {
    axis: "IR",
    direction: -1,
    hint: "看你更偏外放表达还是内在蓄能",
    text: "真正让我恢复精力的，通常不是热闹，而是安静地待一会儿。"
  },
  {
    axis: "IR",
    direction: 1,
    hint: "看你更偏外放表达还是内在蓄能",
    text: "我在表达、组织、带动现场气氛时，往往会越说越来劲。"
  },
  {
    axis: "IR",
    direction: -1,
    hint: "看你更偏外放表达还是内在蓄能",
    text: "遇到重要问题时，我需要先在脑子里反复消化，才会愿意对外表达。"
  },
  {
    axis: "IR",
    direction: 1,
    hint: "看你更偏外放表达还是内在蓄能",
    text: "如果一个场合太安静、互动太少，我会忍不住想把气氛拉起来。"
  }
];

const poleProfiles = {
  N: {
    label: "新域型",
    summary: "会被变化、灵感和新机会吸引，喜欢从未知里找到突破口。",
    strengths: [
      "对变化敏感，容易比别人更早看见新机会。",
      "适应新环境快，面对陌生情境不容易僵住。",
      "擅长跨界连接灵感，把不同资源拼成新方案。"
    ],
    relationships: [
      "会给关系带来新鲜感和新话题，让相处不容易无聊。",
      "容易在团队里承担破冰、带头尝试和打开局面的角色。"
    ],
    stress: [
      "长期被重复流程束缚时，会明显失去耐心和活力。",
      "可能因为兴趣转移过快，而忽略收尾和稳定性。"
    ],
    growth: [
      "把灵感写成可执行的三步计划，能让创意更容易落地。"
    ]
  },
  C: {
    label: "定域型",
    summary: "重视秩序、验证和可控感，更相信稳定结构带来的安全与效率。",
    strengths: [
      "能在混乱里快速建立秩序，让事情回到可控状态。",
      "重视细节与风险，更容易做出稳健可持续的判断。",
      "面对长期任务时韧性更强，擅长持续打磨与维护。"
    ],
    relationships: [
      "会用可靠、守约和长期稳定来表达在意。",
      "在团队中常常是让大家放心的那个人。"
    ],
    stress: [
      "环境变化过快时，容易先进入警惕和自我保护状态。",
      "可能因为过于追求确定性，而错过一些窗口期。"
    ],
    growth: [
      "在评估风险之外，给自己留一点试错预算，会更有弹性。"
    ]
  },
  B: {
    label: "联结型",
    summary: "对氛围、关系和他人的情绪很敏感，倾向在互动中寻找意义感。",
    strengths: [
      "对群体情绪有感知力，能迅速察觉谁需要被照顾。",
      "擅长协调关系、润滑沟通，让合作更顺。",
      "愿意投入情感成本，容易成为被信任的人。"
    ],
    relationships: [
      "重视回应感，会主动制造被理解和被接住的体验。",
      "在亲密关系里通常更愿意表达关心和投入。"
    ],
    stress: [
      "关系僵住、氛围冰冷时，会比别人更受影响。",
      "有时会因为太照顾整体感受，而压住自己的真实需要。"
    ],
    growth: [
      "在照顾他人前，先确认自己是否真心愿意，会让关系更健康。"
    ]
  },
  A: {
    label: "边界型",
    summary: "强调独立性、清晰度和原则感，不轻易让关系越过自己的核心边界。",
    strengths: [
      "能把问题说清楚，不容易在模糊关系里消耗自己。",
      "决策时更看原则和长期影响，不容易被情绪裹挟。",
      "独立性强，适合承担需要自我负责的角色。"
    ],
    relationships: [
      "会用尊重边界、提供解决方案来表达在意。",
      "在合作里重视规则、职责和结果，不喜欢含糊拉扯。"
    ],
    stress: [
      "如果长期被情绪绑架或被过度依赖，会迅速抽离。",
      "有时会因为表达过于直接，让别人误以为你不在乎。"
    ],
    growth: [
      "在坚持原则的同时，补上一点情绪说明，沟通成本会更低。"
    ]
  },
  T: {
    label: "速推型",
    summary: "更相信动能和反馈，倾向在行动中校准路线，而不是在原地等完全准备。",
    strengths: [
      "启动速度快，能把停在想法层面的事情真正推起来。",
      "适应反馈能力强，遇到变化时不容易原地卡住。",
      "面对机会窗口敢于先抢位，执行爆发力强。"
    ],
    relationships: [
      "在团队里容易成为催化剂，让事情开始发生。",
      "常给身边人一种有冲劲、有带动性的感受。"
    ],
    stress: [
      "如果被迫长期等待或反复讨论，会变得烦躁。",
      "可能因为推进太快，而忽略他人的节奏和细节。"
    ],
    growth: [
      "在行动前补一个最小检查清单，能显著减少返工。"
    ]
  },
  P: {
    label: "深谋型",
    summary: "更重视理解、推演和准备，倾向先把结构看清，再进行高质量出手。",
    strengths: [
      "思考深入，容易看到问题背后的逻辑和连锁影响。",
      "准备充分，出手后往往更稳、更准。",
      "擅长复杂问题拆解，适合需要判断与规划的任务。"
    ],
    relationships: [
      "会通过认真倾听、观察和精确回应来表达重视。",
      "在合作中更像稳定的判断者和质量把关者。"
    ],
    stress: [
      "节奏太快且信息不足时，容易因担心遗漏而迟疑。",
      "如果总被要求立刻表态，容易感到被打断和被冒犯。"
    ],
    growth: [
      "允许自己先交一个不完美的版本，能释放更多行动势能。"
    ]
  },
  I: {
    label: "外显型",
    summary: "会从表达、组织、互动和外部反馈中获得能量，存在感通常比较明显。",
    strengths: [
      "表达欲和带动性强，擅长组织、号召和调动氛围。",
      "面对公开场景时适应快，能把想法快速传出去。",
      "更容易通过即时交流碰撞出新点子。"
    ],
    relationships: [
      "相处时热度高，通常会主动打开话题和互动。",
      "在群体里容易成为连接人和传播节点。"
    ],
    stress: [
      "长时间缺乏互动或反馈时，容易觉得能量下滑。",
      "如果输出过多、留给自己消化的时间太少，也会突然透支。"
    ],
    growth: [
      "给自己预留安静回收信息的时间，表达会更有层次。"
    ]
  },
  R: {
    label: "内聚型",
    summary: "更依靠独处、观察和沉浸恢复状态，外在不一定高调，但内在活动很强。",
    strengths: [
      "专注力好，适合深度思考和长期沉浸型任务。",
      "观察细腻，能在别人忽略的地方发现关键信号。",
      "表达前会先整合信息，因此内容常更有分量。"
    ],
    relationships: [
      "不一定高频表达，但重视时往往更持续、更真实。",
      "在合作里擅长提供深度判断和稳定支持。"
    ],
    stress: [
      "外部刺激过多或社交过载时，会明显想撤回自己的空间。",
      "可能因为沉默过久，让别人误读你的态度。"
    ],
    growth: [
      "在想清楚之前先给出阶段性反馈，能减少很多沟通误差。"
    ]
  }
};

const typeTitles = {
  NBTI: "开路组织者",
  NBTR: "号召策展者",
  NBPI: "温暖统筹者",
  NBPR: "洞察连接者",
  NATI: "前锋开拓者",
  NATR: "冷锋实验者",
  NAPI: "策略突围者",
  NAPR: "深潜设计者",
  CBTI: "氛围执行者",
  CBTR: "稳场协调者",
  CBPI: "可靠陪跑者",
  CBPR: "安定观察者",
  CATI: "果断掌舵者",
  CATR: "冷静定盘者",
  CAPI: "结构操盘者",
  CAPR: "系统匠人"
};

const state = {
  currentIndex: 0,
  answers: Array(questions.length).fill(null)
};

const elements = {
  landing: document.getElementById("landing"),
  quiz: document.getElementById("quiz"),
  result: document.getElementById("result"),
  startBtn: document.getElementById("startBtn"),
  prevBtn: document.getElementById("prevBtn"),
  nextBtn: document.getElementById("nextBtn"),
  progressLabel: document.getElementById("progressLabel"),
  completionLabel: document.getElementById("completionLabel"),
  progressBar: document.getElementById("progressBar"),
  dimensionHint: document.getElementById("dimensionHint"),
  questionText: document.getElementById("questionText"),
  questionTip: document.getElementById("questionTip"),
  options: document.getElementById("options"),
  typeCode: document.getElementById("typeCode"),
  typeTitle: document.getElementById("typeTitle"),
  typeSummary: document.getElementById("typeSummary"),
  scoreGrid: document.getElementById("scoreGrid"),
  strengthList: document.getElementById("strengthList"),
  relationshipList: document.getElementById("relationshipList"),
  stressList: document.getElementById("stressList"),
  growthList: document.getElementById("growthList"),
  copyResultBtn: document.getElementById("copyResultBtn"),
  copyLinkBtn: document.getElementById("copyLinkBtn"),
  restartBtn: document.getElementById("restartBtn")
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed.answers) && parsed.answers.length === questions.length) {
      state.answers = parsed.answers.map((value) => (typeof value === "number" ? value : null));
    }
    if (typeof parsed.currentIndex === "number" && parsed.currentIndex >= 0 && parsed.currentIndex < questions.length) {
      state.currentIndex = parsed.currentIndex;
    }
  } catch (error) {
    localStorage.removeItem(STORAGE_KEY);
  }
}

function saveState() {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      currentIndex: state.currentIndex,
      answers: state.answers
    })
  );
}

function setActivePanel(panel) {
  [elements.landing, elements.quiz, elements.result].forEach((section) => {
    section.classList.remove("active");
  });
  panel.classList.add("active");
}

function findFirstUnanswered() {
  const index = state.answers.findIndex((answer) => answer === null);
  return index === -1 ? questions.length - 1 : index;
}

function updateStartButtonLabel() {
  const answeredCount = state.answers.filter((value) => value !== null).length;
  if (answeredCount === 0) {
    elements.startBtn.textContent = "开始测试";
    return;
  }
  if (answeredCount === questions.length) {
    elements.startBtn.textContent = "查看上次结果";
    return;
  }
  elements.startBtn.textContent = `继续测试（${answeredCount}/${questions.length}）`;
}

function renderQuestion() {
  const current = questions[state.currentIndex];
  const answeredCount = state.answers.filter((value) => value !== null).length;
  const completion = Math.round((answeredCount / questions.length) * 100);

  elements.progressLabel.textContent = `第 ${state.currentIndex + 1} / ${questions.length} 题`;
  elements.completionLabel.textContent = `已完成 ${completion}%`;
  elements.progressBar.style.width = `${Math.max(((state.currentIndex + 1) / questions.length) * 100, completion)}%`;
  elements.dimensionHint.textContent = `${axisMeta[current.axis].title} · ${current.hint}`;
  elements.questionText.textContent = current.text;
  elements.questionTip.textContent = axisMeta[current.axis].explanation;
  elements.prevBtn.disabled = state.currentIndex === 0;
  elements.nextBtn.textContent = state.currentIndex === questions.length - 1 ? "查看结果" : "下一题";

  elements.options.innerHTML = "";

  answerScale.forEach((option) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "option-btn";
    const selected = state.answers[state.currentIndex] === option.value;
    button.setAttribute("aria-pressed", String(selected));
    if (selected) {
      button.classList.add("selected");
    }
    button.innerHTML = `<strong>${option.label}</strong><span>${option.detail}</span>`;
    button.addEventListener("click", () => {
      state.answers[state.currentIndex] = option.value;
      saveState();
      renderQuestion();
      updateStartButtonLabel();
    });
    elements.options.appendChild(button);
  });
}

function calculateAxisScore(axis) {
  const axisQuestions = questions.filter((item) => item.axis === axis);
  const total = axisQuestions.reduce((sum, item) => {
    const questionIndex = questions.indexOf(item);
    const answer = state.answers[questionIndex] ?? 0;
    return sum + answer * item.direction;
  }, 0);
  const normalized = Math.round(((total + 10) / 20) * 100);
  const meta = axisMeta[axis];
  const dominant = total >= 0 ? meta.positive : meta.negative;
  const opposite = total >= 0 ? meta.negative : meta.positive;
  const lean = Math.round((Math.abs(total) / 10) * 100);
  return {
    axis,
    total,
    normalized,
    dominant,
    opposite,
    lean,
    meta
  };
}

function uniqueItems(list, limit = 4) {
  return [...new Set(list)].slice(0, limit);
}

function intensityLabel(lean) {
  if (lean >= 80) {
    return "非常明显";
  }
  if (lean >= 55) {
    return "较为明显";
  }
  if (lean >= 30) {
    return "中等偏向";
  }
  return "相对平衡";
}

function buildSummary(result) {
  const [first, second, third, fourth] = result.dimensions.map((item) => item.dominant);
  const labels = [first, second, third, fourth].map((key) => poleProfiles[key].label);
  const balancedAxes = result.dimensions
    .filter((item) => item.lean <= 20)
    .map((item) => item.meta.title)
    .join("、");

  let summary = `你属于 ${result.code} ${result.title}：整体表现为 ${labels.join(" + ")}。`;
  summary += ` 你通常会用 ${poleProfiles[first].label} 的眼光判断机会，用 ${poleProfiles[second].label} 的方式处理关系，用 ${poleProfiles[third].label} 的节奏推进事务，并通过 ${poleProfiles[fourth].label} 的路径管理自己的能量。`;

  if (balancedAxes) {
    summary += ` 其中 ${balancedAxes} 这几个维度比较接近平衡，说明你会随着场景切换不同状态。`;
  }

  return summary;
}

function buildLists(result) {
  const selected = result.dimensions.map((item) => poleProfiles[item.dominant]);
  return {
    strengths: uniqueItems(selected.flatMap((item) => item.strengths), 5),
    relationships: uniqueItems(selected.flatMap((item) => item.relationships), 5),
    stress: uniqueItems(selected.flatMap((item) => item.stress), 5),
    growth: uniqueItems(selected.flatMap((item) => item.growth), 5)
  };
}

function getTypeResult() {
  const dimensions = ["NC", "BA", "TP", "IR"].map(calculateAxisScore);
  const code = dimensions.map((item) => item.dominant).join("");
  const title = typeTitles[code] || "复合型人格";
  const summary = buildSummary({ code, title, dimensions });
  const lists = buildLists({ code, title, dimensions });

  return {
    code,
    title,
    summary,
    dimensions,
    ...lists
  };
}

function renderResult() {
  const result = getTypeResult();
  setActivePanel(elements.result);

  elements.typeCode.textContent = result.code;
  elements.typeTitle.textContent = result.title;
  elements.typeSummary.textContent = result.summary;

  elements.scoreGrid.innerHTML = "";

  result.dimensions.forEach((item) => {
    const card = document.createElement("article");
    card.className = "score-card";
    card.innerHTML = `
      <div class="score-card-header">
        <div>
          <h3>${item.meta.title}</h3>
          <p>${item.meta.leftLabel} ←→ ${item.meta.rightLabel}</p>
        </div>
        <strong>${item.dominant} · ${intensityLabel(item.lean)}</strong>
      </div>
      <div class="score-track">
        <div class="score-fill" style="width: ${item.normalized}%"></div>
      </div>
      <p>${poleProfiles[item.dominant].summary}</p>
    `;
    elements.scoreGrid.appendChild(card);
  });

  fillList(elements.strengthList, result.strengths);
  fillList(elements.relationshipList, result.relationships);
  fillList(elements.stressList, result.stress);
  fillList(elements.growthList, result.growth);

  elements.copyResultBtn.onclick = async () => {
    const copied = await copyText(buildShareText(result));
    showToast(copied ? "结果文案已复制，可以直接发给朋友。" : "当前环境不允许自动复制，请手动复制页面内容。");
  };

  elements.copyLinkBtn.onclick = async () => {
    const copied = await copyText(window.location.href);
    showToast(copied ? "测试链接已复制。" : "当前环境不允许自动复制，请手动复制地址栏链接。");
  };
}

function fillList(target, items) {
  target.innerHTML = "";
  items.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    target.appendChild(li);
  });
}

function buildShareText(result) {
  const scoreText = result.dimensions
    .map((item) => `${item.meta.title}：${item.dominant}（偏向 ${item.lean}%）`)
    .join("；");

  return [
    `我测出来的 NBTI 类型是：${result.code} ${result.title}`,
    "",
    result.summary,
    "",
    `维度倾向：${scoreText}`,
    "",
    "亮点：",
    ...result.strengths.map((item) => `- ${item}`),
    "",
    "成长建议：",
    ...result.growth.map((item) => `- ${item}`),
    "",
    `来测测你的：${window.location.href}`
  ].join("\n");
}

async function copyText(text) {
  if (navigator.clipboard) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (error) {
    }
  }

  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "true");
    textarea.style.position = "fixed";
    textarea.style.top = "0";
    textarea.style.left = "0";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    textarea.setSelectionRange(0, textarea.value.length);
    const copied = document.execCommand("copy");
    textarea.remove();
    return copied;
  } catch (error) {
    return false;
  }
}

function showToast(message) {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => {
    toast.classList.remove("show");
  }, 1800);
}

function startFlow() {
  if (state.answers.every((value) => value !== null)) {
    renderResult();
    return;
  }
  state.currentIndex = findFirstUnanswered();
  saveState();
  setActivePanel(elements.quiz);
  renderQuestion();
}

function nextQuestion() {
  if (state.answers[state.currentIndex] === null) {
    showToast("先选一个最像你的答案。");
    return;
  }

  if (state.currentIndex === questions.length - 1) {
    renderResult();
    return;
  }

  state.currentIndex += 1;
  saveState();
  renderQuestion();
}

function prevQuestion() {
  if (state.currentIndex === 0) {
    return;
  }
  state.currentIndex -= 1;
  saveState();
  renderQuestion();
}

function restart() {
  state.currentIndex = 0;
  state.answers = Array(questions.length).fill(null);
  saveState();
  updateStartButtonLabel();
  setActivePanel(elements.landing);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

loadState();
updateStartButtonLabel();

elements.startBtn.addEventListener("click", startFlow);
elements.nextBtn.addEventListener("click", nextQuestion);
elements.prevBtn.addEventListener("click", prevQuestion);
elements.restartBtn.addEventListener("click", restart);
