import type { Project } from './types'
import terminal from './art/niubash.svg'
import toolbox from './art/winuxcmd.svg'
import chip from './art/rubash.svg'
import workbench from './art/mio.svg'

export const GITHUB_URL = 'https://github.com/arookieofc'
export const CONTACT_EMAIL = 'arookieofc@gmail.com'

export const organizations = ['unixwin', 'ai-cqut', 'EfficiencAI']

export const resumeSkillGroups = [
  { title: '后端工程', items: ['Java Spring', 'Rust', 'REST API', 'JWT', 'MySQL', 'DDD'] },
  { title: 'AI Agent', items: ['RAG', 'MCP', 'Tool Calling', 'LLM Gateway', '工作流编排'] },
  { title: '前端与全栈', items: ['React', 'TypeScript', 'Vite', '后台系统', '内容管理'] },
  { title: '系统与工具', items: ['C++', 'Shell', 'Windows CLI', '消息队列', '开发者工具'] },
]

export const awardCertificates = [
  {
    title: '第十五届蓝桥杯全国总决赛优秀奖',
    subtitle: 'Java 软件开发大学 B 组',
    date: '2024-06-02',
    imageUrl: '/award-bluebridge-2024.jpg',
  },
  {
    title: '第二十七届中国机器人及人工智能大赛全国总决赛一等奖',
    subtitle: '重庆理工大学代表队 · 机器人任务挑战赛（自主巡航）',
    date: '2025-08',
    imageUrl: '/award-craic-2025.png',
  },
]

export const timeline = [
  { date: '2026.12', title: 'Mio（澪）Agent 工作台', text: '基于 Orca 二开的任务级 Agent 工作台，性能/内存优化与移动端配套，已发布 38 个 release。' },
  { date: '2026.11', title: 'OpenIDEA 协作者', text: '参与版本控制、终端、Agent 和 Markdown 模块的开发，评审社区提交。' },
  { date: '2026.09', title: 'Niubash 上架 WinGet', text: '为 Windows 用户提供安装包，并接入 Windows Terminal。' },
  { date: '2026.06', title: '跨平台开源贡献', text: '为 uutils 和 Microsoft 的 coreutils 修复符号链接与 PowerShell 兼容问题。' },
  { date: '2026.01', title: '开始维护 unixwin 工具链', text: '从 WinuxCmd 的命令实现开始，随后参与 Niubash 和 rubash 的开发。' },
  { date: '2024.10', title: '开始在 GitHub 写代码', text: '从数据结构和 Java 课程项目开始记录学习过程。' },
]

export const upstream = [
  ['l0ng-ai/openidea', '核心贡献者 · 202 个 PR 已合入（17.3K★）'],
  ['microsoft/coreutils', '3 个 PR 已合入 · 命令兼容与安装脚本'],
  ['uutils/coreutils', '1 个 PR 已合入 · Windows 目录符号链接'],
  ['nushell/reedline', '1 个 PR 已合入 · 补全菜单的描述位置'],
  ['stablyai/orca', '1 个 PR 已合入 · Agent 工作台上游'],
]

// 核实版指标（2026-12-27，GitHub / npm 公开数据）
export const metrics = [
  {
    value: '300K+',
    label: 'Niubash 载荷分发量',
    note: '经 dsh-ops 随包分发，npm 下载口径，2026 年 11 月以来；Niubash 为其 Windows 默认 Bash 运行时',
    href: 'https://github.com/T-Auto/dsh-ops',
  },
  {
    value: '202',
    label: 'openidea 已合入 PR',
    note: 'l0ng-ai/openidea（17.3K★）非作者贡献者中居首',
    href: 'https://github.com/l0ng-ai/openidea/pulls?q=is%3Apr+author%3Aarookieofc-dev+is%3Amerged',
  },
  {
    value: '83/83',
    label: 'GNU Bash 测试套件',
    note: 'rubash 对齐 Bash 5.3.20，全部套件通过',
    href: 'https://github.com/unixwin/rubash',
  },
  {
    value: '16 MB',
    label: 'Niubash 安装体积',
    note: '对比 Git Bash 约 440 MB（项目实测）',
    href: 'https://github.com/unixwin/niubash',
  },
]

