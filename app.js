const base = "../运营知识库/01_原始资料/楚哥ima/AI课、职场和运营";

const lessons = [
  {
    id: "day1-map",
    day: "day1",
    title: "第 1 天：先看懂 AI 课运营在干什么",
    badge: "业务地图",
    beginner: "你不是在整理资料，而是在帮助一门 C 端 AI 课完成获客、转化、交付和复购。",
    learn: "理解完整链路：内容/活动获客 -> 私域承接 -> 信任建立 -> 课程成交 -> 学习交付 -> 作业促活 -> 案例沉淀。",
    feynman: "请向新同事解释：AI 课运营为什么不是简单发通知，而是管理用户从陌生到学出结果的路径？",
    output: "画出一张自己的 AI 课运营链路图。",
    sources: ["楚哥AI课/第3期直播逐字稿", "楚哥1V1答疑", "职场和运营/运营资料/理论知识"]
  },
  {
    id: "day1-product",
    day: "day1",
    title: "第 1 天：把课程内容翻译成用户结果",
    badge: "产品理解",
    beginner: "用户买的不是 AI 工具，而是希望自己能写文案、做选题、搞增长、搭智能体、提升职业竞争力。",
    learn: "把第 3 期 6 讲理解成 6 个用户收益：提示词、AI 写作、爆款流量、用户增长、数字员工、人生增长系统。",
    feynman: "请用小白能懂的话解释：为什么“教 AI 工具”不如“帮用户拿结果”更适合卖课？",
    output: "写出 6 条课程卖点，每条都用“让你能够……”开头。",
    sources: ["楚哥AI课/第3期直播逐字稿", "楚哥AI课/2504AI基础课"]
  },
  {
    id: "day2-users",
    day: "day2",
    title: "第 2 天：从 1V1 答疑看懂真实用户",
    badge: "用户画像",
    beginner: "用户画像不是年龄、城市、职业标签，而是知道这个人为什么焦虑、为什么想买、为什么犹豫。",
    learn: "6 类真实用户：服饰电商、消费品运营、内容新媒体、运营转行、餐饮线上、电商行业运营。",
    feynman: "请解释：为什么做 AI 课转化前，要先看 1V1 学员答疑？",
    output: "做 6 张用户卡片：背景、痛点、购买动机、犹豫点、可承诺结果。",
    sources: ["楚哥1V1答疑"]
  },
  {
    id: "day2-pain",
    day: "day2",
    title: "第 2 天：把痛点变成内容选题",
    badge: "内容选题",
    beginner: "内容不是你想说什么，而是用户正在为什么问题焦虑，你用一个标题把他叫住。",
    learn: "把转行焦虑、涨薪、项目包装、AI 提效、行业内卷、不会落地，变成短视频/朋友圈/社群选题。",
    feynman: "请解释：什么叫“围绕用户痛点做内容”，并举一个 AI 课的选题例子。",
    output: "写出 20 个新手也能发的内容选题。",
    sources: ["楚哥1V1答疑", "职场和运营/运营资料/文案/100个爆款文案.pdf", "运营资料/理论知识/《朱佳航百万流量创作秘籍》.pdf"]
  },
  {
    id: "day3-ops",
    day: "day3",
    title: "第 3 天：补齐运营基本功",
    badge: "运营基础",
    beginner: "运营的基本语言是用户、渠道、内容、转化、留存、复购、数据复盘。",
    learn: "知道每个运营动作服务哪个指标：拉新、进群、咨询、报名、到课、作业、案例、转介绍。",
    feynman: "请用 AI 课程举例解释：什么是转化漏斗？",
    output: "写出一个最小运营数据表字段：内容数、线索数、进群数、咨询数、报名数、到课率、作业率、案例数。",
    sources: ["职场和运营/运营资料/理论知识/运营之光2.0.pdf", "从零开始做运营进阶篇.张亮.pdf", "增长黑客.pdf"]
  },
  {
    id: "day3-career",
    day: "day3",
    title: "第 3 天：理解职场叙事和学习动机",
    badge: "职场动机",
    beginner: "很多人不是因为喜欢 AI 才学，而是因为担心被替代、想转行、想涨薪、想抓住新机会。",
    learn: "职场资料第 01-07 节适合做“为什么现在要学 AI”的动机叙事，第 21-31 节适合做转行跳槽内容。",
    feynman: "请解释：为什么 AI 课内容要讲职场趋势，而不只是讲工具教程？",
    output: "写一段 200 字的课程开场动机文案。",
    sources: ["职场和运营/职场资料/第01-07节", "职场资料/第21-31节"]
  },
  {
    id: "day4-conversion",
    day: "day4",
    title: "第 4 天：学会基础转化和异议处理",
    badge: "成交转化",
    beginner: "成交不是逼用户买，而是回答他的担心：我有没有时间、学不学得会、能不能用上、值不值得。",
    learn: "常见异议：没时间、怕学不会、觉得贵、担心 AI 变化快、不是运营专业、没有业务场景。",
    feynman: "请解释：当用户说“我怕学不会”时，为什么不能只说“课程很简单”？",
    output: "写出 10 条常见异议及回应。",
    sources: ["运营资料/理论知识/贝琳达老师原创10000字成交秘籍.pdf", "润宇《微信个体创业指南3.0》.pdf", "清风《9月14日直播复盘（2120人）》.pdf"]
  },
  {
    id: "day4-delivery",
    day: "day4",
    title: "第 4 天：把听课变成交付结果",
    badge: "社群交付",
    beginner: "交付不是把课发完，而是让学员真的做出作业、得到反馈、形成一个小成果。",
    learn: "课前预习、直播提醒、课后作业、优秀作业展示、未交提醒、周末复盘，是课程运营的交付骨架。",
    feynman: "请解释：为什么作业打卡是 C 端 AI 课很关键的运营动作？",
    output: "写出一节 AI 课的课后作业和社群提醒话术。",
    sources: ["楚哥AI课/逐字稿", "楚哥AI课/2504AI基础课"]
  },
  {
    id: "day5-workflow",
    day: "day5",
    title: "第 5 天：把资料变成你的工作资产",
    badge: "作战台",
    beginner: "资料本身不会帮你涨能力，只有变成用户画像库、话术库、选题库、SOP 和复盘模板，才会帮你工作变好。",
    learn: "把文件夹里的资料沉淀成 5 个资产：用户画像、课程卖点、内容选题、异议处理、社群 SOP。",
    feynman: "请解释：为什么运营新人不能只做读书笔记，而要做可复用的工作资产？",
    output: "列出你本周要新建的 5 个工作文档。",
    sources: ["楚哥1V1答疑", "楚哥AI课", "职场和运营/运营资料"]
  }
];

