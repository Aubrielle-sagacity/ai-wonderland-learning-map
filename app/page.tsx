"use client";

import type { ChangeEvent } from "react";
import { useEffect, useMemo, useRef, useState } from "react";

export const dynamic = "force-static";

type ElementType = "fire" | "water";
type Mood = "guard" | "happy" | "sleepy" | "sleeping" | "surprised" | "shy" | "drinking" | "reading";
type View = "welcome" | "map" | "world" | "archive";
type OutfitTheme = "forest" | "crystal" | "machine" | "star" | "island" | "cloud";

type Profile = {
  name: string;
  element: ElementType;
  createdAt: string;
  lastVisit: string;
};

type TaskItem = {
  id: string;
  title: string;
  hours: number;
};

type Resource = {
  title: string;
  url: string;
  language: string;
};

type Week = {
  id: string;
  title: string;
  subtitle: string;
  tasks: TaskItem[];
  resource?: Resource;
};

type World = {
  id: string;
  month: number;
  title: string;
  kicker: string;
  description: string;
  icon: string;
  theme: OutfitTheme;
  outfit: string;
  outfitName: string;
  software: string[];
  weeks: Week[];
};

type AppState = {
  worlds: World[];
  completedTasks: string[];
  skippedWorlds: string[];
  completedWorlds: string[];
  prepDone: Record<string, string[]>;
  reflections: Record<string, string>;
};

type NoteRecord = {
  id: string;
  worldId: string;
  weekId: string;
  title: string;
  type: "image" | "link";
  url?: string;
  imageData?: string;
  createdAt: string;
};

const AI_FOR_EVERYONE = "https://www.bilibili.com/video/BV1yC4y127uj/";
const CS50P = "https://www.bilibili.com/video/BV1vw4m1o7t6/";
const DATA_SCIENCE = "https://www.bilibili.com/video/BV1YZ4y1B7kT/";
const CS50_SQL = "https://www.bilibili.com/video/BV1EK411x7TP/";
const MACHINE_LEARNING = "https://www.bilibili.com/video/BV1M59JYCEYN/";
const PROMPT_ENGINEERING = "https://www.bilibili.com/video/BV1Ch4ne4ESi/";
const DATA_ANALYTICS_PROJECT = "https://www.bilibili.com/video/BV1Y1421C7cc/";
const PYTHON_FINANCIAL_ANALYSIS = "https://www.bilibili.com/video/BV1yh411d7TL/";
const LANGCHAIN_APPLICATIONS = "https://www.bilibili.com/video/BV1EJ4m1V7GJ/";
const APPLIED_MACHINE_LEARNING = "https://www.bilibili.com/video/BV1fv411v7qK/";