export const recognitionCards = [
  {
    title: 'OpenAI Codex for Open Source',
    text: '入选维护者 · 6 个月 ChatGPT Pro（2026）',
    imageUrl: '/recognition-codex-oss.png',
    alt: 'OpenAI Codex for Open Source 入选邮件：You’re in，6 个月 ChatGPT Pro',
  },
  {
    title: 'Qoder Developer Pass (Ultra)',
    text: 'Open Source Pass · 致谢对 l0ng-ai/openidea 的贡献（2026）',
    imageUrl: '/recognition-qoder-pass.png',
    alt: 'Qoder Developer Pass 卡片：@arookieofc，Ultra，1 个月，20,000 Credits',
  },
]

export const recognition = [
  'OpenAI Codex for Open Source — 入选维护者，6 个月 ChatGPT Pro（2026，openidea 贡献）',
  'Qoder Developer Pass (Ultra) — Open Source Pass（2026，openidea 贡献）',
  '小米 MiMo Orbit — 入选计划成员（2026）',
]

export const experience = [
  { title: '百度智能云（百智智慧）', text: '软件工程实习 · Agent 开发' },
  { title: '苏州汇川技术', text: '软件工程实习' },
]

export const awards = ['挑战杯获奖', '机器人国赛一等奖', '蓝桥杯优秀奖']

