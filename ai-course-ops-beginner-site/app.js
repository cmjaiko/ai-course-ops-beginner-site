const courses = [
  {
    id: "map",
    phase: "第 1 阶段",
    title: "看懂 AI 课运营链路",
    desc: "从内容获客到社群交付，先建立完整业务地图。",
    lessons: ["业务链路", "课程卖点", "学习目标"],
    output: "画出 AI 课运营链路图"
  },
  {
    id: "users",
    phase: "第 2 阶段",
    title: "看懂真实用户",
    desc: "从 1V1 答疑提炼用户画像、痛点、购买动机和异议。",
    lessons: ["用户画像", "痛点标签", "异议处理"],
    output: "做 6 张用户画像卡"
  },
  {
    id: "content",
    phase: "第 3 阶段",
    title: "把痛点变成内容",
    desc: "将转行焦虑、涨薪、AI 提效、项目包装变成内容选题。",
    lessons: ["爆款选题", "朋友圈文案", "短视频脚本"],
    output: "写 20 个内容选题"
  },
  {
    id: "conversion",
    phase: "第 4 阶段",
    title: "学会成交转化",
    desc: "让用户相信现在值得学，并回答时间、价格、结果担忧。",
    lessons: ["信任建立", "销售话术", "私域承接"],
    output: "整理 10 条异议回应"
  },
  {
    id: "delivery",
    phase: "第 5 阶段",
    title: "把听课变成交付结果",
    desc: "用课前预习、作业打卡、优秀案例和复盘推动学员做出来。",
    lessons: ["社群 SOP", "作业设计", "案例沉淀"],
    output: "写一节课的交付 SOP"
  }
];

const cards = [
  {
    cat: "课程产品",
    title: "AI 课卖的不是工具",
    front: "用户为什么不只是买 AI 工具？",
    back: "用户买的是结果：写出文案、拆出选题、提升效率、做出业务增长、获得职业竞争力。工具只是路径，结果才是购买理由。"
  },
  {
    cat: "用户洞察",
    title: "用户画像",
    front: "用户画像到底是什么？",
    back: "不是年龄城市职业标签，而是知道这个人为什么焦虑、为什么想买、为什么犹豫、用什么案例能打动他。"
  },
  {
    cat: "运营基础",
    title: "转化漏斗",
    front: "什么是 AI 课的转化漏斗？",
    back: "用户从看到内容、进群、咨询、听直播、报名、到课、交作业、形成案例的路径。漏斗能帮你定位哪一环最弱。"
  },
  {
    cat: "内容获客",
    title: "痛点选题",
    front: "什么叫围绕痛点做内容？",
    back: "不要先问我想说什么，而是问用户现在最焦虑什么。比如“转行运营没经验怎么办”“AI 课学不会怎么办”。"
  },
  {
    cat: "成交转化",
    title: "异议处理",
    front: "用户说怕学不会，怎么回应？",
    back: "不能只说课程简单。要先共情，再说明学习路径、作业反馈、案例证明和最低行动门槛。"
  },
  {
    cat: "社群交付",
    title: "作业打卡",
    front: "为什么作业打卡重要？",
    back: "听懂不等于会了。作业把知识变成结果，也能沉淀案例、提升完课率和转介绍素材。"
  },
  {
    cat: "职场叙事",
    title: "学习动机",
    front: "为什么 AI 课要讲职场趋势？",
    back: "很多学员不是因为喜欢 AI 才学，而是担心被替代、想转行、想涨薪。职场叙事负责激发行动动机。"
  },
  {
    cat: "工作资产",
    title: "运营作战台",
    front: "资料怎么变成能力？",
    back: "资料只有沉淀成用户画像库、课程卖点库、内容选题库、话术库、社群 SOP，才会变成可复用能力。"
  }
];