const DEFAULT_WORLDS: World[] = [
  {
    id: "forest",
    month: 1,
    title: "萤火启程森林",
    kicker: "从看懂 AI，到写出第一段 Python",
    description: "先建立不焦虑的 AI 全局认识，再用 Python 基础语法打开第一扇技术之门。",
    icon: "🌲",
    theme: "forest",
    outfit: "🍃",
    outfitName: "树叶斗篷",
    software: ["确认电脑可以打开 Jupyter Notebook 或 VS Code", "准备一个用于整理课程资料的文件夹"],
    weeks: [
      {
        id: "forest-w1",
        title: "第1周 · 看见 AI 的全貌",
        subtitle: "AI、机器学习和数据科学分别是什么",
        resource: { title: "AI for Everyone（中英字幕）", url: AI_FOR_EVERYONE, language: "英文原声 · 中文字幕" },
        tasks: [
          { id: "f1-a", title: "观看课程第1周：AI 能做什么", hours: 2.5 },
          { id: "f1-b", title: "整理 AI、机器学习、深度学习概念卡", hours: 2 },
          { id: "f1-c", title: "用自己的专业写出 3 个 AI 应用场景", hours: 3 },
          { id: "f1-d", title: "完成本周复盘并上传笔记", hours: 2.5 },
        ],
      },
      {
        id: "forest-w2",
        title: "第2周 · Python 初次施法",
        subtitle: "变量、数据类型、条件与输入输出",
        resource: { title: "Harvard CS50P（4K中英字幕）", url: CS50P, language: "英文原声 · 中文字幕" },
        tasks: [
          { id: "f2-a", title: "学习变量、字符串、数字与输入输出", hours: 3 },
          { id: "f2-b", title: "学习条件判断与异常提示", hours: 3 },
          { id: "f2-c", title: "完成 5 道基础练习", hours: 4 },
          { id: "f2-d", title: "制作一个简易消费分类脚本", hours: 3 },
        ],
      },
      {
        id: "forest-w3",
        title: "第3周 · 收集数据果实",
        subtitle: "循环、函数、列表与字典",
        resource: { title: "Harvard CS50P（4K中英字幕）", url: CS50P, language: "英文原声 · 中文字幕" },
        tasks: [
          { id: "f3-a", title: "学习循环和函数", hours: 3.5 },
          { id: "f3-b", title: "学习列表、字典与常用操作", hours: 3.5 },
          { id: "f3-c", title: "完成数据整理练习", hours: 3 },
          { id: "f3-d", title: "重写并解释一段 AI 生成的代码", hours: 3 },
        ],
      },
      {
        id: "forest-w4",
        title: "第4周 · 点亮第一座营地",
        subtitle: "综合练习与第一个迷你项目",
        resource: { title: "Harvard CS50P（4K中英字幕）", url: CS50P, language: "英文原声 · 中文字幕" },
        tasks: [
          { id: "f4-a", title: "复习 Python 基础语法", hours: 2.5 },
          { id: "f4-b", title: "制作个人学习时间统计器", hours: 5 },
          { id: "f4-c", title: "让 AI 帮你审查并改进代码", hours: 2.5 },
          { id: "f4-d", title: "整理项目说明与月度笔记", hours: 3 },
        ],
      },
    ],
  },
  {
    id: "crystal",
    month: 2,
    title: "水晶矿谷",
    kicker: "让杂乱数据变成清晰答案",
    description: "学习 Pandas、可视化与 SQL，开始独立完成一份结构清晰的数据分析。",
    icon: "💎",
    theme: "crystal",
    outfit: "⛑️",
    outfitName: "探险头灯",
    software: ["确认 Jupyter Notebook 可以正常运行", "准备一个 CSV 示例文件", "确认可以使用 SQLite 或在线 SQL 练习环境"],
    weeks: [
      {
        id: "crystal-w1",
        title: "第1周 · 打开数据矿箱",
        subtitle: "NumPy、Pandas 与表格读取",
        resource: { title: "freeCodeCamp Data Science（中英字幕）", url: DATA_SCIENCE, language: "英文原声 · 中文字幕" },
        tasks: [
          { id: "c1-a", title: "学习 Series、DataFrame 与读取 CSV", hours: 4 },
          { id: "c1-b", title: "完成筛选、排序和缺失值练习", hours: 4 },
          { id: "c1-c", title: "分析一份个人消费样例数据", hours: 4 },
        ],
      },
      {
        id: "crystal-w2",
        title: "第2周 · 绘制水晶图谱",
        subtitle: "分组统计与数据可视化",
        resource: { title: "freeCodeCamp Data Science（中英字幕）", url: DATA_SCIENCE, language: "英文原声 · 中文字幕" },
        tasks: [
          { id: "c2-a", title: "学习 groupby、聚合与透视思路", hours: 4 },
          { id: "c2-b", title: "制作柱状图、折线图和分布图", hours: 4 },
          { id: "c2-c", title: "完成一页数据洞察小报告", hours: 4.5 },
        ],
      },
      {
        id: "crystal-w3",
        title: "第3周 · 进入 SQL 矿道",
        subtitle: "查询、筛选、分组与聚合",
        resource: { title: "Harvard CS50 SQL（中英字幕）", url: CS50_SQL, language: "英文原声 · 中文字幕" },
        tasks: [
          { id: "c3-a", title: "学习 SELECT、WHERE 和 ORDER BY", hours: 3.5 },
          { id: "c3-b", title: "学习 GROUP BY 与聚合函数", hours: 3.5 },
          { id: "c3-c", title: "完成 12 道基础 SQL 练习", hours: 5 },
        ],
      },
      {
        id: "crystal-w4",
        title: "第4周 · 汇合数据支流",
        subtitle: "JOIN、子查询与窗口函数",
        resource: { title: "Harvard CS50 SQL（中英字幕）", url: CS50_SQL, language: "英文原声 · 中文字幕" },
        tasks: [
          { id: "c4-a", title: "学习多表 JOIN 与数据关系", hours: 4 },
          { id: "c4-b", title: "学习子查询与窗口函数", hours: 4 },
          { id: "c4-c", title: "完成 Python + SQL 综合分析", hours: 5 },
        ],
      },
    ],
  },
  {
    id: "machine",
    month: 3,
    title: "齿轮机械城",
    kicker: "理解模型，而不是死背公式",
    description: "从回归和分类出发，理解机器学习模型如何训练、评估以及用于真实问题。",
    icon: "⚙️",
    theme: "machine",
    outfit: "🥽",
    outfitName: "机械护目镜",
    software: ["确认环境中可以使用 pandas 与 scikit-learn", "准备一份可用于分类或回归的练习数据"],
    weeks: [
      {
        id: "machine-w1",
        title: "第1周 · 启动模型齿轮",
        subtitle: "监督学习、线性回归与损失函数",
        resource: { title: "吴恩达机器学习专项课（中英字幕）", url: MACHINE_LEARNING, language: "英文原声 · 中文字幕" },
        tasks: [
          { id: "m1-a", title: "理解监督学习和训练流程", hours: 3 },
          { id: "m1-b", title: "学习线性回归的直觉", hours: 4 },
          { id: "m1-c", title: "用 sklearn 完成一次回归", hours: 5 },
        ],
      },
      {
        id: "machine-w2",
        title: "第2周 · 穿过分类工坊",
        subtitle: "逻辑回归、决策边界与评估指标",
        resource: { title: "吴恩达机器学习专项课（中英字幕）", url: MACHINE_LEARNING, language: "英文原声 · 中文字幕" },
        tasks: [
          { id: "m2-a", title: "理解分类与逻辑回归", hours: 4 },
          { id: "m2-b", title: "学习准确率、召回率和 F1", hours: 4 },
          { id: "m2-c", title: "完成一个二分类练习", hours: 5 },
        ],
      },
      {
        id: "machine-w3",
        title: "第3周 · 探索决策森林",
        subtitle: "决策树、随机森林与集成学习",
        resource: { title: "吴恩达机器学习专项课（中英字幕）", url: MACHINE_LEARNING, language: "英文原声 · 中文字幕" },
        tasks: [
          { id: "m3-a", title: "学习决策树和随机森林", hours: 4 },
          { id: "m3-b", title: "理解过拟合与交叉验证", hours: 4 },
          { id: "m3-c", title: "比较三种模型的表现", hours: 4.5 },
        ],
      },
      {
        id: "machine-w4",
        title: "第4周 · 校准机械核心",
        subtitle: "聚类、特征与完整建模流程",
        resource: { title: "吴恩达机器学习专项课（中英字幕）", url: MACHINE_LEARNING, language: "英文原声 · 中文字幕" },
        tasks: [
          { id: "m4-a", title: "理解聚类和无监督学习", hours: 3.5 },
          { id: "m4-b", title: "完成数据清理、训练、评估流程", hours: 5 },
          { id: "m4-c", title: "制作一个迷你风险识别模型", hours: 5 },
        ],
      },
    ],
  },
  {
    id: "star",
    month: 4,
    title: "星空魔法塔",
    kicker: "把大模型概念变成可用工具",
    description: "理解 Prompt、Transformer、Embedding、RAG、Agent 与 MCP 各自解决什么问题。",
    icon: "🔭",
    theme: "star",
    outfit: "🧙",
    outfitName: "星光法袍",
    software: ["准备一个可以日常使用的大模型对话工具", "如要练习 API，请准备自己的测试密钥；第一版项目不保存密钥"],
    weeks: [
      {
        id: "star-w1",
        title: "第1周 · 学会清晰施令",
        subtitle: "Prompt 的结构、迭代与验证",
        resource: { title: "ChatGPT Prompt Engineering（中英字幕）", url: PROMPT_ENGINEERING, language: "英文原声 · 中文字幕" },
        tasks: [
          { id: "s1-a", title: "学习提示词的两条核心原则", hours: 3 },
          { id: "s1-b", title: "练习总结、推理与转换", hours: 4 },
          { id: "s1-c", title: "建立个人 Prompt 小卡片库", hours: 4 },
        ],
      },
      {
        id: "star-w2",
        title: "第2周 · 读懂模型星图",
        subtitle: "Token、Transformer 与上下文窗口",
        tasks: [
          { id: "s2-a", title: "理解大模型生成文字的基本过程", hours: 4 },
          { id: "s2-b", title: "整理常见模型选择维度", hours: 3.5 },
          { id: "s2-c", title: "完成一次模型对比实验", hours: 4 },
        ],
      },
      {
        id: "star-w3",
        title: "第3周 · 建造知识魔法阵",
        subtitle: "Embedding、向量检索与 RAG",
        tasks: [
          { id: "s3-a", title: "理解 Embedding 和语义检索", hours: 4 },
          { id: "s3-b", title: "画出一个 RAG 工作流程", hours: 3 },
          { id: "s3-c", title: "设计个人笔记问答助手", hours: 5 },
        ],
      },
      {
        id: "star-w4",
        title: "第4周 · 召唤行动伙伴",
        subtitle: "Function Calling、Agent 与 MCP",
        tasks: [
          { id: "s4-a", title: "区分工作流、Agent 与工具调用", hours: 3.5 },
          { id: "s4-b", title: "理解 MCP 的连接作用", hours: 3.5 },
          { id: "s4-c", title: "完成一个 AI 助手产品方案", hours: 5 },
        ],
      },
    ],
  },
  {
    id: "island",
    month: 5,
    title: "冰火实验岛",
    kicker: "每周一门参考课，完成一件可展示作品",
    description: "沿着课程示范完成四个小型项目。每周都有指定章节、操作步骤、交付物和自检标准，把数据分析、机器学习与大模型能力真正串起来。",
    icon: "🧪",
    theme: "island",
    outfit: "🥼",
    outfitName: "实验探险服",
    software: ["准备一个用于保存代码、数据、截图和报告的作品集文件夹", "准备一份练习数据和一份上市公司年度报告", "如选择代码方式制作问答助手，请准备自己的测试密钥；网站不会保存密钥"],
    weeks: [
      {
        id: "island-w1",
        title: "第1周 · 商业数据探险",
        subtitle: "从业务问题出发，完成一页数据洞察报告",
        resource: { title: "Data Analytics & Visualization Using Python（附项目）", url: DATA_ANALYTICS_PROJECT, language: "英文原声 · 中文字幕" },
        tasks: [
          { id: "i1-a", title: "观看课程 Data Cleaning、Pandas Methods 与 EDA 章节", hours: 3 },
          { id: "i1-b", title: "选择销售数据，写清 1 个业务问题、3 个指标和字段字典", hours: 2.5 },
          { id: "i1-c", title: "完成缺失值、重复值和异常值检查，并制作 4 张有效图表", hours: 4 },
          { id: "i1-d", title: "提交一页报告：3 条发现、2 条建议，并逐项核对数字", hours: 3.5 },
        ],
      },
      {
        id: "island-w2",
        title: "第2周 · 财报洞察实验",
        subtitle: "公开财报、Python 图表与可核验的 AI 摘要",
        resource: { title: "Python for Financial Analysis and Algorithmic Trading", url: PYTHON_FINANCIAL_ANALYSIS, language: "英文原声 · 中英文字幕" },
        tasks: [
          { id: "i2-a", title: "观看课程 Pandas、可视化与 Capstone 股票分析章节", hours: 3.5 },
          { id: "i2-b", title: "选择一家公司，整理近 3 年收入、利润率与经营现金流", hours: 3 },
          { id: "i2-c", title: "制作增长趋势、利润结构和现金流质量 3 组图表", hours: 3.5 },
          { id: "i2-d", title: "写 500—800 字洞察，让 AI 辅助摘要并逐条回查财报原文", hours: 3 },
        ],
      },
      {
        id: "island-w3",
        title: "第3周 · AI 问答营地",
        subtitle: "从资料边界、原型到失败案例测试",
        resource: { title: "LangChain for LLM Application Development", url: LANGCHAIN_APPLICATIONS, language: "英文原声 · 中英双语字幕" },
        tasks: [
          { id: "i3-a", title: "观看模型与提示、文档问答、评估三个指定章节", hours: 3 },
          { id: "i3-b", title: "选择 2—5 份资料，定义目标用户、回答边界和引用规则", hours: 2.5 },
          { id: "i3-c", title: "任选无代码或 Python 方式，完成一个可提问的最小原型", hours: 4.5 },
          { id: "i3-d", title: "用 10 个问题测试准确性，记录并修正至少 3 个失败案例", hours: 3 },
        ],
      },
      {
        id: "island-w4",
        title: "第4周 · 风控守望塔",
        subtitle: "不平衡数据、风险阈值与模型说明卡",
        resource: { title: "Columbia Applied Machine Learning（重点第 9—11 讲）", url: APPLIED_MACHINE_LEARNING, language: "英文原声 · 中英文字幕" },
        tasks: [
          { id: "i4-a", title: "观看模型评估、不平衡数据与特征解释三个指定章节", hours: 3.5 },
          { id: "i4-b", title: "选择欺诈或违约数据，写清误报与漏报各自的业务代价", hours: 2.5 },
          { id: "i4-c", title: "训练逻辑回归与树模型，比较召回率、F1、PR-AUC 和阈值", hours: 4 },
          { id: "i4-d", title: "提交风险报告与模型说明卡：结论、局限、阈值和人工复核建议", hours: 3.5 },
        ],
      },
    ],
  },
  {
    id: "cloud",
    month: 6,
    title: "云端王城",
    kicker: "把成长写进作品集，走向真实机会",
    description: "整理项目、优化简历、准备面试，并建立一套可持续的投递与复盘节奏。",
    icon: "🏰",
    theme: "cloud",
    outfit: "🎓",
    outfitName: "毕业披风",
    software: ["准备一份可编辑的简历文件", "整理目标岗位描述与投递记录表"],
    weeks: [
      {
        id: "cloud-w1",
        title: "第1周 · 整理冒险档案",
        subtitle: "作品集结构与项目叙事",
        tasks: [
          { id: "k1-a", title: "挑选 2—3 个核心项目", hours: 3 },
          { id: "k1-b", title: "为每个项目补齐背景、过程和结果", hours: 5 },
          { id: "k1-c", title: "完成作品集首页", hours: 4 },
        ],
      },
      {
        id: "cloud-w2",
        title: "第2周 · 打磨英雄履历",
        subtitle: "简历与岗位匹配",
        tasks: [
          { id: "k2-a", title: "分析 20 条目标岗位要求", hours: 3.5 },
          { id: "k2-b", title: "重写项目经历和技能模块", hours: 4.5 },
          { id: "k2-c", title: "完成两版定向简历", hours: 4 },
        ],
      },
      {
        id: "cloud-w3",
        title: "第3周 · 通过面试试炼",
        subtitle: "SQL、数据分析、AI 产品与项目表达",
        tasks: [
          { id: "k3-a", title: "整理高频知识题", hours: 4 },
          { id: "k3-b", title: "完成两次模拟面试", hours: 4 },
          { id: "k3-c", title: "建立面试错题与故事库", hours: 4 },
        ],
      },
      {
        id: "cloud-w4",
        title: "第4周 · 打开王城之门",
        subtitle: "投递、复盘与下一阶段计划",
        tasks: [
          { id: "k4-a", title: "完成第一轮定向投递", hours: 4 },
          { id: "k4-b", title: "记录反馈并调整材料", hours: 4 },
          { id: "k4-c", title: "写下下一阶段成长计划", hours: 3.5 },
        ],
      },
    ],
  },
];