const sources = [
  { title: "楚哥AI课", type: "课程产品", count: "约 40 个文件", use: "理解课程产品、课程交付、作业设计和卖点提炼", path: `${base}/楚哥AI课`, keywords: "AI课 课程 提示词 写作 爆款 用户运营 智能体 基础课" },
  { title: "第1期直播逐字稿", type: "课程版本", count: "课件/逐字稿/图片", use: "看早期课程定位、课件讲法、逐字稿表达", path: `${base}/楚哥AI课/第1期直播逐字稿`, keywords: "第1期 逐字稿 课件 AI时代 职场新范式" },
  { title: "第2期直播逐字稿", type: "课程版本", count: "6 个 PDF", use: "对比课程主题和讲法变化", path: `${base}/楚哥AI课/第2期直播逐字稿`, keywords: "第2期 P1 P2 P3 P4 P5 P6" },
  { title: "第3期直播逐字稿", type: "课程主线", count: "6 个 PDF", use: "优先学习版本：元提示词、AI写作、爆款流量、用户增长、AI军团、人生增长系统", path: `${base}/楚哥AI课/第3期直播逐字稿`, keywords: "第3期 元提示词 AI写作 爆款流量 用户运营 数字员工 人生增长" },
  { title: "2504AI基础课", type: "新手入门", count: "14 个 DOC", use: "适合新手补课：AI入门、DeepSeek、职场提效、文案、销售、选题、内容创作", path: `${base}/楚哥AI课/2504AI基础课`, keywords: "基础课 AI入门 DS DeepSeek 职场提效 文案 销售 爆款选题 内容创作" },
  { title: "楚哥1V1答疑", type: "真实用户", count: "6 篇 Markdown", use: "建立用户画像、痛点、购买动机、异议和案例库", path: `${base}/楚哥1V1答疑`, keywords: "1V1 用户画像 痛点 服饰 电商 消费品 内容 餐饮 转行" },
  { title: "职场资料", type: "学习动机", count: "44 个 PDF", use: "支撑 AI 替代、职业转型、涨薪跳槽、影响力、副业创业等内容主题", path: `${base}/职场和运营/职场资料`, keywords: "职场 AI替代 转型 跳槽 简历 面试 谈薪 副业 创业" },
  { title: "运营资料/文案", type: "内容获客", count: "1 个 PDF", use: "拆解爆款文案和内容表达", path: `${base}/职场和运营/运营资料/文案`, keywords: "文案 爆款 内容 标题" },
  { title: "运营资料/理论知识", type: "运营方法", count: "34 个 PDF", use: "运营基本功、个人品牌、直播、私域、成交、增长、电商、知识付费", path: `${base}/职场和运营/运营资料/理论知识`, keywords: "运营 增长 私域 成交 直播 IP 知识付费 电商" }
];