const questions = [
  {
    id: "q1",
    title: "AI 课运营链路",
    prompt: "请用 100 字解释：AI 课运营为什么不是简单发通知？",
    ref: "AI 课运营是在管理用户从陌生到付费、从付费到学出结果的全过程。发通知只是动作之一，更重要的是让用户看见价值、建立信任、完成报名、坚持学习、交出作业，最后形成案例和转介绍。"
  },
  {
    id: "q2",
    title: "课程卖点",
    prompt: "请解释：为什么课程卖点要从“工具”改成“结果”？",
    ref: "用户不为工具名付费，而为自己的结果付费。比如他想提高文案效率、做出爆款选题、搭建智能体、提升求职竞争力。工具只是实现结果的手段，卖点必须翻译成用户能感知的收益。"
  },
  {
    id: "q3",
    title: "用户画像",
    prompt: "请解释：为什么 1V1 答疑比泛泛方法论更适合做用户洞察？",
    ref: "1V1 答疑里有真实用户的背景、困惑、犹豫和表达方式。它能告诉我们用户为什么买、怕什么、想要什么结果。方法论告诉你怎么做，1V1 告诉你该对谁、在什么场景下做。"
  },
  {
    id: "q4",
    title: "内容获客",
    prompt: "请用一个例子解释：什么叫把痛点变成内容选题？",
    ref: "比如用户痛点是“转行运营没经验，不知道怎么入门”。内容选题可以写成“零经验转运营，先别学工具，先搞懂这 5 个运营动作”。这比泛泛写“AI 很重要”更能抓住目标用户。"
  },
  {
    id: "q5",
    title: "社群交付",
    prompt: "请解释：为什么作业打卡是课程运营的核心动作？",
    ref: "作业打卡能把听懂变成做出来。它让学员获得小成果，也让运营知道学员卡在哪里。优秀作业还能变成案例，反过来用于社群激励、销售转化和后续宣传。"
  }
];

const prompts = [
  {
    title: "用户画像提炼提示词",
    tag: "用户洞察",
    body: "请根据以下学员咨询记录，提炼用户画像。输出：1. 背景；2. 当前痛点；3. 购买动机；4. 主要犹豫；5. 最适合打动他的课程卖点；6. 可用于内容选题的原话表达。"
  },
  {
    title: "课程卖点翻译提示词",
    tag: "产品包装",
    body: "请把以下课程大纲翻译成面向 C 端用户的结果型卖点。要求每条都用“让你能够……”开头，并标注适合的用户类型、对应痛点和可交付作业。"
  },
  {
    title: "痛点选题生成提示词",
    tag: "内容获客",
    body: "请基于以下用户痛点，生成 20 个短视频/朋友圈选题。要求：标题口语化，有冲突感，不制造过度焦虑，标注服务的漏斗环节：拉新、信任、转化或促活。"
  },
  {
    title: "异议处理提示词",
    tag: "成交转化",
    body: "请针对用户异议“{填入异议}”，生成 3 种回应：共情型、案例型、行动承诺型。要求语气自然，不夸大承诺，最终引导用户做一个低门槛下一步动作。"
  },
  {
    title: "课后作业设计提示词",
    tag: "社群交付",
    body: "请基于本节课主题，设计一个 20 分钟内能完成的课后作业。输出：作业目标、提交格式、优秀标准、社群提醒话术、未提交学员的私聊提醒。"
  },
  {
    title: "费曼复述检查提示词",
    tag: "学习复盘",
    body: "请检查我的解释是否符合费曼学习法。标准：小白能懂、没有术语堆砌、有具体例子、能说清楚为什么重要、能落到 AI 课运营场景。请指出 3 个可改进点。"
  }
];

