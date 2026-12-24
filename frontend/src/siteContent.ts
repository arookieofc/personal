import type { Project } from './types'
import terminal from './art/niubash.svg'
import toolbox from './art/winuxcmd.svg'
import chip from './art/rubash.svg'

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
  { date: '2026.11', title: 'OpenIDEA 协作者', text: '参与版本控制、终端、Agent 和 Markdown 模块的开发，评审社区提交。' },
  { date: '2026.09', title: 'Niubash 上架 WinGet', text: '为 Windows 用户提供安装包，并接入 Windows Terminal。' },
  { date: '2026.06', title: '跨平台开源贡献', text: '为 uutils 和 Microsoft 的 coreutils 修复符号链接与 PowerShell 兼容问题。' },
  { date: '2026.01', title: '开始维护 unixwin 工具链', text: '从 WinuxCmd 的命令实现开始，随后参与 Niubash 和 rubash 的开发。' },
  { date: '2024.10', title: '开始在 GitHub 写代码', text: '从数据结构和 Java 课程项目开始记录学习过程。' },
]

export const upstream = [
  ['l0ng-ai/openidea', '版本控制、终端与 Agent'],
  ['uutils/coreutils', 'Windows 目录符号链接'],
  ['microsoft/coreutils', '命令兼容与安装脚本'],
  ['nushell/reedline', '补全菜单的描述位置'],
]

export const projects: Project[] = [
  {
    id: 14,
    name: 'niubash',
    category: '终端工具',
    description: '在 Windows 上运行 Bash 脚本，无需 WSL。',
    url: '',
    repoUrl: 'https://github.com/unixwin/niubash',
    techStack: 'Rust, Shell, Bash, WinuxCmd, niu-git',
    artwork: terminal,
  },
  {
    id: 6,
    name: 'WinuxCmd',
    category: '终端工具',
    description: '为 Windows 提供原生的 grep、sed 和 find。',
    url: '',
    repoUrl: 'https://github.com/unixwin/WinuxCmd',
    techStack: 'Rust, C++, Windows CLI, Terminal',
    artwork: toolbox,
  },
  {
    id: 8,
    name: 'rubash',
    category: '终端工具',
    description: '用 Rust 写的可嵌入式 Bash 5.3 兼容引擎。',
    url: 'https://crates.io/crates/rubash',
    repoUrl: 'https://github.com/unixwin/rubash',
    techStack: 'Rust, Shell, Bash, Parser, Executor, POSIX',
    artwork: chip,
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