const quizBank = [
  { q: "新手学这个文件夹，最先应该理解什么？", options: ["AI课运营的完整业务链路", "所有 PDF 的页数", "先背工具名称"], answer: 0, explain: "先有业务地图，资料才知道放在哪里用。" },
  { q: "1V1 答疑最适合用来做什么？", options: ["用户画像和痛点库", "替代课程大纲", "当作排版素材"], answer: 0, explain: "1V1 是最接近真实用户需求的资料。" },
  { q: "课程卖点更适合怎么表达？", options: ["让用户获得具体结果", "我们资料很多", "老师讲了很多工具"], answer: 0, explain: "用户买的是结果感，不是工具列表。" },
  { q: "运营基础里的转化漏斗是指什么？", options: ["用户从看到内容到报名付费的路径", "一个漂亮图形", "只统计阅读量"], answer: 0, explain: "漏斗帮助你定位哪个环节弱，应该做什么动作。" },
  { q: "为什么要做课后作业？", options: ["让听懂变成做出来", "让群里更热闹", "让资料显得更多"], answer: 0, explain: "作业是交付结果和案例沉淀的关键抓手。" },
  { q: "费曼复述不合格最常见的问题是什么？", options: ["只有术语，没有例子和业务场景", "字数太短", "写得太朴素"], answer: 0, explain: "小白听不懂的解释，往往只是把术语换了个顺序。" }
];

const state = {
  done: JSON.parse(localStorage.getItem("beginnerDone") || "[]"),
  notes: JSON.parse(localStorage.getItem("beginnerNotes") || "[]")
};

const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));

function persist() {
  localStorage.setItem("beginnerDone", JSON.stringify(state.done));
  localStorage.setItem("beginnerNotes", JSON.stringify(state.notes));
  renderProgress();
}

function renderProgress() {
  const pct = Math.round(state.done.length / lessons.length * 100);
  $("#progressText").textContent = `${pct}%`;
  $("#progressBar").style.width = `${pct}%`;
}

function switchView(id) {
  $$(".view").forEach(v => v.classList.toggle("active", v.id === id));
  $$(".nav").forEach(b => b.classList.toggle("active", b.dataset.view === id));
}

function renderStarter() {
  $("#starterCards").innerHTML = [lessons[0], lessons[1], lessons[2]].map(item => `
    <article class="todayCard">
      <strong>${item.title}</strong>
      <p>${item.beginner}</p>
      <div class="moduleActions"><button class="secondary practiceJump" data-id="${item.id}">开始讲明白</button></div>
    </article>
  `).join("");
}