const cases = [
  {
    title: "运营转行新手",
    tag: "入门用户",
    pain: "不懂运营岗位，也不知道 AI 课能帮自己做什么。",
    insight: "先给业务地图，再给低门槛作业，降低学习焦虑。",
    action: "用“5 天入门路线”承接，而不是直接丢工具清单。"
  },
  {
    title: "服饰电商运营",
    tag: "涨薪转型",
    pain: "做过很多模块，但经历散，市场价值表达不清。",
    insight: "把经历翻译成内容、私域、转化、用户生命周期能力。",
    action: "用 AI 做项目复盘和简历项目封装。"
  },
  {
    title: "内容新媒体运营",
    tag: "内容提效",
    pain: "会做内容，但选题和文案不稳定，缺少可复制方法。",
    insight: "AI 课卖点应强调爆款拆解、文案生成、内容工作流。",
    action: "用痛点选题库和文案提示词提升产出稳定性。"
  },
  {
    title: "餐饮线上运营",
    tag: "传统行业",
    pain: "懂线下门店，但线上内容、同城、私域提效不足。",
    insight: "AI 的价值是把传统经验变成内容、活动和复盘流程。",
    action: "用 AI 做活动方案、社群话术和复盘模板。"
  },
  {
    title: "电商行业运营",
    tag: "项目包装",
    pain: "有平台经验，但身份低、表达浅，难以涨薪。",
    insight: "不是包装身份，而是讲清楚业务判断和项目结果。",
    action: "按背景、问题、策略、动作、结果重写项目。"
  },
  {
    title: "消费品产品/运营",
    tag: "业务操盘",
    pain: "想把产品、用户、增长经验重新定价。",
    insight: "AI 应作为业务放大器，不是单独技能标签。",
    action: "用 AI 做用户洞察、竞品分析、活动复盘和话术生成。"
  }
];

const state = {
  mastered: JSON.parse(localStorage.getItem("mastered") || "[]"),
  answers: JSON.parse(localStorage.getItem("answers") || "{}"),
  currentQuestion: "q1"
};

const $ = (s) => document.querySelector(s);
const $$ = (s) => Array.from(document.querySelectorAll(s));

function save() {
  localStorage.setItem("mastered", JSON.stringify(state.mastered));
  localStorage.setItem("answers", JSON.stringify(state.answers));
  renderProgress();
}

function renderProgress() {
  const total = cards.length + questions.length;
  const pct = Math.round((state.mastered.length / total) * 100);
  $("#progressText").textContent = `${pct}%`;
  $("#progressBar").style.width = `${pct}%`;
}

function renderCourses() {
  $("#coursePath").innerHTML = courses.map((course, index) => `
    <article class="courseModule">
      <div class="moduleBadge">${course.phase}</div>
      <h3>${course.title}</h3>
      <p>${course.desc}</p>
      <div class="pillRow">${course.lessons.map(item => `<span class="pill">${item}</span>`).join("")}</div>
      <p><strong>产出：</strong>${course.output}</p>
      ${index < courses.length - 1 ? '<div class="pathArrow">↓</div>' : ''}
    </article>
  `).join("");
}

function renderCardFilters() {
  const cats = ["全部", ...new Set(cards.map(card => card.cat))];
  $("#cardFilters").innerHTML = cats.map((cat, index) => `<button class="filterBtn ${index === 0 ? "active" : ""}" data-cat="${cat}">${cat}</button>`).join("");
}