const DEFAULT_STATE: AppState = {
  worlds: DEFAULT_WORLDS,
  completedTasks: [],
  skippedWorlds: [],
  completedWorlds: [],
  prepDone: {},
  reflections: {},
};

const LEGACY_ISLAND_COPY = {
  kicker: "课程暂停，作品开始",
  description: "用四个逐渐变难的项目，把数据分析、机器学习和大模型能力串联起来。",
  software: ["准备一个用于保存项目代码与截图的作品集文件夹", "确认可以创建并分享只读项目链接"],
  subtitles: {
    "island-w1": "电商或销售数据分析",
    "island-w2": "公开财报 + Python 图表 + AI 摘要",
    "island-w3": "设计一个知识问答助手",
    "island-w4": "交易数据 + 模型 + 风险报告",
  } as Record<string, string>,
  tasks: {
    "i1-a": "确定业务问题和指标",
    "i1-b": "清洗数据并制作图表",
    "i1-c": "写出结论与行动建议",
    "i2-a": "选择公司并提取核心指标",
    "i2-b": "制作趋势与结构图表",
    "i2-c": "生成并核验财报洞察",
    "i3-a": "定义用户、资料与回答边界",
    "i3-b": "制作可交互原型",
    "i3-c": "测试 10 个问题并记录失败案例",
    "i4-a": "设计风险指标和规则",
    "i4-b": "完成异常识别分析",
    "i4-c": "输出可展示的风险报告",
  } as Record<string, string>,
};

const NEW_ISLAND_TASK_IDS = new Set(["i1-d", "i2-d", "i3-d", "i4-d"]);

function sameList(left: string[], right: string[]) {
  return left.length === right.length && left.every((item, index) => item === right[index]);
}

function withLatestIslandGuide(saved: AppState): AppState {
  const guide = DEFAULT_WORLDS.find((world) => world.id === "island");
  if (!guide) return saved;

  return {
    ...saved,
    worlds: (saved.worlds ?? DEFAULT_WORLDS).map((world) => {
      if (world.id !== "island") return world;

      return {
        ...world,
        kicker: world.kicker === LEGACY_ISLAND_COPY.kicker ? guide.kicker : world.kicker,
        description: world.description === LEGACY_ISLAND_COPY.description ? guide.description : world.description,
        software: sameList(world.software, LEGACY_ISLAND_COPY.software) ? guide.software : world.software,
        weeks: world.weeks.map((week) => {
          const latestWeek = guide.weeks.find((item) => item.id === week.id);
          if (!latestWeek) return week;

          const tasks = week.tasks.map((task) => {
            const latestTask = latestWeek.tasks.find((item) => item.id === task.id);
            return latestTask && task.title === LEGACY_ISLAND_COPY.tasks[task.id]
              ? { ...task, title: latestTask.title, hours: latestTask.hours }
              : task;
          });
          const existingTaskIds = new Set(tasks.map((task) => task.id));
          latestWeek.tasks.forEach((task) => {
            if (NEW_ISLAND_TASK_IDS.has(task.id) && !existingTaskIds.has(task.id)) tasks.push(task);
          });

          return {
            ...week,
            subtitle: week.subtitle === LEGACY_ISLAND_COPY.subtitles[week.id] ? latestWeek.subtitle : week.subtitle,
            resource: week.resource?.url ? week.resource : latestWeek.resource,
            tasks,
          };
        }),
      };
    }),
  };
}