function renderLessons(filter = "all") {
  const list = filter === "all" ? lessons : lessons.filter(l => l.day === filter);
  $("#lessonList").innerHTML = list.map(item => {
    const done = state.done.includes(item.id);
    return `
      <article class="moduleCard">
        <div class="moduleTop">
          <div>
            <span class="badge">${item.badge}</span>
            <h3>${item.title}</h3>
          </div>
          <span class="badge">${done ? "已完成" : "未完成"}</span>
        </div>
        <p><strong>小白解释：</strong>${item.beginner}</p>
        <p><strong>你要学会：</strong>${item.learn}</p>
        <p><strong>产出物：</strong>${item.output}</p>
        <div class="pillRow">${item.sources.map(s => `<span class="pill">${s}</span>`).join("")}</div>
        <div class="moduleActions">
          <button class="practiceJump" data-id="${item.id}">做费曼复述</button>
          <button class="secondary toggleDone" data-id="${item.id}">${done ? "取消完成" : "标记完成"}</button>
        </div>
      </article>
    `;
  }).join("");
}

function renderSelect() {
  $("#lessonSelect").innerHTML = lessons.map(l => `<option value="${l.id}">${l.title}</option>`).join("");
  renderBrief(lessons[0].id);
}

function renderBrief(id) {
  const item = lessons.find(l => l.id === id);
  $("#lessonBrief").innerHTML = `
    <strong>${item.title}</strong>
    <p>${item.feynman}</p>
    <p><strong>回看资料：</strong>${item.sources.join("、")}</p>
    <p><strong>完成标准：</strong>${item.output}</p>
  `;
}

function diagnose(text) {
  const t = text.trim();
  if (!t) return { cls: "empty", html: "先写一版解释，再检查。" };
  const misses = [];
  if (t.length < 80) misses.push("太短了。至少讲清楚：是什么、为什么重要、怎么用。");
  if (!/比如|例如|举例|假设|拿.*来说/.test(t)) misses.push("缺一个具体例子。请放进 AI 课、学员、内容、社群或转化场景。");
  if (!/用户|学员|课程|运营|内容|转化|社群|作业|AI/.test(t)) misses.push("还没有贴近这个文件夹的业务场景。");
  if (/[A-Za-z]{4,}|KPI|SOP|GMV|ROI|AIGC/.test(t) && !/意思是|也就是|说白了/.test(t)) misses.push("用了术语，但没有翻译成小白能懂的话。");
  if (!/所以|因为|为了|关键|本质|目的是/.test(t)) misses.push("因果关系不够清楚。请说明为什么这件事重要。");
  if (!misses.length) return { cls: "good", html: "这版已经符合费曼标准：小白能懂、有业务场景、有因果。下一步把它改成 60 秒口播。" };
  return { cls: "warn", html: `<strong>补这几处会更清楚：</strong><ul>${misses.map(m => `<li>${m}</li>`).join("")}</ul>` };
}

function renderQuiz() {
  const list = quizBank.sort(() => Math.random() - .5).slice(0, 5);
  $("#quizList").innerHTML = list.map((item, i) => `
    <article class="quizCard" data-answer="${item.answer}">
      <h3>${i + 1}. ${item.q}</h3>
      <div class="quizOptions">${item.options.map((op, idx) => `<button data-index="${idx}">${op}</button>`).join("")}</div>
      <p class="quizExplain" hidden>${item.explain}</p>
    </article>
  `).join("");
}

function renderSources(q = "") {
  const query = q.trim().toLowerCase();
  const list = sources.filter(s => !query || `${s.title} ${s.type} ${s.use} ${s.keywords}`.toLowerCase().includes(query));
  $("#sourceList").innerHTML = list.map(s => `
    <article class="sourceCard">
      <div class="moduleTop">
        <h3>${s.title}</h3>
        <span class="badge">${s.type}</span>
      </div>
      <div class="sourceMeta">
        <span class="pill">${s.count}</span>
        <span class="pill">${s.use}</span>
      </div>
      <p><strong>本地资料路径：</strong>${s.path}</p>
    </article>
  `).join("") || `<article class="sourceCard"><p>没有找到匹配资料。</p></article>`;
}

