export type ProjectDiagram = {
  title: string
  layers: { title: string; items: string[] }[]
  relations: string[]
}

type ProjectCase = {
  focus: string
  challenge: string
  solution: string
  impact: string
  diagrams: ProjectDiagram[]
  dataFlow: string[]
  highlights: string[]
  details: string[]
  decisions: string[]
}

export const projectCases = {
  niubash: {
    focus: '跨平台的 Bash 兼容 Shell',
    challenge: '同一份 Bash 脚本在 Windows 上执行时，需要处理本地路径、Unix 命令、管道和 Git 调用。',
    solution: '用 Rust 解析并执行脚本。WinuxCmd 提供 Unix 命令，niu-git 负责 Git 调用，平台适配层处理系统差异。',
    impact: 'Windows 用户可以通过 WinGet 安装 Niubash，在本地终端运行 Bash 脚本。',
    diagrams: [
      {
        title: '技术架构图',
        layers: [
          { title: '用户入口层', items: ['niubash CLI', '交互式 REPL', '脚本执行'] },
          { title: '语法前端层', items: ['Lexer', 'Parser', 'AST'] },
          { title: '执行语义层', items: ['Executor', '展开', '重定向', '管道', '作业控制'] },
          { title: '命令与工具层', items: ['WinuxCmd 命令集', 'niu-git', '内建命令'] },
          { title: '平台适配层', items: ['Windows', 'Linux', 'Android', 'macOS', '鸿蒙'] },
        ],
        relations: ['读取脚本和命令', '解析语法树', '调度命令执行', '调用平台接口'],
      },
    ],
    dataFlow: ['用户输入命令', '解析为 AST', '执行器调度内建 / 外部命令', 'WinuxCmd 提供命令实现', '返回结果'],
    highlights: ['Bash 语法', '原生跨平台执行', 'WinuxCmd 与 niu-git', 'WinGet 安装'],
    details: [
      '在 Windows 上运行 winget install --id Unixwin.Niubash 安装。',
      '交互模式和脚本模式共用解析器与执行器。',
      'WinuxCmd 提供 Unix 命令，niu-git 处理 Git 操作。',
    ],
    decisions: ['直接调用系统接口，Windows 环境下无需安装 WSL。', '将 Bash 语法解析与命令实现分开，分别测试脚本行为和命令输出。'],
  },
  WinuxCmd: {
    focus: 'Windows 原生 Unix 命令集',
    challenge: '在 Windows 路径上运行 grep、sed 和 find，需要兼顾 GNU 参数语义、管道输入与退出码。',
    solution: 'WinuxCmd 2.0 保留 C++ 分发器，通过 C ABI 接入 Rust 命令库。两部分静态链接为一个可执行文件。',
    impact: '同一程序可以按命令名调用，也可以通过 winuxcmd grep 等子命令放进已有脚本。',
    diagrams: [
      {
        title: '技术架构图',
        layers: [
          { title: '命令入口', items: ['PowerShell', 'cmd', '命令链接', 'winuxcmd.exe'] },
          { title: 'C++ 前端', items: ['命令注册表', '参数策略', '帮助与版本', '命令分发'] },
          { title: 'C ABI 桥接', items: ['rust2_bridge', 'winuxcmd_ffi', 'winuxcmd_run', 'winuxcmd_run_stream'] },
          { title: 'Rust 命令库', items: ['winux-cmds', 'run(args, &mut Io, &Ctx)', 'CmdResult'] },
          { title: '共享能力', items: ['winux-core', 'HostServices', '路径处理', 'winux-regex', 'PCRE2'] },
        ],
        relations: ['Shell 启动程序', '分发器为 Rust 命令选择入口', '桥接参数与输入输出', '命令调用共享模块'],
      },
    ],
    dataFlow: ['Shell 传入命令和参数', '分发器选择命令实现', '按需读取管道输入', '处理文件或文本', '写出结果并返回退出码'],
    highlights: ['Windows 原生可执行文件', 'C++ 命令分发', 'Rust 命令核心', 'GNU 行为对照测试'],
    details: [
      '通过命令名或 winuxcmd <command> 调用 grep、sed、find 等工具，参数可直接使用 Windows 路径。',
      'C++ 前端读取命令元数据并处理帮助与版本选项，再通过 C ABI 调用 Rust 实现。',
      'winuxcmd_run_stream 让命令按需读取标准输入，长管道可以分批处理数据。',
      'winux-regex 实现基本和扩展正则表达式，grep -P 使用 PCRE2。',
    ],
    decisions: [
      '将 Rust 命令库静态链接进 winuxcmd.exe，用户只需安装一个程序。',
      '每次调用独立传入输入输出、工作目录和环境，命令返回退出码。',
      '迁移命令时对比 GNU 工具和新旧版本的输出，按字节检查差异。',
    ],
  },
  rubash: {
    focus: '用 Rust 实现 Bash 兼容引擎',
    challenge: '同一条命令的引号、变量展开和重定向顺序都会影响最终输出，脚本也依赖退出码。',
    solution: '将词法分析、语法树、执行器和内建命令分开实现，使用 GNU Bash 上游测试套件核对行为。',
    impact: '测试可以复现具体命令的兼容性差异，并在后续修改时检查回归。',
    diagrams: [
      {
        title: '技术架构图',
        layers: [
          { title: '命令入口层', items: ['src/main.rs', 'interactive input', 'script runner', 'crates.io binary'] },
          { title: '语法前端层', items: ['src/lexer', 'src/parser', 'tokens', 'AST', 'control flow parsing'] },
          { title: '执行语义层', items: ['执行器', '变量展开', '重定向', '管道'] },
          { title: '命令能力层', items: ['内建命令', '外部命令', '环境变量', '退出码'] },
          { title: '兼容测试层', items: ['third_party/bash', 'run-bash-upstream-tests.sh', '独立的 HOME 与 TMPDIR'] },
        ],
        relations: ['CLI 读取命令', 'tokens 解析为 AST', 'AST 执行展开/重定向', '命令行为用 upstream tests 校验'],
      },
    ],
    dataFlow: ['用户输入命令', '词法分析生成 token', '解析为 AST', '执行重定向和内建/外部命令', '返回退出码和输出'],
    highlights: ['GNU Bash Rust 重写', '上游 Bash 测试 runner', 'crates.io 发布'],
    details: ['词法分析、语法树、执行器和内建命令分成独立模块。', '运行上游 Bash 测试时隔离工作目录、HOME 和 TMPDIR，便于复现差异。', '使用回归样例覆盖变量展开、控制流、管道和作业控制。'],
    decisions: ['按语法和执行阶段拆分模块，方便定位兼容性问题。', '沿用 GNU Bash 的测试用例作为行为基准。'],
  },
  Mio: {
    focus: 'AI 编码 Agent 工作台（澪）',
    challenge: '多个编码 Agent 并行改同一个仓库时，改动互相踩踏、过程不可见，最后只能对着一堆 diff 猜发生了什么。把全部编码交给 AI 是黑盒，这是我做 Mio 的原因。',
    solution: '基于 stablyai/orca 二开：每个任务独立 Git worktree、终端与浏览器，Agent 并行运行，diff 上线前逐份审查。我的增量是性能/内存优化循环、移动端配套与发布工程。',
    impact: '已发布 38 个 release（macOS / Windows / Linux），日常用来调度与审查多个 Agent 的并行任务，离开工位也能用移动端盯进度。',
    diagrams: [
      {
        title: '技术架构图',
        layers: [
          { title: '任务层', items: ['独立 worktree', '任务终端', '任务浏览器', 'Review 闭环'] },
          { title: 'Agent 层', items: ['Claude Code', 'Codex', 'Cursor CLI', '任意终端 Agent'] },
          { title: '执行层', items: ['本机', 'SSH 远程主机', 'Remote Mio Server', '云端环境'] },
          { title: '配套层', items: ['移动端 companion', '会话历史', '配置迁移', '自动更新发布'] },
        ],
        relations: ['任务隔离到 worktree', 'Agent 在终端中执行', 'diff 回到审查界面', '合并或丢弃由人决定'],
      },
    ],
    dataFlow: ['创建任务并分配 worktree', 'Agent 并行执行', '实时看终端与改动', '逐份审查 diff', '提交、提 PR 或丢弃'],
    highlights: ['审查优先，拒绝黑盒', '任务级 worktree 隔离', '基准驱动的性能/内存优化', '38 个 release'],
    details: [
      '结构化 Chat UI 与原始终端两种模式，同一会话可切换查看。',
      '性能优化按批次推进：消除热路径上的同步文件系统调用与阻塞式 SQLite I/O，每批先对记录的基线验证再落地。',
      '支持 SSH 远程目标与移动端配套，UI 在本地、执行在该在的机器上。',
      '上游为 stablyai/orca（MIT），Mio 的定位是我的增量：优化、配套与发布节奏。',
    ],
    decisions: [
      '以 task 而非 project 为单位组织 Agent，项目由各个 task 组成。',
      '明说 fork 上游、只讲增量，作品集与仓库口径一致。',
      '优化用自动化压测与基线数据驱动，不靠感觉调参。',
    ],
  },
  AIGateway: {
    focus: '多租户模型网关与用量结算',
    challenge: '流式请求结束后才能得知实际 Token 用量。请求开始前要执行限流和配额检查，中途失败时还要退回预扣额度。',
    solution: 'Axum 中间件完成鉴权与限流，ChatAppService 选择模型服务。Redis 负责预扣配额，PostgreSQL 保存结算和审计记录。',
    impact: '流式与非流式请求共用租户配额，管理员可以按请求核对用量。',
    diagrams: [
      {
        title: '技术架构图',
        layers: [
          { title: '运行时与框架', items: ['Rust 2021', 'Tokio async runtime', 'Axum 0.7', 'tracing / env-filter'] },
          { title: '网关接入层', items: ['Axum Router', 'request_id', 'auth middleware', 'rate_limit middleware', 'UnifiedJson / validator'] },
          { title: '应用编排层', items: ['ChatAppService', 'ProviderRouter', 'ChatGateway port', 'retry + backoff', 'SSE usage channel'] },
          { title: '治理与持久化', items: ['Redis Lua sliding window', 'Redis token quota', 'SQLx migrations', 'Tenant / Usage / Audit DAO'] },
          { title: '外部技术依赖', items: ['Redis', 'PostgreSQL', 'OpenAI-compatible API', 'reqwest client', 'upstream SSE stream'] },
        ],
        relations: ['HTTP / JSON / SSE', '中间件生成 TenantIdentity', '领域端口 + 重试编排', 'Redis / SQLx / Reqwest 适配'],
      },
    ],
    dataFlow: [
      '请求进入 Axum Router',
      'request_id、auth、rate_limit 中间件生成 TenantIdentity 并执行多维限流',
      'handler 校验 JSON、估算 token 并预扣 Redis 配额',
      'ChatAppService 通过 ProviderRouter 选择 ChatGateway 并重试调用',
      '非流式写入 token_usage_records，流式通过 usage oneshot 异步补扣/回滚',
      'SSE raw/done/error 或 JSON 响应返回客户端',
    ],
    highlights: ['租户鉴权', 'Redis 滑动窗口限流', 'Token 配额预扣与结算', 'SSE 流式转发'],
    details: [
      '网关提供 /v1/health、/v1/chat/completions 和 /v1/chat/stream 三个入口。',
      '认证中间件从 PostgreSQL 读取租户信息，使用 Argon2 校验 API Key，并支持管理密钥。',
      '限流中间件按租户、路由和模型建立 Redis 有序集合，Lua 脚本计算窗口内的剩余额度。',
      '请求发出前预扣当日配额，收到实际用量后补扣或退回，结算结果写入 token_usage_records。',
      'OpenAICompatibleGateway 使用 reqwest 转发请求，处理 SSE 分块、超时和保活。',
    ],
    decisions: [
      '领域层定义端口，外层的 HTTP、存储和模型适配器负责实现。',
      'Redis 保存限流和配额状态，PostgreSQL 保存租户、用量和审计记录。',
      '流式响应通过独立通道回传最终用量，允许客户端先收到首个数据块。',
    ],
  },
  ferryllm: {
    focus: 'LLM 协议中间件',
    challenge: '各模型接口使用不同的消息结构、工具调用格式和流式事件。',
    solution: '把请求转换为统一的中间表示，再交给路由器和模型适配器。响应按调用方的协议返回。',
    impact: '客户端可以切换模型服务，同时沿用已有的工具调用和流式响应接口。',
    diagrams: [
      {
        title: '技术架构图',
        layers: [
          { title: '桌面与客户端层', items: ['Tauri GUI', 'CLI', 'Codex / Claude Code / OpenCode / VS Code Launcher'] },
          { title: 'HTTP 协议入口', items: ['/v1/chat/completions', '/v1/responses', '/responses', '/v1/messages', '/v1/models', '/metrics'] },
          { title: 'Gateway Core', items: ['server.rs', 'entry/', 'config.rs', 'router.rs', 'provider probes', 'usage logs'] },
          { title: '统一中间表示', items: ['ir.rs', 'adapter.rs', 'model rewrite', 'prompt cache', 'reasoning policy', 'tool calling'] },
          { title: 'Provider 适配层', items: ['OpenAI-compatible', 'OpenAI Responses', 'Anthropic', 'Gemini feature', 'stream normalization'] },
        ],
        relations: ['本地 GUI/CLI 请求', 'Axum endpoint 路由', '转换到统一 IR', 'Provider adapter 调用并归一流式输出'],
      },
    ],
    dataFlow: ['客户端请求', '解析为统一 IR', '选择 Provider', '转换为目标协议', '归一化响应返回'],
    highlights: [
      'Tauri 桌面 GUI + Rust Gateway Core',
      'OpenAI / Responses / Anthropic 协议入口',
      'Provider 探活与 metrics',
      '多客户端 Launcher',
    ],
    details: [
      'Axum 暴露 /v1/chat/completions、/v1/responses、/responses、/v1/messages、/v1/models、/health、/readyz、/metrics。',
      '核心模块包含 adapter.rs、ir.rs、router.rs、server.rs、config.rs、entry/ 和 adapters/。',
      '支持模型重写、prompt cache、reasoning policy、usage logs 和 launcher env 注入。',
    ],
    decisions: [
      'GUI、CLI 和 IDE/Agent 客户端共用 Rust gateway core，避免多处重复协议适配。',
      '先转换到统一 IR，再由 router/provider adapter 处理 OpenAI-compatible、Responses、Anthropic 等差异。',
      '本地 gateway 负责协议归一、健康检查和可观测性，客户端只关心统一入口。',
    ],
  },
  'Advisor AI Platform': {
    focus: '辅导员学生工作台',
    challenge: '处理考勤异常时，辅导员需要同时查看学生档案、签到记录、历史工单和相关规定。',
    solution: '用学号关联档案、班级、考勤和工单。问答助手检索知识库，再按角色权限查询业务记录。',
    impact: '辅导员可以在学生详情页追踪签到和工单，管理员可以核查操作记录。',
    diagrams: [
      {
        title: '业务架构图',
        layers: [
          { title: '角色与入口', items: ['ADMIN 管理员', 'ADVISOR 辅导员', 'MONITOR 班委/考勤员', '工作台', '学生管理', '打卡/课堂考勤', '知识库与 AI 对话'] },
          { title: '学生主线业务', items: ['学生档案', 'Excel 导入与批次', '重复学号处理', '班级/辅导员归属', '学生详情', '签到摘要/明细'] },
          { title: '日常管理', items: ['打卡活动', '课程排课', '课堂考勤记录', '异常处理', '考勤工单审核', '用户反馈'] },
          { title: 'AI 辅助业务', items: ['会话与消息', 'RAG 知识库', 'Memory 长期记忆', 'Agent 工具调用', '学生/考勤内部接口', 'MCP message'] },
          { title: '权限与审计', items: ['JWT 登录鉴权', '角色路由控制', '写入风控', '审计日志', '监控中心'] },
          { title: '数据存储', items: ['学生档案与导入批次', '签到与考勤数据', '工单与异常记录', '知识库文档与向量', '聊天记录和引用'] },
        ],
        relations: ['按角色进入工作台', '从学生档案查看考勤', '查询相关政策和记录', '按权限访问业务接口', '保存审计记录'],
      },
      {
        title: '技术架构图',
        layers: [
          { title: '用户与桌面层', items: ['React + TypeScript + Ant Design', 'Tauri v2 shell', 'auth store', 'chat/RAG/student/check-in/audit/monitor pages'] },
          { title: '统一网关层', items: ['Spring Cloud Gateway', '/api route', 'JWT 协同', 'risk-control precheck', 'trace / metrics'] },
          { title: '业务微服务层', items: ['auth-service', 'chat-service', 'rag-service', 'memory-service', 'audit-service', 'student/teacher/check-in/feedback-service'] },
          { title: 'AI 编排层', items: ['Python FastAPI agent', 'ChatStreamService', 'RAG indexing', 'tool calling', 'memory context'] },
          { title: '模型治理层', items: ['backend/ai-gateway', 'OpenAI-compatible provider', 'model routing', 'rate limit', 'token usage audit'] },
          { title: '基础设施层', items: ['PostgreSQL + pgvector', 'Redis', 'Kafka', 'Nacos', 'Jaeger', 'Prometheus / Grafana', 'Ollama bge-m3'] },
        ],
        relations: ['前端统一访问 /api', 'gateway 路由并风控', '微服务调用 agent / 内部 API', 'Agent 调用 RAG/Tools/Memory', '模型治理与基础设施支撑'],
      },
    ],
    dataFlow: ['按角色进入工作台', '录入学生档案和班级', '记录签到、考勤和异常工单', '结合政策和学生记录查询', '保存操作记录'],
    highlights: ['学生档案', 'Excel 批量导入', '打卡与课堂考勤', '知识库问答', '角色权限和审计'],
    details: [
      '按角色展示学生管理、考勤、知识库、AI 对话、审计日志和监控等功能。',
      '导入学生名单时检查重复学号，记录班级和辅导员归属。',
      '考勤流程涵盖排课、点名、异常登记和工单审核。',
      'chat-service 通过 Agent 调用知识库、长期记忆及学生和考勤接口，辅助辅导员查询。',
    ],
    decisions: ['以学生档案关联班级、签到、考勤和异常工单。', '按管理员、辅导员和班委划分权限，结合前端路由与后端 PreAuthorize 校验。', 'Agent 通过工具读取业务数据，写入操作保留审计记录。'],
  },
  arookieofcDB: {
    focus: 'Rust KV 数据库引擎',
    challenge: '程序意外退出后，需要恢复尚未写入索引文件的变更，同时避免重复应用已保存的操作。',
    solution: '写入时先追加 WAL 并同步到磁盘，再更新 B+Tree。恢复时从检查点开始，按序重放后续日志。',
    impact: '检查点限定日志重放范围，命令行通过 set、get 和 delete 访问存储引擎。',
    diagrams: [
      {
        title: '技术架构图',
        layers: [
          { title: '交互与命令层', items: ['main.rs', 'Cli::run', 'set/get/delete builtins', 'CommandExecutor'] },
          { title: '轻量 IoC 层', items: ['Application::run', 'ApplicationContext', 'DefaultListableBeanFactory', 'inventory registry', 'macros crate'] },
          { title: '数据库引擎层', items: ['DbEngine', 'set/get/delete', 'Arc<RwLock<BPlusTree>>', 'Mutex<WalManager>', 'SharedDbEngine'] },
          { title: '索引与存储层', items: ['BPlusTree', 'leaf/internal nodes', 'data.bpt', 'sync/load_from_disk', 'iter/contains/len'] },
          { title: 'WAL 与恢复层', items: ['WalManager', 'WalHeader', 'LogEntry', 'CRC32', 'file roll', '64KB buffer', 'WalReader replay'] },
          { title: '一致性控制层', items: ['CheckpointManager', 'checkpoint sequence', 'cleanup_old_files', 'recover_from_wal', 'trade-off: consistency first'] },
        ],
        relations: ['CLI 解析命令', 'IoC 初始化组件', '引擎先写 WAL 再改索引', 'B+Tree 持久化数据页', 'WAL replay 与 checkpoint 恢复'],
      },
    ],
    dataFlow: [
      'CLI 输入 set/get/delete',
      '命令解析并调用 DbEngine',
      '写请求追加 LogEntry 并 fsync',
      '更新 B+Tree 索引并可 sync 到 data.bpt',
      '启动时加载 checkpoint 并 replay WAL',
    ],
    highlights: ['Rust 2024 KV 引擎', 'WAL 追加日志', 'B+Tree 索引持久化', 'Checkpoint 恢复', 'inventory 编译期 IoC'],
    details: [
      'DbEngine 使用 Arc<RwLock<BPlusTree>> 保存索引，用 Mutex<WalManager> 串行化 WAL 写入。',
      'WalManager 自管 000001.wal 文件、固定 header、变长 LogEntry、CRC32、64KB buffer、文件滚动和 sequence 恢复。',
      '命令层包含 set/get/delete builtins，执行流程按 register_args -> parse -> execute 拆分。',
    ],
    decisions: [
      '写操作先追加日志并执行 fsync，再更新索引。',
      '恢复时读取检查点，只重放序列号更大的日志条目。',
      '借用 rust-spring 的注册方式，通过 inventory 和 ApplicationContext 组装组件。',
    ],
  },
  cxxmcp: {
    focus: 'C++ MCP SDK',
    challenge: 'C++ 应用接入 MCP 时，需要处理消息校验、传输方式以及客户端和服务端的生命周期。',
    solution: '为 JSON-RPC 消息定义类型，通过传输接口连接请求处理器和工具注册表。',
    impact: '开发者可以按需链接客户端或服务端模块，并在构建时选择传输协议。',
    diagrams: [
      {
        title: '技术架构图',
        layers: [
          { title: '包与目标层', items: ['cxxmcp::sdk', 'protocol', 'transport', 'handler', 'peer', 'service', 'auth'] },
          { title: '协议建模层', items: ['MCP typed models', 'JSON-RPC', 'requests / notifications', 'schema helpers'] },
          { title: 'SDK 运行层', items: ['Server registry', 'Client SDK', 'typed handler', 'task-aware call', 'async helpers'] },
          { title: '传输层', items: ['stdio', 'process stdio', 'Streamable HTTP', 'legacy SSE', 'WebSocket'] },
          { title: '构建与测试', items: ['CMake options', 'HTTP / WebSocket / Auth', '服务端协议测试', '客户端协议测试'] },
        ],
        relations: ['CMake target 暴露 API', '序列化 JSON-RPC', 'SDK 调用传输抽象', '传输与认证能力受 feature gate 约束'],
      },
    ],
    dataFlow: ['调用 SDK API', '序列化 JSON-RPC', '通过传输层发送', '解析响应/通知', '回调业务处理器'],
    highlights: ['C++17', 'JSON-RPC 类型模型', '客户端与服务端 SDK', '多种传输协议', '可选认证模块'],
    details: [
      'CMake package targets 包含 cxxmcp::protocol、transport、handler、peer、service、client、server、auth、sdk。',
      'Server SDK 提供 tool/prompt/resource registry、typed handler、task-aware call 和 notifications。',
      'Client SDK 覆盖 HTTP、stdio、process stdio、async helpers、roots、sampling、elicitation、tasks。',
    ],
    decisions: [
      '用 C++17 保持 SDK 可集成性和较低工具链门槛。',
      '围绕 JSON-RPC typed model 建协议对象，避免松散字符串处理。',
      '通过 CMake option 管理 HTTP、WebSocket、Auth、Client、Server 等可选能力。',
    ],
  },
  'rust-spring': {
    focus: 'Rust 后端框架实验',
    challenge: '在 Rust 项目中启用依赖注入时，需要保留编译期类型检查，并减少重复的配置代码。',
    solution: '用过程宏生成组件注册信息。启动器加载配置、创建容器，再注册路由和启动服务。',
    impact: '应用可以用注解声明组件，通过同一个入口完成配置和依赖注入。',
    diagrams: [
      {
        title: '技术架构图',
        layers: [
          { title: '用户入口层', items: ['spring-boot', 'example', 'initializer', 'SpringApplication 风格启动'] },
          { title: '宏与声明层', items: ['spring-macro', '#[Component]', '#[autowired]', '#[Bean]', '#[Value]'] },
          { title: '容器核心层', items: ['spring-core', 'spring-beans', 'spring-context', 'Bean 注册', '依赖注入'] },
          { title: '配置与表达式层', items: ['application.properties', 'profile properties', 'SPRING_PROP_*', 'spring-expression', 'spring-util'] },
          { title: '生态扩展层', items: ['spring-aop', 'spring-data', 'spring-web', 'HTTP layer roadmap'] },
        ],
        relations: ['启动扫描声明', '宏展开为注册信息', '容器读取配置并注入', '核心能力向生态 crate 扩展'],
      },
    ],
    dataFlow: ['扫描注解组件', '注册 Bean 与路由', '注入配置和依赖', '启动 HTTP Server', '分发请求到 Handler'],
    highlights: ['Cargo workspace', '注解式 IoC', 'spring-boot 启动入口', '多来源配置'],
    details: [
      'Cargo workspace 拆成 spring-core、spring-beans、spring-context、spring-aop、spring-expression、spring-util、spring-macro、spring-boot、spring-data、spring-web、example、initializer。',
      '过程宏表达 Component、autowired、Bean、Scope、Lazy、Value 等 Spring 语义。',
      '配置加载覆盖 application.properties、profile properties 和 SPRING_PROP_* 环境变量。',
    ],
    decisions: ['过程宏在编译期生成组件注册信息。', '由 spring-boot 统一启动，core、beans、context 负责容器管理。', 'AOP、表达式、数据访问和 Web 模块各自独立为 crate。'],
  },
  arookieofcMQ: {
    focus: 'Rust 消息队列实现',
    challenge: '多个生产者和消费者并发访问队列时，需要保留消息顺序和持久化状态。',
    solution: '在 FIFO 队列上封装生产者与消费者接口，使用 JSON 存储消息，将业务处理交给独立的消息处理器。',
    impact: '生产者和消费者可以独立编写，存储格式由队列实现管理。',
    diagrams: [
      {
        title: '技术架构图',
        layers: [
          { title: '示例接入层', items: ['main/examples', 'Producer API', 'Consumer API', 'MessageHandler'] },
          { title: '消息模型层', items: ['messages', 'id_generator', 'send_result', 'message metadata'] },
          { title: '队列抽象层', items: ['messages_queue/*', 'FIFO queue', 'JSON persistent queue', 'queue trait'] },
          { title: '并发协调层', items: ['Arc', 'Mutex', 'AtomicBool', 'producer / consumer separation'] },
          { title: '学习演进层', items: ['Phase 1 FIFO', 'Phase 2 persistence', 'Phase 3 handler', 'Broker roadmap'] },
        ],
        relations: ['示例调用 API', 'API 创建消息对象', '消息进入队列实现', '生产消费线程协作并按阶段演进'],
      },
    ],
    dataFlow: ['生产者写入消息', '队列分配顺序位置', '持久化消息体', '消费者拉取/订阅', '处理器确认消费'],
    highlights: ['Rust 2024 消息队列练习', 'FIFO Queue', 'JSON Persistent Queue', 'Producer / Consumer 分离', 'MessageHandler 抽象'],
    details: [
      '模块包括 messages、id_generator、send_result、message_handler、messages_queue、producer 和 consumer。',
      '以 FIFO 队列为基础逐步加入 JSON 持久化、消息编号和处理器。',
      '通过 Arc、Mutex 和 AtomicBool 协调生产与消费线程。',
    ],
    decisions: ['先定义消息、队列和处理器接口，再替换底层存储。', '使用 JSON 文件保存消息，便于观察入队和出队时的状态变化。'],
  },
  WinuxSH: {
    focus: 'Rust Windows Shell',
    challenge: '命令行补全需要了解变量、路径和当前命令，脚本执行还要处理展开、替换与插件调用。',
    solution: '使用 reedline 处理交互输入，解析器生成语法树，执行器按内建命令、WinuxCmd 和 PATH 的顺序查找实现。',
    impact: '脚本与交互式输入共用命令执行逻辑，用户可以单独配置补全、主题和插件。',
    diagrams: [
      {
        title: '技术架构图',
        layers: [
          { title: '交互入口层', items: ['reedline REPL', 'history', 'prompt', '.sh script runner'] },
          { title: '语言前端层', items: ['winsh-lexer', 'winsh-parser', 'winsh-ast', 'shlex', 'variable / glob expansion'] },
          { title: '运行执行层', items: ['winsh-core', 'executor', 'builtins', 'job/error model', 'PATH dispatch'] },
          { title: '补全与配置层', items: ['command/path/variables completion', 'bash_import', 'TOML definitions', '3-layer cache'] },
          { title: '扩展集成层', items: ['theme', 'plugin', 'libloading', 'WinuxCmd DLL', 'windows-sys'] },
        ],
        relations: ['用户输入进入 REPL', 'tokens / AST 进入 runtime', '执行器触发补全/配置能力', '动态加载插件和 WinuxCmd 能力'],
      },
    ],
    dataFlow: ['用户输入命令', '词法/语法解析', '展开变量与通配符', '执行内置或外部命令', '渲染结果和提示符'],
    highlights: ['Rust Windows Shell Workspace', 'reedline REPL', 'lexer/parser/AST/executor 分层', '三层补全缓存', 'WinuxCmd DLL 集成'],
    details: [
      'Workspace 拆成 winsh-ast、winsh-core、winsh-lexer、winsh-parser 和根 binary。',
      'completion 子系统包含 completer、external、bash_import、command、path、variables，并支持 TOML completion definitions。',
      '命令路由优先级为 builtins -> WinuxCmd DLL -> PATH，依赖 windows-sys、libloading、globset、shlex 等。',
    ],
    decisions: [
      'Shell 负责交互体验，WinuxCmd 负责工具能力，二者组成 Windows Unix-style 工具链。',
      '把 lexer/parser/AST 与 runtime/executor 分离，便于脚本语义和交互语义共同演进。',
      '补全系统同时支持配置定义、bash completion import 和命令帮助描述增强。',
    ],
  },
  'Agentic RAG Tool System': {
    focus: '工具化 RAG 系统',
    challenge: 'Agent 调用检索服务时需要明确输入参数、访问权限和返回结构，才能把结果传给后续工具。',
    solution: '用工具描述声明检索参数和权限，运行时负责向量召回、重排与结果组装，并提供 CLI 与 MCP 入口。',
    impact: 'Agent 可以复用检索工具，把命中的知识片段交给下一次模型调用。',
    diagrams: [
      {
        title: '技术架构图',
        layers: [
          { title: 'Agent API 层', items: ['FastAPI app.py', '/chat/stream', 'graph routes', 'workspace routes', 'api / cli / indexer modes'] },
          { title: 'Agent 编排层', items: ['ChatStreamService', 'subagent provider', 'tool explorer', 'task planner', 'memory context'] },
          { title: '工具系统层', items: ['BaseTool', 'tool_registry', 'tool_catalog', 'permissions', 'ToolResult', 'tool_search'] },
          { title: 'RAG 检索层', items: ['RAGSearchTool', 'RAG_service', 'PgVectorDAO', 'embedding engine', 'rerank registry'] },
          { title: '外部工具与数据层', items: ['MCP client/loader', 'workspace tools', 'web_search/fetch', 'memory API', 'PostgreSQL/pgvector'] },
        ],
        relations: ['HTTP/CLI 请求进入 Agent', '编排层选择工具', '权限与 schema 校验', '向量召回 + rerank 后回填上下文'],
      },
    ],
    dataFlow: ['Agent 调用工具', '校验 Tool Schema', 'Runtime 执行检索', 'DAO 读取知识片段', '组合结果返回 Agent'],
    highlights: [
      'FastAPI Agent 服务',
      'RAGSearchTool 工具化检索',
      'pgvector DAO + embedding engine',
      'rerank strategy registry',
      'MCP / workspace / web / memory tools',
    ],
    details: [
      'app.py 注册 workspace、chat、graph 路由，并支持 all、indexer、api、cli 四种运行模式。',
      'RAG_service 把 Tool Schema 转为 PgVectorDAO 检索，经过 build_rag_search_plan、embedding、candidate builder、rerank chain 和 response factory 输出结构化结果。',
      '工具系统包含 registry、permissions、rag_search、tool_search、web_search、web_fetch、workspace、memory_read/write、MCP loader/direct client 等模块。',
    ],
    decisions: ['通过带有 rag.read 权限的 BaseTool 提供检索。', '将向量编码、数据访问、重排和结果组装分开，便于替换 Ollama 或 OpenAI 模型。', 'MCP 加载器与本地工具共用一套调用流程。'],
  },
  arookieofcOS: {
    focus: 'Tauri 桌面环境实验',
    challenge: '文件浏览、终端和监控依赖本地系统接口，桌面界面还要处理异步响应。',
    solution: 'React 管理面板与交互，通过 Tauri IPC 调用 Rust 命令。系统操作集中在 Rust 层。',
    impact: '桌面面板通过同一套调用方式读取系统信息、浏览文件和刷新监控数据。',
    diagrams: [
      {
        title: '技术架构图',
        layers: [
          { title: '桌面入口', items: ['系统信息', '文件浏览', '终端', '监控面板'] },
          { title: '桌面交互层', items: ['React UI', 'Tauri WebView', 'desktop panels'] },
          { title: 'IPC 桥接层', items: ['Tauri commands', 'Rust command handlers', 'typed invoke'] },
          { title: '系统能力层', items: ['system info', 'file access', 'terminal command', 'monitoring'] },
          { title: '平台边界层', items: ['Windows OS', 'local resources', 'permission capabilities'] },
        ],
        relations: ['打开桌面面板', '界面调用 invoke', 'IPC 触发 Rust 命令', '按平台权限访问资源'],
      },
    ],
    dataFlow: ['用户操作桌面组件', '前端发起 IPC', 'Rust 执行系统命令', '返回结构化结果', 'UI 更新面板状态'],
    highlights: ['Tauri 桌面实验', 'React + Rust IPC', '系统面板与命令桥'],
    details: ['React 负责桌面和面板交互，Rust 端通过 Tauri 命令读取系统信息。', '桌面提供文件浏览、终端和监控面板。'],
    decisions: ['将平台相关操作集中到 Rust 命令层，界面通过 IPC 提交请求。', '用结构化结果更新面板，集中维护系统接口。'],
  },
  'Personal Blog Studio': {
    focus: '个人主页、作品集与技术博客',
    challenge: '静态托管下，文章列表需要读取分类和标题，直接打开项目或文章的深层链接也要能进入对应页面。',
    solution: '构建时从 Markdown 生成文章索引。Vite 打包 React 页面，GitHub Pages 通过 404.html 把深层链接交给前端路由。',
    impact: '发布新文章只需维护 Markdown 和配图，站点可以直接托管构建产物。',
    diagrams: [
      {
        title: '技术架构图',
        layers: [
          { title: '内容来源', items: ['Markdown 文章', '个人资料', '项目案例', '图片'] },
          { title: '构建', items: ['文章清单', 'TypeScript', 'Vite', '静态资源'] },
          { title: '发布', items: ['GitHub Actions', 'frontend/dist', 'GitHub Pages'] },
          { title: '页面路由', items: ['React Router', '404.html 回退', '项目详情', '文章分类'] },
          { title: '文章阅读', items: ['文章清单', 'Markdown 正文', '图片与链接'] },
        ],
        relations: ['扫描文章并生成索引', '发布静态资源', '浏览器加载入口页', '按路由读取文章'],
      },
    ],
    dataFlow: ['编写 Markdown', '生成文章清单', '构建站点并发布', '按路由载入内容', '渲染文章与图片'],
    highlights: ['Markdown 文章索引', 'React 路由', 'GitHub Pages 自动部署'],
    details: ['构建脚本扫描文章目录，提取标题、分类和正文路径。', '个人资料和项目详情分开维护，详情页按项目名匹配案例。', 'Vite 使用根路径 /，适配自定义域名 arookieofc.site。'],
    decisions: ['文章索引与正文分开加载，列表页只读取文章清单。', 'GitHub Pages 使用 404.html 回退到站点入口，React Router 负责还原深层链接。'],
  },
} satisfies Record<string, ProjectCase>