const STORAGE_KEY = "ai-adventure-state-v1";
const PROFILE_KEY = "ai-adventure-profile-v1";

function openNotesDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open("ai-adventure-notes", 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains("notes")) db.createObjectStore("notes", { keyPath: "id" });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function readNotes(): Promise<NoteRecord[]> {
  const db = await openNotesDb();
  return new Promise((resolve, reject) => {
    const request = db.transaction("notes", "readonly").objectStore("notes").getAll();
    request.onsuccess = () => resolve(request.result as NoteRecord[]);
    request.onerror = () => reject(request.error);
  });
}

async function putNote(note: NoteRecord) {
  const db = await openNotesDb();
  await new Promise<void>((resolve, reject) => {
    const request = db.transaction("notes", "readwrite").objectStore("notes").put(note);
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}

async function removeNote(id: string) {
  const db = await openNotesDb();
  await new Promise<void>((resolve, reject) => {
    const request = db.transaction("notes", "readwrite").objectStore("notes").delete(id);
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

function uid(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function formatHours(hours: number) {
  return Number.isInteger(hours) ? `${hours}小时` : `${hours.toFixed(1)}小时`;
}

function daysSince(date: string) {
  return Math.floor((Date.now() - new Date(date).getTime()) / 86400000);
}

type LocalBootstrap = {
  state: AppState;
  profile: Profile | null;
  mood: Mood;
};

function loadLocalBootstrap(): LocalBootstrap {
  if (typeof window === "undefined") {
    return { state: DEFAULT_STATE, profile: null, mood: "guard" };
  }

  try {
    const savedState = localStorage.getItem(STORAGE_KEY);
    const savedProfile = localStorage.getItem(PROFILE_KEY);
    const parsedProfile = savedProfile ? JSON.parse(savedProfile) as Profile : null;
    const parsedState = savedState ? JSON.parse(savedState) as AppState : DEFAULT_STATE;
    const awayDays = parsedProfile ? daysSince(parsedProfile.lastVisit) : 0;

    return {
      state: withLatestIslandGuide(parsedState),
      profile: parsedProfile ? { ...parsedProfile, lastVisit: new Date().toISOString() } : null,
      mood: awayDays >= 7 ? "sleeping" : awayDays >= 3 ? "sleepy" : "guard",
    };
  } catch {
    return { state: DEFAULT_STATE, profile: null, mood: "guard" };
  }
}

function Companion({
  element,
  name,
  mood,
  outfitTheme,
  large = false,
  onClick,
}: {
  element: ElementType;
  name: string;
  mood: Mood;
  outfitTheme?: OutfitTheme;
  large?: boolean;
  onClick?: () => void;
}) {
  const moodLabel: Record<Mood, string> = {
    guard: "正在为你站岗",
    happy: "开心得跳了起来",
    sleepy: "有一点困了",
    sleeping: "正在盖着毯子睡觉",
    surprised: "露出了惊讶的表情",
    shy: "有一点害羞",
    drinking: "正在拿出杯子喝水",
    reading: "正在查看旅行地图",
  };
  return (
    <button
      className={`companion ${element} ${mood} ${large ? "large" : ""} ${outfitTheme ? `scene-outfit outfit-${outfitTheme}` : "plain-outfit"} ${outfitTheme === "forest" || outfitTheme === "crystal" ? "mature-companion" : ""}`}
      onClick={onClick}
      aria-label={`${name}${moodLabel[mood]}，点击互动`}
      title={`点击 ${name} 看看它会做什么`}
      type="button"
    >
      <span className="sprite-body" aria-hidden="true">
        <i className="sprite-cape" />
        <i className="sprite-torso" />
        <i className="sprite-arm left" />
        <i className="sprite-arm right" />
        <i className="sprite-glove left" />
        <i className="sprite-glove right" />
        <i className="sprite-leg left" />
        <i className="sprite-leg right" />
        <i className="sprite-boot left" />
        <i className="sprite-boot right" />
      </span>
      {outfitTheme && <span className="adventure-outfit" aria-hidden="true"><i className="outfit-hat" /><i className="outfit-band" /><i className="outfit-emblem" /></span>}
      <span className="face" aria-hidden="true">
        <i className="eye left" />
        <i className="eye right" />
        <i className="mouth" />
        {mood === "shy" && <><i className="cheek left" /><i className="cheek right" /></>}
      </span>
      {(mood === "guard" || mood === "happy") && <span className="thumb" aria-hidden="true">👍</span>}
      {mood === "drinking" && <span className="travel-cup" aria-hidden="true"><i /></span>}
      {mood === "reading" && <span className="travel-map" aria-hidden="true"><i /><i /></span>}
      {mood === "sleeping" && <span className="zzz" aria-hidden="true">Zzz</span>}
      {mood === "sleeping" && <span className="blanket" aria-hidden="true" />}
    </button>
  );
}

export default function Home() {
  const [bootstrap] = useState(loadLocalBootstrap);

  const [hydrated, setHydrated] = useState(false);
  const [view, setView] = useState<View>(bootstrap.profile ? "map" : "welcome");
  const [profile, setProfile] = useState<Profile | null>(bootstrap.profile);
  const [draftName, setDraftName] = useState(bootstrap.profile?.name ?? "");
  const [draftElement, setDraftElement] = useState<ElementType>(bootstrap.profile?.element ?? "fire");
  const [state, setState] = useState<AppState>(bootstrap.state);
  const [selectedWorldId, setSelectedWorldId] = useState<string>("forest");
  const [mood, setMood] = useState<Mood>(bootstrap.mood);
  const [notes, setNotes] = useState<NoteRecord[]>([]);
  const [editingWeek, setEditingWeek] = useState<string | null>(null);
  const [noteTarget, setNoteTarget] = useState<{ worldId: string; weekId: string } | null>(null);
  const [linkTitle, setLinkTitle] = useState("");
  const [linkUrl, setLinkUrl] = useState("");
  const [celebration, setCelebration] = useState<"report" | "reflection" | null>(null);
  const [reflectionDraft, setReflectionDraft] = useState("");
  const [profileOpen, setProfileOpen] = useState(false);
  const [toast, setToast] = useState("");
  const imageInputRef = useRef<HTMLInputElement>(null);
  const importInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    readNotes().then((items) => setNotes(items.sort((a, b) => b.createdAt.localeCompare(a.createdAt)))).catch(() => undefined);
    const ready = window.setTimeout(() => setHydrated(true), 0);
    return () => window.clearTimeout(ready);
  }, []);

  useEffect(() => {
    if (hydrated) localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state, hydrated]);

  useEffect(() => {
    if (hydrated && profile) localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  }, [profile, hydrated]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const selectedWorld = state.worlds.find((world) => world.id === selectedWorldId) ?? state.worlds[0];
  const allTasks = useMemo(() => state.worlds.flatMap((world) => world.weeks.flatMap((week) => week.tasks)), [state.worlds]);
  const overallPercent = allTasks.length ? Math.round((state.completedTasks.length / allTasks.length) * 100) : 0;
  const selectedTasks = selectedWorld.weeks.flatMap((week) => week.tasks);
  const selectedDone = selectedTasks.filter((task) => state.completedTasks.includes(task.id)).length;
  const selectedPercent = selectedTasks.length ? Math.round((selectedDone / selectedTasks.length) * 100) : 0;

  const currentWorldId = useMemo(() => {
    const started = state.worlds.find((world) => {
      const taskIds = world.weeks.flatMap((week) => week.tasks.map((task) => task.id));
      return taskIds.some((id) => state.completedTasks.includes(id)) && !state.completedWorlds.includes(world.id);
    });
    return started?.id
      ?? state.worlds.find((world) => !state.completedWorlds.includes(world.id) && !state.skippedWorlds.includes(world.id))?.id
      ?? state.worlds[0]?.id;
  }, [state.worlds, state.completedTasks, state.completedWorlds, state.skippedWorlds]);

  function celebrate(nextMood: Mood = "happy") {
    setMood(nextMood);
    window.setTimeout(() => setMood("guard"), 3000);
  }

  function interactWithCompanion() {
    const moods: Mood[] = ["guard", "happy", "drinking", "reading", "surprised", "shy"];
    celebrate(moods[Math.floor(Math.random() * moods.length)]);
  }

  function createProfile() {
    const cleanName = draftName.trim() || (draftElement === "fire" ? "小焰" : "小澜");
    const now = new Date().toISOString();
    setProfile({ name: cleanName, element: draftElement, createdAt: now, lastVisit: now });
    setDraftName(cleanName);
    setView("map");
    celebrate("happy");
  }

  function saveProfile() {
    if (!profile) return;
    const cleanName = draftName.trim() || (draftElement === "fire" ? "小焰" : "小澜");
    setProfile({ ...profile, name: cleanName, element: draftElement });
    setProfileOpen(false);
    setToast("角色档案已更新");
  }

  function enterWorld(worldId: string) {
    setSelectedWorldId(worldId);
    setView("world");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function toggleSkip(worldId: string) {
    setState((current) => ({
      ...current,
      skippedWorlds: current.skippedWorlds.includes(worldId)
        ? current.skippedWorlds.filter((id) => id !== worldId)
        : [...current.skippedWorlds, worldId],
    }));
    setToast(state.skippedWorlds.includes(worldId) ? "已恢复为普通阶段" : "已标记为暂时绕过，随时可以回来");
  }

  function toggleTask(taskId: string) {
    const isDone = state.completedTasks.includes(taskId);
    setState((current) => ({
      ...current,
      completedTasks: isDone
        ? current.completedTasks.filter((id) => id !== taskId)
        : [...current.completedTasks, taskId],
    }));
    if (!isDone) celebrate("happy");
  }

  function togglePrep(worldId: string, item: string) {
    setState((current) => {
      const done = current.prepDone[worldId] ?? [];
      return {
        ...current,
        prepDone: {
          ...current.prepDone,
          [worldId]: done.includes(item) ? done.filter((entry) => entry !== item) : [...done, item],
        },
      };
    });
  }

  function updateTask(worldId: string, weekId: string, taskId: string, patch: Partial<TaskItem>) {
    setState((current) => ({
      ...current,
      worlds: current.worlds.map((world) => world.id !== worldId ? world : {
        ...world,
        weeks: world.weeks.map((week) => week.id !== weekId ? week : {
          ...week,
          tasks: week.tasks.map((task) => task.id === taskId ? { ...task, ...patch } : task),
        }),
      }),
    }));
  }

  function addTask(worldId: string, weekId: string) {
    setState((current) => ({
      ...current,
      worlds: current.worlds.map((world) => world.id !== worldId ? world : {
        ...world,
        weeks: world.weeks.map((week) => week.id !== weekId ? week : {
          ...week,
          tasks: [...week.tasks, { id: uid("task"), title: "新的学习任务", hours: 1 }],
        }),
      }),
    }));
  }

  function deleteTask(worldId: string, weekId: string, taskId: string) {
    setState((current) => ({
      ...current,
      completedTasks: current.completedTasks.filter((id) => id !== taskId),
      worlds: current.worlds.map((world) => world.id !== worldId ? world : {
        ...world,
        weeks: world.weeks.map((week) => week.id !== weekId ? week : {
          ...week,
          tasks: week.tasks.filter((task) => task.id !== taskId),
        }),
      }),
    }));
  }

  function updateResource(worldId: string, weekId: string, patch: Partial<Resource>) {
    setState((current) => ({
      ...current,
      worlds: current.worlds.map((world) => world.id !== worldId ? world : {
        ...world,
        weeks: world.weeks.map((week) => week.id !== weekId ? week : {
          ...week,
          resource: { title: "课程名称", url: "", language: "英文原声 · 中文字幕", ...week.resource, ...patch },
        }),
      }),
    }));
  }

  async function handleImages(event: ChangeEvent<HTMLInputElement>) {
    if (!noteTarget || !event.target.files?.length) return;
    const files = Array.from(event.target.files);
    for (const file of files) {
      const note: NoteRecord = {
        id: uid("note"),
        worldId: noteTarget.worldId,
        weekId: noteTarget.weekId,
        title: file.name.replace(/\.[^.]+$/, ""),
        type: "image",
        imageData: await fileToDataUrl(file),
        createdAt: new Date().toISOString(),
      };
      await putNote(note);
      setNotes((current) => [note, ...current]);
    }
    event.target.value = "";
    setToast(`已收进学习档案：${files.length} 张图片`);
  }

  async function addLinkNote() {
    if (!noteTarget || !linkUrl.trim()) return;
    const normalizedUrl = /^https?:\/\//i.test(linkUrl.trim()) ? linkUrl.trim() : `https://${linkUrl.trim()}`;
    const note: NoteRecord = {
      id: uid("note"),
      worldId: noteTarget.worldId,
      weekId: noteTarget.weekId,
      title: linkTitle.trim() || "我的电子笔记",
      type: "link",
      url: normalizedUrl,
      createdAt: new Date().toISOString(),
    };
    await putNote(note);
    setNotes((current) => [note, ...current]);
    setLinkTitle("");
    setLinkUrl("");
    setNoteTarget(null);
    setToast("笔记链接已保存");
  }

  async function deleteNote(noteId: string) {
    await removeNote(noteId);
    setNotes((current) => current.filter((note) => note.id !== noteId));
    setToast("笔记已移出档案");
  }

  function openUpload(worldId: string, weekId: string) {
    setNoteTarget({ worldId, weekId });
    window.setTimeout(() => imageInputRef.current?.click(), 0);
  }

  function startCompletion() {
    if (selectedDone !== selectedTasks.length || !selectedTasks.length) return;
    setReflectionDraft(state.reflections[selectedWorld.id] ?? "");
    setCelebration("report");
    celebrate("happy");
  }

  function saveReflection() {
    setState((current) => ({
      ...current,
      completedWorlds: current.completedWorlds.includes(selectedWorld.id)
        ? current.completedWorlds
        : [...current.completedWorlds, selectedWorld.id],
      skippedWorlds: current.skippedWorlds.filter((id) => id !== selectedWorld.id),
      reflections: { ...current.reflections, [selectedWorld.id]: reflectionDraft.trim() },
    }));
    setCelebration(null);
    setView("map");
    setToast(`已获得「${selectedWorld.outfitName}」`);
  }

  async function exportArchive() {
    const payload = { version: 1, exportedAt: new Date().toISOString(), profile, state, notes };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `AI奇境学习档案-${new Date().toISOString().slice(0, 10)}.json`;
    anchor.click();
    URL.revokeObjectURL(url);
    setToast("学习档案已导出");
  }

  async function importArchive(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const payload = JSON.parse(await file.text());
      if (!payload.state || !payload.profile) throw new Error("invalid");
      setProfile(payload.profile);
      setDraftName(payload.profile.name);
      setDraftElement(payload.profile.element);
      setState(withLatestIslandGuide(payload.state));
      if (Array.isArray(payload.notes)) {
        for (const note of payload.notes) await putNote(note);
        setNotes(payload.notes);
      }
      setView("map");
      setToast("学习档案已恢复");
    } catch {
      setToast("这个档案文件无法识别");
    }
    event.target.value = "";
  }

  if (!hydrated) {
    return (
      <main className="awakening-screen">
        <div className="awakening-orb">✦</div>
        <p>正在唤醒你的学习伙伴…</p>
      </main>
    );
  }

  if (view === "welcome" || !profile) {
    return (
      <main className="welcome-screen">
        <div className="sky-specks" aria-hidden="true" />
        <section className="welcome-card">
          <div className="eyebrow">A SIX-MONTH LEARNING ADVENTURE</div>
          <h1>AI奇境<br /><span>学习地图</span></h1>
          <p className="welcome-copy">选一位元素伙伴，从萤火森林出发。课程、笔记和每一次小小完成，都会成为它的新装扮。</p>
          <div className="element-picker" aria-label="选择角色属性">
            <button className={`element-option fire-choice ${draftElement === "fire" ? "selected" : ""}`} onClick={() => setDraftElement("fire")} type="button">
              <Companion element="fire" name="小火球" mood="happy" />
              <span><strong>火属性</strong><small>热烈、勇敢、行动派</small></span>
            </button>
            <button className={`element-option water-choice ${draftElement === "water" ? "selected" : ""}`} onClick={() => setDraftElement("water")} type="button">
              <Companion element="water" name="小水滴" mood="guard" />
              <span><strong>水属性</strong><small>清澈、灵活、观察者</small></span>
            </button>
          </div>
          <label className="name-field">
            <span>给伙伴取个名字</span>
            <input value={draftName} onChange={(event) => setDraftName(event.target.value)} placeholder={draftElement === "fire" ? "例如：小焰" : "例如：小澜"} maxLength={12} />
          </label>
          <button className="primary-button wide" onClick={createProfile} type="button">开启六个月冒险 <span>→</span></button>
          <p className="local-note">无需登录 · 进度只保存在这台设备</p>
        </section>
      </main>
    );
  }

  const header = (
    <header className="site-header">
      <button className="brand" onClick={() => setView("map")} type="button" aria-label="返回学习地图">
        <span className="brand-mark">✦</span>
        <span><strong>AI奇境</strong><small>学习地图</small></span>
      </button>
      <nav aria-label="主导航">
        <button className={view === "map" ? "active" : ""} onClick={() => setView("map")} type="button">世界地图</button>
        <button className={view === "archive" ? "active" : ""} onClick={() => setView("archive")} type="button">学习档案 <span className="nav-count">{notes.length}</span></button>
        <button onClick={() => setProfileOpen(true)} type="button">角色设置</button>
      </nav>
      <div className="header-progress" aria-label={`总进度 ${overallPercent}%`}>
        <span>总进度</span><strong>{overallPercent}%</strong>
        <i><b style={{ width: `${overallPercent}%` }} /></i>
      </div>
    </header>
  );

  return (
    <main className={`app-shell view-${view}`}>
      {header}

      {view === "map" && (
        <section className="map-page paperbook-page">
          <div className="map-sky map-sky-far" aria-hidden="true" />
          <div className="map-sky map-sky-near" aria-hidden="true" />
          <div className="map-intro">
            <div>
              <span className="eyebrow dark">YOUR ADVENTURE MAP</span>
              <h1>{profile.name}，今天想去哪里探险？</h1>
              <p>所有区域都可以自由查看。暂时绕过不等于放弃，随时可以沿着星光回来。</p>
            </div>
            <div className="weekly-capacity">
              <span>本周学习容量</span>
              <strong>16<small>小时</small></strong>
              <p>建议任务 12—14 小时<br />保留 2—4 小时机动</p>
            </div>
          </div>

          <div className="storybook-map paperbook-map">
            <div className="map-scroll-heading">
              <span>✦ 六个月奇境航线 ✦</span>
              <p>沿着手绘长卷向上探索，每一处地标都藏着四段周任务。</p>
              <div className="map-legend" aria-label="地图状态说明">
                <span><i className="legend-light" />正在冒险</span>
                <span><i className="legend-done" />已经通关</span>
                <span><i className="legend-skip" />暂时绕过</span>
              </div>
            </div>

            {state.worlds.map((world, index) => {
              const tasks = world.weeks.flatMap((week) => week.tasks);
              const done = tasks.filter((task) => state.completedTasks.includes(task.id)).length;
              const percent = tasks.length ? Math.round((done / tasks.length) * 100) : 0;
              const completed = state.completedWorlds.includes(world.id);
              const skipped = state.skippedWorlds.includes(world.id);
              const current = currentWorldId === world.id;
              const firstOpenWeek = world.weeks.findIndex((week) => !week.tasks.every((task) => state.completedTasks.includes(task.id)));
              return (
                <article className={`realm realm-${world.theme} ${index % 2 ? "realm-right" : "realm-left"} ${completed ? "completed" : ""} ${skipped ? "skipped" : ""} ${current ? "current" : ""}`} key={world.id}>
                  <div className="realm-wash" aria-hidden="true"><i /><i /><i /></div>
                  <div className="realm-route" aria-hidden="true" />
                  <div className="realm-seal" aria-hidden="true"><small>MONTH</small><strong>{completed ? "✓" : world.month}</strong></div>

                  <button className="landmark-button" onClick={() => enterWorld(world.id)} type="button" aria-label={`进入${world.title}`}>
                    <span className="landmark-glow" aria-hidden="true" />
                    <span className="landmark-art" aria-hidden="true">
                      <i className="landmark-shadow" />
                      <i className="landmark-base" />
                      <i className="landmark-body" />
                      <i className="landmark-roof" />
                      <i className="landmark-door" />
                      <i className="landmark-detail detail-one" />
                      <i className="landmark-detail detail-two" />
                      <i className="landmark-detail detail-three" />
                      <i className="landmark-detail detail-four" />
                      <i className="landmark-detail detail-five" />
                      <i className="landmark-spark spark-one" />
                      <i className="landmark-spark spark-two" />
                    </span>
                    <span className="landmark-name"><small>{completed ? "地标已点亮" : current ? "你正在这里" : skipped ? "笼罩着薄雾" : "点击探索地标"}</small><strong>{world.title}</strong></span>
                  </button>

                  <div className="realm-story">
                    <div className="realm-status"><span>第 {world.month} 个月</span><em>{completed ? "已通关" : skipped ? "暂时绕过" : percent ? "冒险中" : "等待探索"}</em></div>
                    <h2>{world.title}</h2>
                    <h3>{world.kicker}</h3>
                    <p>{world.description}</p>
                    <div className="realm-progress" aria-label={`${world.title}完成${percent}%`}><span><b style={{ width: `${percent}%` }} /></span><strong>{done}/{tasks.length} 个任务</strong></div>
                    <div className="realm-actions">
                      <button className="enter-sign" onClick={() => enterWorld(world.id)} type="button">进入这片区域 <span>→</span></button>
                      {!completed && <button className="skip-sign" onClick={() => toggleSkip(world.id)} type="button">{skipped ? "重新踏上路线" : "暂时绕过"}</button>}
                    </div>
                    <div className="outfit-ribbon"><span>{world.outfit}</span><small>{completed ? "已经获得" : "区域限定"}</small><strong>{world.outfitName}</strong></div>
                  </div>

                  <div className="quest-trail" aria-label={`${world.title}四周关卡`}>
                    {world.weeks.map((week, weekIndex) => {
                      const weekDone = week.tasks.length > 0 && week.tasks.every((task) => state.completedTasks.includes(task.id));
                      const weekStarted = week.tasks.some((task) => state.completedTasks.includes(task.id));
                      const weekCurrent = current && !weekDone && (weekStarted || weekIndex === Math.max(firstOpenWeek, 0));
                      return (
                        <button className={`quest-stone ${weekDone ? "done" : ""} ${weekStarted ? "started" : ""} ${weekCurrent ? "active" : ""}`} key={week.id} onClick={() => enterWorld(world.id)} type="button" title={week.title} aria-label={`${week.title}${weekDone ? "，已完成" : weekCurrent ? "，当前关卡" : ""}`}>
                          <i aria-hidden="true">{weekDone ? "✓" : weekIndex + 1}</i>
                          <span>{
                            world.theme === "forest" ? ["林口石碑", "溪边石桥", "古树资料室", "萤火营地"][weekIndex]
                              : world.theme === "crystal" ? ["矿箱入口", "折光画廊", "SQL 矿道", "汇流工坊"][weekIndex]
                                : `第${weekIndex + 1}周`
                          }</span>
                        </button>
                      );
                    })}
                  </div>

                  {current && (
                    <div className={`traveler-marker ${index % 2 ? "traveler-left" : "traveler-right"}`}>
                      <div className="traveler-speech">{
                        mood === "sleeping" ? "你回来啦…我醒了！"
                          : mood === "sleepy" ? "先在这里歇一会儿。"
                            : mood === "drinking" ? "补充一点水，再继续出发。"
                              : mood === "reading" ? "我在确认下一段路线。"
                                : mood === "happy" ? "这一关完成得很漂亮！"
                                  : mood === "surprised" ? "前面好像有新发现。"
                                    : "下一处地标就在前面！"
                      }</div>
                      <Companion element={profile.element} name={profile.name} mood={mood} outfitTheme={world.theme} large onClick={interactWithCompanion} />
                      <strong>{profile.name} · 当前所在</strong>
                    </div>
                  )}
                </article>
              );
            })}

            <div className="map-finale" aria-hidden="true"><span>✦</span><strong>新的世界仍在云层之外</strong></div>
          </div>

          <div className="data-bar">
            <span>学习记录保存在当前设备</span>
            <button onClick={exportArchive} type="button">导出档案</button>
            <button onClick={() => importInputRef.current?.click()} type="button">导入恢复</button>
          </div>
        </section>
      )}

      {view === "world" && (
        <section className={`world-page ${selectedWorld.theme}`}>
          <div className="world-hero">
            <button className="back-button" onClick={() => setView("map")} type="button">← 返回世界地图</button>
            <div className="hero-copy">
              <span className="eyebrow">MONTH {selectedWorld.month} · FOUR WEEK QUEST</span>
              <h1>{selectedWorld.title}</h1>
              <h2>{selectedWorld.kicker}</h2>
              <p>{selectedWorld.description}</p>
              <div className="hero-progress">
                <span><i style={{ width: `${selectedPercent}%` }} /></span>
                <strong>{selectedPercent}%</strong><small>{selectedDone}/{selectedTasks.length} 个任务完成</small>
              </div>
            </div>
            <div className="hero-character">
              <span className="outfit-label">本区限定 · {selectedWorld.outfitName}</span>
              <Companion element={profile.element} name={profile.name} mood={mood} outfitTheme={selectedWorld.theme} large onClick={interactWithCompanion} />
            </div>
          </div>

          <div className="world-content">
            <section className="prep-chest">
              <div className="chest-icon" aria-hidden="true">🧰</div>
              <div className="prep-copy">
                <span className="eyebrow dark">冒险准备箱</span>
                <h2>开始前，确认这些工具已经就位</h2>
                <p>这里只做温和提醒，不提供软件下载链接。</p>
              </div>
              <div className="prep-list">
                {selectedWorld.software.map((item) => (
                  <label key={item} className={(state.prepDone[selectedWorld.id] ?? []).includes(item) ? "checked" : ""}>
                    <input type="checkbox" checked={(state.prepDone[selectedWorld.id] ?? []).includes(item)} onChange={() => togglePrep(selectedWorld.id, item)} />
                    <span>{item}</span>
                  </label>
                ))}
              </div>
            </section>

            <div className="week-heading">
              <div><span className="eyebrow dark">WEEKLY QUESTS</span><h2>四个周关卡</h2></div>
              <p>每周约 12—14 小时，周末留出集中实践时间。任务和课程都可以编辑。</p>
            </div>

            <div className="week-list">
              {selectedWorld.weeks.map((week, weekIndex) => {
                const done = week.tasks.filter((task) => state.completedTasks.includes(task.id)).length;
                const hours = week.tasks.reduce((sum, task) => sum + Number(task.hours || 0), 0);
                const editing = editingWeek === week.id;
                const weekNotes = notes.filter((note) => note.weekId === week.id);
                return (
                  <article className={`week-card ${done === week.tasks.length && week.tasks.length ? "week-done" : ""}`} key={week.id}>
                    <div className="week-number"><span>W</span>{weekIndex + 1}</div>
                    <div className="week-main">
                      <div className="week-topline">
                        <div><h3>{week.title}</h3><p>{week.subtitle}</p></div>
                        <div className="week-stats"><strong>{formatHours(hours)}</strong><span>{done}/{week.tasks.length} 完成</span></div>
                      </div>

                      <div className="task-list">
                        {week.tasks.map((task) => editing ? (
                          <div className="task-edit-row" key={task.id}>
                            <input value={task.title} onChange={(event) => updateTask(selectedWorld.id, week.id, task.id, { title: event.target.value })} aria-label="任务名称" />
                            <input type="number" min="0" max="30" step="0.5" value={task.hours} onChange={(event) => updateTask(selectedWorld.id, week.id, task.id, { hours: Number(event.target.value) })} aria-label="预计小时" />
                            <span>小时</span>
                            <button onClick={() => deleteTask(selectedWorld.id, week.id, task.id)} type="button" aria-label="删除任务">×</button>
                          </div>
                        ) : (
                          <label className={`task-row ${state.completedTasks.includes(task.id) ? "checked" : ""}`} key={task.id}>
                            <input type="checkbox" checked={state.completedTasks.includes(task.id)} onChange={() => toggleTask(task.id)} />
                            <i aria-hidden="true">✓</i>
                            <span>{task.title}</span>
                            <small>{formatHours(task.hours)}</small>
                          </label>
                        ))}
                      </div>

                      {editing && (
                        <div className="resource-editor">
                          <button className="add-task" onClick={() => addTask(selectedWorld.id, week.id)} type="button">＋ 添加任务</button>
                          <label><span>课程名称</span><input value={week.resource?.title ?? ""} onChange={(event) => updateResource(selectedWorld.id, week.id, { title: event.target.value })} /></label>
                          <label><span>B站课程链接</span><input value={week.resource?.url ?? ""} onChange={(event) => updateResource(selectedWorld.id, week.id, { url: event.target.value })} placeholder="https://www.bilibili.com/video/..." /></label>
                        </div>
                      )}

                      <div className="week-footer">
                        <div className="week-buttons">
                          {week.resource?.url ? <a className="course-button" href={week.resource.url} target="_blank" rel="noreferrer"><span className="play-icon">▶</span><span><small>{week.resource.language}</small>{week.resource.title}</span><b>↗</b></a> : <span className="practice-week">实践周 · 暂无固定课程</span>}
                          <button className="note-button" onClick={() => openUpload(selectedWorld.id, week.id)} type="button">▣ 上传笔记图片</button>
                          <button className="note-button" onClick={() => setNoteTarget({ worldId: selectedWorld.id, weekId: week.id })} type="button">↗ 添加笔记链接</button>
                        </div>
                        <button className={`edit-button ${editing ? "saving" : ""}`} onClick={() => setEditingWeek(editing ? null : week.id)} type="button">{editing ? "✓ 完成编辑" : "✎ 编辑任务"}</button>
                      </div>
                      {!!weekNotes.length && <div className="week-note-count">已收进档案 {weekNotes.length} 份笔记</div>}
                    </div>
                  </article>
                );
              })}
            </div>

            <section className="month-finish">
              <div><span className="eyebrow dark">MONTHLY CHECKPOINT</span><h2>{selectedDone === selectedTasks.length ? "本月任务全部完成！" : "通往月度宝箱"}</h2><p>{selectedDone === selectedTasks.length ? "打开宝箱，领取限定装扮，并写下这一程的学习心得。" : `还差 ${selectedTasks.length - selectedDone} 个任务。无需着急，完成后宝箱会自动亮起。`}</p></div>
              <button disabled={selectedDone !== selectedTasks.length || !selectedTasks.length} onClick={startCompletion} type="button"><span>🎁</span> 完成本月并打卡</button>
            </section>
          </div>
        </section>
      )}

      {view === "archive" && (
        <section className="archive-page">
          <div className="archive-hero">
            <span className="eyebrow dark">YOUR LEARNING ARCHIVE</span>
            <h1>学习档案馆</h1>
            <p>图片笔记和 Notion 等外部链接，都按周关卡留在这里。</p>
            <div className="archive-actions"><button onClick={exportArchive} type="button">↓ 导出全部档案</button><button onClick={() => importInputRef.current?.click()} type="button">↑ 导入恢复</button></div>
          </div>
          {notes.length ? (
            <div className="notes-grid">
              {notes.map((note) => {
                const world = state.worlds.find((item) => item.id === note.worldId);
                const week = world?.weeks.find((item) => item.id === note.weekId);
                return (
                  <article className="note-card" key={note.id}>
                    {note.type === "image" ? (
                      <button className="note-preview" onClick={() => window.open(note.imageData, "_blank")} type="button">
                        {/* Uploaded local data URLs are intentionally rendered without image optimization. */}
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={note.imageData} alt={note.title} />
                      </button>
                    ) : <a className="link-preview" href={note.url} target="_blank" rel="noreferrer"><span>↗</span><strong>打开外部笔记</strong><small>Notion / 语雀 / 飞书等</small></a>}
                    <div className="note-info"><span>{world?.icon} {world?.title} · {week?.title.split("·")[0]}</span><h3>{note.title}</h3><time>{new Date(note.createdAt).toLocaleDateString("zh-CN")}</time><button onClick={() => deleteNote(note.id)} type="button">删除</button></div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="empty-archive"><div>📚</div><h2>第一份笔记正在等你</h2><p>进入任意周关卡，上传图片或添加外部笔记链接。</p><button onClick={() => setView("map")} type="button">返回地图开始学习</button></div>
          )}
        </section>
      )}

      <input ref={imageInputRef} className="visually-hidden" type="file" accept="image/*" multiple onChange={handleImages} />
      <input ref={importInputRef} className="visually-hidden" type="file" accept="application/json" onChange={importArchive} />

      {noteTarget && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setNoteTarget(null); }}>
          <section className="modal note-modal" role="dialog" aria-modal="true" aria-labelledby="note-modal-title">
            <button className="modal-close" onClick={() => setNoteTarget(null)} type="button" aria-label="关闭">×</button>
            <span className="modal-icon">🔗</span>
            <span className="eyebrow dark">ADD A NOTE LINK</span>
            <h2 id="note-modal-title">添加外部电子笔记</h2>
            <p>可以放 Notion、语雀、飞书或其他笔记软件的分享链接。</p>
            <label><span>笔记名称</span><input value={linkTitle} onChange={(event) => setLinkTitle(event.target.value)} placeholder="例如：Python 第2周课堂笔记" /></label>
            <label><span>分享链接</span><input value={linkUrl} onChange={(event) => setLinkUrl(event.target.value)} placeholder="https://..." /></label>
            <button className="primary-button wide" disabled={!linkUrl.trim()} onClick={addLinkNote} type="button">保存到学习档案</button>
            <button className="upload-in-modal" onClick={() => imageInputRef.current?.click()} type="button">或者上传笔记图片</button>
          </section>
        </div>
      )}

      {celebration && (
        <div className="modal-backdrop celebration-backdrop">
          {celebration === "report" ? (
            <section className="modal report-modal" role="dialog" aria-modal="true" aria-labelledby="report-title">
              <div className="confetti" aria-hidden="true"><i /><i /><i /><i /><i /><i /></div>
              <div className="report-character"><Companion element={profile.element} name={profile.name} mood="happy" outfitTheme={selectedWorld.theme} large /></div>
              <span className="eyebrow dark">MONTH {selectedWorld.month} COMPLETED</span>
              <h2 id="report-title">恭喜通关<br />{selectedWorld.title}</h2>
              <p>{profile.name} 和你一起完成了本月全部冒险。</p>
              <div className="report-stats">
                <div><strong>{selectedTasks.length}</strong><span>完成任务</span></div>
                <div><strong>{notes.filter((note) => note.worldId === selectedWorld.id).length}</strong><span>学习笔记</span></div>
                <div><strong>{selectedWorld.outfit}</strong><span>{selectedWorld.outfitName}</span></div>
              </div>
              <button className="primary-button wide" onClick={() => setCelebration("reflection")} type="button">写下本月学习心得 →</button>
            </section>
          ) : (
            <section className="modal reflection-modal" role="dialog" aria-modal="true" aria-labelledby="reflection-title">
              <span className="modal-icon">✍️</span>
              <span className="eyebrow dark">MONTHLY REFLECTION</span>
              <h2 id="reflection-title">这一程，你有什么感受？</h2>
              <p>不需要写得完整。记录一个收获、一个困难，或者想对下个月的自己说的话。</p>
              <textarea value={reflectionDraft} onChange={(event) => setReflectionDraft(event.target.value)} placeholder="这个月我最有成就感的是……\n还想继续弄懂的是……" rows={7} autoFocus />
              <button className="primary-button wide" onClick={saveReflection} type="button">保存心得并返回地图</button>
              <button className="text-button" onClick={saveReflection} type="button">暂时不写，直接保存通关</button>
            </section>
          )}
        </div>
      )}

      {profileOpen && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setProfileOpen(false); }}>
          <section className="modal profile-modal" role="dialog" aria-modal="true" aria-labelledby="profile-title">
            <button className="modal-close" onClick={() => setProfileOpen(false)} type="button" aria-label="关闭">×</button>
            <span className="eyebrow dark">COMPANION SETTINGS</span>
            <h2 id="profile-title">角色档案</h2>
            <div className="mini-element-picker">
              <button className={draftElement === "fire" ? "selected" : ""} onClick={() => setDraftElement("fire")} type="button"><Companion element="fire" name="火属性" mood="guard" /><span>火属性</span></button>
              <button className={draftElement === "water" ? "selected" : ""} onClick={() => setDraftElement("water")} type="button"><Companion element="water" name="水属性" mood="guard" /><span>水属性</span></button>
            </div>
            <label><span>伙伴名字</span><input value={draftName} onChange={(event) => setDraftName(event.target.value)} maxLength={12} /></label>
            <button className="primary-button wide" onClick={saveProfile} type="button">保存角色档案</button>
            <p className="settings-note">更换属性不会影响学习进度和已经获得的装扮。</p>
          </section>
        </div>
      )}

      {toast && <div className="toast" role="status">✦ {toast}</div>}
    </main>
  );
}