export const projects: Project[] = [
  {
    id: 14,
    name: 'niubash',
    category: '终端工具',
    description: '在 Windows 上原生运行 Bash 脚本，无需 WSL/MSYS。自 1.5 起为 dsh-ops 默认 Bash 载荷，2026 年 11 月以来分发 30 万+（npm 口径）。',
    url: '',
    repoUrl: 'https://github.com/unixwin/niubash',
    techStack: 'Rust, Shell, Bash, WinuxCmd, niu-git',
    artwork: terminal,
  },
  {
    id: 6,
    name: 'WinuxCmd',
    category: '终端工具',
    description: '为 Windows 提供原生的 grep、sed 和 find，命令行为以 GNU 原版为 oracle 做差分对齐。',
    url: '',
    repoUrl: 'https://github.com/unixwin/WinuxCmd',
    techStack: 'Rust, C++, Windows CLI, Terminal',
    artwork: toolbox,
  },
  {
    id: 8,
    name: 'rubash',
    category: '终端工具',
    description: '用 Rust 写的可嵌入式 Bash 兼容引擎，对齐 Bash 5.3.20，通过 83/83 GNU Bash 测试套件。',
    url: 'https://crates.io/crates/rubash',
    repoUrl: 'https://github.com/unixwin/rubash',
    techStack: 'Rust, Shell, Bash, Parser, Executor, POSIX',
    artwork: chip,
  },
  {
    id: 15,
    name: 'Mio',
    category: 'AI Agent 工作台',
    description: '运行、审查与协调 AI 编码 Agent 的桌面工作台（澪）：每个任务独立 worktree，diff 上线前逐份审查。基于 Orca 二开，已发布 38 个 release。',
    url: 'https://github.com/arookieofc-ai/mio/releases',
    repoUrl: 'https://github.com/arookieofc-ai/mio',
    techStack: 'TypeScript, Electron, Node.js, Git Worktree, SSH, Performance',
    artwork: workbench,
  },
  {
    id: 3,
    name: 'AIGateway',
    category: '智能应用',
    description: '为多租户模型调用做鉴权、限流、Token 配额和用量审计。',
    url: '',
    repoUrl: 'https://github.com/arookieofc/AI_Gateway',
    techStack: 'Rust, Axum, Tokio, Redis, PostgreSQL, SQLx, Reqwest, SSE, DDD',
  },
  {
    id: 4,
    name: 'ferryllm',
    category: '智能应用',
    description: '用统一的中间表示转换 OpenAI 与 Anthropic 的请求和流式响应。',
    url: 'https://docs.rs/ferryllm/latest/ferryllm/',
    repoUrl: 'https://github.com/arookieofc-dev/ferryllm',
    techStack: 'Rust, LLM, OpenAI API, Anthropic, Tool Calling',
  },
  {
    id: 12,
    name: 'Advisor AI Platform',
    category: '智能应用',
    description: '把学生事务管理、知识检索与智能问答整合到辅导员工作台。',
    url: '',
    repoUrl: 'https://github.com/ai-cqut/advisor-ai-platform',
    techStack: 'React, Spring Boot, Python, RAG, PostgreSQL, pgvector',
  },
  {
    id: 13,
    name: 'arookieofcDB',
    category: '系统与后端',
    description: '用 Rust 实现一个支持预写日志、B+ 树和崩溃恢复的键值数据库。',
    url: '',
    repoUrl: 'https://github.com/arookieofc/arookieofcDB',
    techStack: 'Rust, KV Store, WAL, B+Tree, Checkpoint, IoC',
  },
  {
    id: 5,
    name: 'cxxmcp',
    category: '智能应用',
    description: 'C++ 的 MCP 开发工具包，提供 JSON-RPC、传输层和协议校验。',
    url: '',
    repoUrl: 'https://github.com/arookieofc-dev/cxxmcp',
    techStack: 'C++, MCP, JSON-RPC, SDK, CMake',
  },
  {
    id: 2,
    name: 'rust-spring',
    category: '系统与后端',
    description: '在 Rust 中尝试 Spring 风格的依赖注入、配置与路由宏。',
    url: '',
    repoUrl: '',
    techStack: 'Rust, Procedural Macro, IoC, HTTP Server',
  },
  {
    id: 11,
    name: 'arookieofcMQ',
    category: '系统与后端',
    description: '一套用 Rust 练习消息生产、消费、队列持久化的实现。',
    url: '',
    repoUrl: 'https://github.com/arookieofc/arookieofcMQ',
    techStack: 'Rust, Message Queue, Producer Consumer, Storage',
  },
  {
    id: 7,
    name: 'WinuxSH',
    category: '终端工具',
    description: '早期的 Windows Shell 实验，探索交互补全、脚本解析和插件。',
    url: '',
    repoUrl: 'https://github.com/unixwin/niubash',
    techStack: 'Rust, Shell, Parser, Plugin, Windows',
  },
  {
    id: 9,
    name: 'Agentic RAG Tool System',
    category: '智能应用',
    description: '把向量检索、重排和权限校验封装成 Agent 可以调用的工具。',
    url: '',
    repoUrl: '',
    techStack: 'RAG, MCP, Agent Tool, Vector Search, CLI',
  },
  {
    id: 10,
    name: 'arookieofcOS',
    category: '桌面与前端',
    description: '用 Tauri 和 React 探索文件管理、终端和系统监控。',
    url: '',
    repoUrl: 'https://github.com/arookieofc/arookieofcOS',
    techStack: 'Tauri, React, Rust, IPC, Desktop',
  },
  {
    id: 1,
    name: 'Personal Blog Studio',
    category: '桌面与前端',
    description: '用 React 和 Markdown 搭建的个人站点，包含作品集、技术文章和在线简历。',
    url: '',
    repoUrl: 'https://github.com/arookieofc/personal',
    techStack: 'React, TypeScript, Vite, Static Site',
  },
]

export const featured = projects.filter(project => project.artwork)

export function projectSlug(project: Pick<Project, 'id' | 'name'>) {
  const slug = project.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
  return slug || String(project.id)
}

export function splitTechStack(value: string) {
  return value.split(',').map((item) => item.trim()).filter(Boolean)
}

export function projectTitle(project: Project) {
  return project.name === 'niubash' ? 'Niubash' : project.name
}