function renderNotes() {
  if (!state.notes.length) {
    $("#noteList").innerHTML = `<article class="noteCard"><p>还没有学习记录。先去“费曼练习”讲明白一个概念。</p></article>`;
    return;
  }
  $("#noteList").innerHTML = state.notes.map((n, i) => `
    <article class="noteCard">
      <div class="moduleTop">
        <h3>${n.title}</h3>
        <button class="ghost deleteNote" data-index="${i}">删除</button>
      </div>
      <p>${n.time}</p>
      <pre>${n.text}</pre>
    </article>
  `).join("");
}

function bind() {
  $$(".nav").forEach(b => b.addEventListener("click", () => switchView(b.dataset.view)));
  $("#roadmapFilter").addEventListener("change", e => renderLessons(e.target.value));
  $("#lessonSelect").addEventListener("change", e => renderBrief(e.target.value));
  $("#checkExplain").addEventListener("click", () => {
    const result = diagnose($("#explainInput").value);
    $("#diagnosis").className = `diagnosis ${result.cls}`;
    $("#diagnosis").innerHTML = result.html;
  });
  $("#saveExplain").addEventListener("click", () => {
    const text = $("#explainInput").value.trim();
    if (!text) return;
    const lesson = lessons.find(l => l.id === $("#lessonSelect").value);
    state.notes.unshift({ title: lesson.title, text, time: new Date().toLocaleString("zh-CN") });
    if (!state.done.includes(lesson.id)) state.done.push(lesson.id);
    $("#explainInput").value = "";
    $("#diagnosis").className = "diagnosis good";
    $("#diagnosis").textContent = "已保存。你已经把一个知识点从“看过”推进到“讲过”。";
    persist();
    renderLessons($("#roadmapFilter").value);
    renderNotes();
  });
  $("#newQuiz").addEventListener("click", renderQuiz);
  $("#sourceSearch").addEventListener("input", e => renderSources(e.target.value));
  $("#resetProgress").addEventListener("click", () => {
    if (!confirm("确认重置这个网站的本地学习进度吗？")) return;
    state.done = [];
    state.notes = [];
    persist();
    renderLessons();
    renderNotes();
  });
  $("#exportNotes").addEventListener("click", () => {
    const body = state.notes.map(n => `# ${n.title}\n${n.time}\n\n${n.text}`).join("\n\n---\n\n") || "暂无学习记录";
    const blob = new Blob([body], { type: "text/plain;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "AI课职场运营费曼学习记录.txt";
    a.click();
    URL.revokeObjectURL(a.href);
  });
  document.body.addEventListener("click", e => {
    const jump = e.target.closest(".practiceJump");
    const toggle = e.target.closest(".toggleDone");
    const option = e.target.closest(".quizOptions button");
    const del = e.target.closest(".deleteNote");
    if (jump) {
      $("#lessonSelect").value = jump.dataset.id;
      renderBrief(jump.dataset.id);
      switchView("practice");
    }
    if (toggle) {
      const id = toggle.dataset.id;
      state.done = state.done.includes(id) ? state.done.filter(x => x !== id) : [...state.done, id];
      persist();
      renderLessons($("#roadmapFilter").value);
    }
    if (option) {
      const card = option.closest(".quizCard");
      const answer = Number(card.dataset.answer);
      card.querySelectorAll("button").forEach(btn => {
        const index = Number(btn.dataset.index);
        btn.classList.toggle("correct", index === answer);
        btn.classList.toggle("wrong", btn === option && index !== answer);
      });
      card.querySelector(".quizExplain").hidden = false;
    }
    if (del) {
      state.notes.splice(Number(del.dataset.index), 1);
      persist();
      renderNotes();
    }
  });
}

function init() {
  renderProgress();
  renderStarter();
  renderLessons();
  renderSelect();
  renderQuiz();
  renderSources();
  renderNotes();
  bind();
}

init();