function renderCards(cat = "全部") {
  const list = cat === "全部" ? cards : cards.filter(card => card.cat === cat);
  $("#flashcards").innerHTML = list.map((card, index) => {
    const id = `card-${card.title}`;
    const done = state.mastered.includes(id);
    return `
      <article class="flipCard ${done ? "mastered" : ""}" data-id="${id}">
        <div class="flipInner">
          <div class="flipFront">
            <span class="badge">${card.cat}</span>
            <h3>${card.front}</h3>
            <p>点击翻面</p>
          </div>
          <div class="flipBack">
            <span class="badge">${card.title}</span>
            <p>${card.back}</p>
            <button class="secondary markCard" data-id="${id}">${done ? "取消掌握" : "标记掌握"}</button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function renderQuestions() {
  $("#questionList").innerHTML = questions.map(q => `
    <button class="qButton ${state.currentQuestion === q.id ? "active" : ""}" data-id="${q.id}">${q.title}</button>
  `).join("");
  renderQuestion();
}

function renderQuestion() {
  const q = questions.find(item => item.id === state.currentQuestion);
  $("#questionBrief").innerHTML = `<strong>${q.title}</strong><p>${q.prompt}</p>`;
  $("#answerInput").value = state.answers[q.id] || "";
  $("#referenceBox").className = "diagnosis empty";
  $("#referenceBox").innerHTML = "写完后点击“对照参考答案”。";
}

function renderPrompts() {
  $("#promptGrid").innerHTML = prompts.map((item, index) => `
    <article class="promptCard">
      <div class="moduleTop">
        <h3>${item.title}</h3>
        <span class="badge">${item.tag}</span>
      </div>
      <pre id="prompt-${index}">${item.body}</pre>
      <button class="secondary copyPrompt" data-id="prompt-${index}">复制提示词</button>
    </article>
  `).join("");
}

function renderCases() {
  $("#caseGrid").innerHTML = cases.map(item => `
    <article class="caseCard">
      <span class="badge">${item.tag}</span>
      <h3>${item.title}</h3>
      <p><strong>痛点：</strong>${item.pain}</p>
      <p><strong>洞察：</strong>${item.insight}</p>
      <p><strong>运营动作：</strong>${item.action}</p>
    </article>
  `).join("");
}

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

function showToast(text) {
  const toast = $("#toast");
  toast.textContent = text;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 1800);
}

function bind() {
  document.body.addEventListener("click", async (event) => {
    const scroll = event.target.closest("[data-scroll]");
    const filter = event.target.closest(".filterBtn");
    const flip = event.target.closest(".flipCard");
    const mark = event.target.closest(".markCard");
    const qButton = event.target.closest(".qButton");
    const copy = event.target.closest(".copyPrompt");

    if (scroll) scrollToSection(scroll.dataset.scroll);

    if (filter) {
      $$(".filterBtn").forEach(btn => btn.classList.remove("active"));
      filter.classList.add("active");
      renderCards(filter.dataset.cat);
    }

    if (flip && !event.target.closest("button")) {
      flip.classList.toggle("flipped");
    }

    if (mark) {
      const id = mark.dataset.id;
      state.mastered = state.mastered.includes(id)
        ? state.mastered.filter(item => item !== id)
        : [...state.mastered, id];
      save();
      renderCards($(".filterBtn.active")?.dataset.cat || "全部");
    }

    if (qButton) {
      state.currentQuestion = qButton.dataset.id;
      renderQuestions();
    }

    if (copy) {
      const text = document.getElementById(copy.dataset.id).textContent;
      await navigator.clipboard.writeText(text);
      showToast("提示词已复制");
    }
  });

  $("#showReference").addEventListener("click", () => {
    const q = questions.find(item => item.id === state.currentQuestion);
    const answer = $("#answerInput").value.trim();
    if (!answer) {
      $("#referenceBox").className = "diagnosis warn";
      $("#referenceBox").innerHTML = "先写一版自己的解释，再看参考答案。费曼法的关键是先暴露自己的理解。";
      return;
    }
    state.answers[q.id] = answer;
    save();
    $("#referenceBox").className = "diagnosis good";
    $("#referenceBox").innerHTML = `<strong>参考答案：</strong><p>${q.ref}</p>`;
  });

  $("#saveAnswer").addEventListener("click", () => {
    const q = questions.find(item => item.id === state.currentQuestion);
    const text = $("#answerInput").value.trim();
    if (!text) return;
    state.answers[q.id] = text;
    const id = `question-${q.id}`;
    if (!state.mastered.includes(id)) state.mastered.push(id);
    save();
    showToast("已保存并标记掌握");
  });

  $("#clearAnswer").addEventListener("click", () => {
    $("#answerInput").value = "";
    $("#referenceBox").className = "diagnosis empty";
    $("#referenceBox").innerHTML = "写完后点击“对照参考答案”。";
  });
}

function init() {
  renderProgress();
  renderCourses();
  renderCardFilters();
  renderCards();
  renderQuestions();
  renderPrompts();
  renderCases();
  bind();
}

init();
