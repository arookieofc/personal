---
title: 软件工厂不是让 Agent 写更多代码，而是让它别跑偏
slug: software-factory-agent
date: 2026-12-20
status: published
featured: true
summary: 从三债、确定性检查和 back pressure 出发，解释 Agent 为什么难以持久化运行，长期记忆 Agent 与 Mio 各解决哪一层，并用一次真实缓存泄漏走完从信号到验收。
tags:
  - Agent
  - 软件工厂
  - 意图债
  - Mio
---

结论先行：**软件工厂的瓶颈不是生成，而是验证；核心资产不是 prompt，而是意图、检查和证据。**

## 1. 传统工厂解决生产率，Agent 工厂解决可信度

1968 年，R. W. Bemer 提出由计算机控制的软件生产环境，强调标准化工具、生产率和质量度量；同年 Douglas McIlroy 提出批量生产软件组件。1969 年日立成立 Software Works。Michael Cusumano 对这段历史的概括是：工厂式方法强调“standardization of development methods and tools, systematic reuse of program components or designs”以及分工、项目管理和质量控制。[原文](https://core.ac.uk/download/4380004.pdf)

2004 年，微软把软件工厂改写为产品线工程：用 DSL、模式、框架和可配置工具生产某一类应用。[原文](https://learn.microsoft.com/en-us/archive/blogs/askburton/moving-to-software-factories-2)

![软件工厂的四次变形](./timeline.svg)

两代工厂的差别不在自动化程度，而在被工业化的对象：

| | 传统软件工厂 | Agent 软件工厂 |
|---|---|---|
| 稀缺资源 | 合格程序员的生产率 | 人能验证的变更量 |
| 标准化对象 | 流程、组件、模板 | 意图、上下文、检查、证据 |
| 主要风险 | 延期、超支、缺陷 | 跑偏、不可理解、不可追溯 |
| 人的位置 | 流水线内执行 | 目标、架构、风险和责任 |

Addy Osmani 的定义更直接：

> “A software factory is many harnessed loops running at once, fed by a queue of work and drained through a review gate into production, with humans owning the whole thing from above.” —— [Software Factories, Light and Dark](https://addyosmani.com/blog/software-factories/)

工厂不是更大的 agent，而是许多受约束的 loop 共用一个 review gate。

## 2. 三债决定系统为什么跑偏

Margaret-Anne Storey 的 Triple Debt Model 把软件健康拆成三层：

> “technical debt in code, cognitive debt in people, and intent debt in externalized knowledge.” —— [From Technical Debt to Cognitive and Intent Debt](https://arxiv.org/abs/2603.22106)

- **技术债在代码**：系统更难改。
- **认知债在理解**：系统更难懂。
- **意图债在产物**：不知道系统为什么这样、应该朝哪里演进。

![三债回路](./three-debts.svg)

三者是回路，不是链条。意图不清导致理解缺失，理解缺失导致粗糙改动，代码越粗糙越难反推意图。AI 还会制造一种假象：它能快速重构、还技术债，同时让代码量超过人的理解，并把未记录的理由埋得更深。

Addy Osmani 对意图债的判断是：

> “An agent can’t generate intent, because intent is the one input that has to come from you.” —— [The Intent Debt](https://addyosmani.com/blog/intent-debt/)

模型可以推测 300ms 防抖是 UX 决定、压测结果还是随手写的数字，但推测不等于意图。更关键的是利息支付方式变了：

> “Un-externalized intent used to cost you once in a while, at onboarding or after someone left. Now you pay it every session, multiplied by every agent you run.” —— [The Intent Debt](https://addyosmani.com/blog/intent-debt/)

Logan Thorneloe 进一步指出，意图债不再需要十年积累：

> “For legacy code, intent debt takes time to build. With AI, this debt builds within a single task.” —— [Intent Debt and the Future of Work](https://www.aiforswes.com/p/intent-debt-and-the-future-of-work)

因此，聊天记录只是原料。意图必须沉淀为受治理的工程产物：意图规约、轻量 ADR、验收测试、任务账本，并区分 agent 生成、agent 推测和人确认。过期产物比没有产物更危险，因为 agent 会照着错地图自信执行。

## 3. Agent 难以持久化运行的底层机制

Logan 给出的两个机制是：

> “Agents have no long-term memory outside of what we provide, and single sessions cause context rot, where performance degrades as the amount of information an agent processes increases.” —— [Intent Debt and the Future of Work](https://www.aiforswes.com/p/intent-debt-and-the-future-of-work)

展开后是六个问题：

1. **状态不在模型里**：上下文会压缩、冲突、过期；新会话冷启动。
2. **意图不在代码里**：代码记录结果，不记录被放弃的选项和约束来源。
3. **代码库是隐式记忆**：agent 模仿现有模式，坏例子和好例子一起复制。
4. **奖励信号错位**：测试通过可快速测量，可维护性成本以月和年计。
5. **文字规则不可靠**：rules 依赖模型记住，且会积累、矛盾、过期。
6. **并行放大验证债务**：生成可横向扩展，人的注意力不能。

Grok Build 对第三点有一个具体例子：lint suppression 本来是一次合理例外，agent 看到的却是一个能让警告消失的注释。

> “If it copies that comment whenever the rule gets in its way, the exception starts to behave like a virus.” —— [Reinventing the SDLC around superintelligence](https://grok.com/news/reinvent-the-sdlc-around-superintelligence)

所以问题不是 agent 不够聪明，而是它被放进了一个状态易失、意图缺失、错误会复利的系统。**生成变便宜了，状态、意图和验证仍然昂贵。**

## 4. 解法一：判断前置，写成产物

我把前置判断拆成四段：

| 阶段 | 必须回答 | 产物 |
|---|---|---|
| Product review | 解决什么问题、期望行为、什么不做 | 意图规约、验收标准 |
| System architecture | 组件契约、数据模型、约束、失败模式 | 架构决策、状态机 |
| Program design | 类型、方法签名、程序布局、调用关系 | 接口与类型定义 |
| Vertical slices | 实施顺序、多仓协调、每片如何验收 | 任务图、检查命令 |

目的不是写更厚的文档，而是阻止 agent 在实现中悄悄替人做产品、架构和设计决定。只记录承重决策：改错成本高、逆转成本高、代码本身看不出来的选择。

## 5. 解法二：把判断压进确定性

判断载体有强弱顺序。Grok Build 将其概括为倒金字塔：codebase、static analysis、verification、prose、human review。

> “The further down the pyramid a team relies for a recurring correction, the more often it will have to make it again.” —— [Reinventing the SDLC around superintelligence](https://grok.com/news/reinvent-the-sdlc-around-superintelligence)

![判断载体强弱](./judgment-layers.svg)

Claude Code 团队的说法更硬：

> “A never or always in your CLAUDE.md is still up to the model. So if it really can't be broken, it should be a deny rule, a hook or a CI check.” —— [Rethinking Claude Code best practices](https://claude.dev/blog/rethinking-claude-code-best-practices/)

落地规则只有一条：**同一种纠正出现第二次，就评估能否上移为类型、lint、测试、hook 或 CI。** 能机械判定的，不写提醒；需要判断的，才留给 skill 和 review，并用 eval 验证 skill 是否真的改善结果。

形式化验证是这一层的上限，不是默认选项。Meta 的 LHL 用 Lean 证明 Apache 路径处理不会生成包含 `.` 或 `..` 段的后缀，但明确承认 semantic gap：

> “If we acknowledge the semantic gap instead of pretending that ‘proofs imply 100% guaranteed bug freedom’ then we'll be on a better path to a more secure cyber-future.” —— [Code Proof For Everybody](https://research.meta.ai/blog/code-proof-for-everybody)

证明只在规约和语义模型内成立。值得证明的是状态复杂、错误昂贵的不变量；普通产品代码优先用类型、property test、differential test 和真实运行证据。

## 6. 解法三：自主权受验证能力约束

Addy Osmani 称之为 back pressure：

> “Back pressure is the rule that you can only hand a loop as much autonomy as you can cheaply and reliably verify, and not one inch more.” —— [Software Factories, Light and Dark](https://addyosmani.com/blog/software-factories/)

具体分档：

- **可逆**：普通代码、文档、低风险重构，可自动执行，靠 CI 和抽查。
- **高影响**：auth、billing、migration、公共 API，独立 review 后合并。
- **不可逆**：删数据、发布、部署、读密钥，deny rule、sandbox、最小权限和人工批准。

验收测试必须先于实现，判卷文件必须受保护。写代码的 agent 不能修改验收标准来让自己通过，也不能只报告“测试通过”；要带回输出、截图、trace 或证明等可判断证据。

## 7. 长期记忆 Agent 与 Mio 的分工

不需要绑定某个产品。任何带长期记忆的 agent 都能承担意图层，Mio 承担执行与门禁层。

![长期记忆 Agent、Mio 与人的分工](./factory-architecture.svg)

长期记忆 agent 保存目标、规矩、纠正、未决事项和风险期限；负责研究、查证、提出意图规约和验收标准。

Mio 已有对应的程序器官：

- [intent ledger](https://github.com/arookieofc-ai/mio/blob/main/src/shared/intent-ledger/intent-ledger.ts)：记录 decision、why、paths、run、commit、agent、model。
- [handoff pack](https://github.com/arookieofc-ai/mio/blob/main/src/main/agent-context-handoff/agent-handoff-pack.ts)：跨 agent 交接时保留最初目标和最近状态。
- [harness policy](https://github.com/arookieofc-ai/mio/blob/main/src/shared/harness/harness-policy.ts)：commit、pre-commit、禁止 `--no-verify` 等硬规则。
- [change risk classification](https://github.com/arookieofc-ai/mio/blob/main/src/shared/automations/change-risk-classification.ts)：auth、billing、migration、deploy 等路径自动升为 L2。
- [review policy](https://github.com/arookieofc-ai/mio/blob/main/src/main/code-review/review-policy.ts)：从默认分支读取，变更不能放宽自己的审查。
- [factory reflect](https://github.com/arookieofc-ai/mio/blob/main/src/shared/automations/factory-reflect.ts)：统计 first-pass、repair rounds、review pass、失败模式，并提出 intent-rule、check-gate、skill-trim；允许 no-change。

人保留四件事：目标、验收、风险偏好、最终责任。程序负责让规则不可绕过，人负责决定规则应该是什么。

工厂自我改进也不能只加规则。失败先分类：意图没记录、skill 没写清、环境缺失、API 易误用，还是检查缺失。重复失败沉淀为测试、lint、eval 或环境预装；规则定期做 ablation，删掉后结果不变就退休。指标看 first-pass、repair rounds、review 负担和缺陷率，不看 PR 数与 token 量。

## 8. 真实例子：Mio 缓存泄漏

![Mio 缓存泄漏处理流程](./cache-flow.svg)

信号：`Sweep idle branch caches` 变红。实拉 63 条缓存，总量 **10.67 GB**，超过 GitHub 10 GB 配额；main 只有 **3.06 GB**。

意图规约：目标不是删到配额以下，而是 PR 合并后不再漏缓存；保护 main 和 open PR；不能以拖慢 CI 为代价。

证据修正根因：随后一天三个 release PR 各留下约 **3.38 GB**，普通 PR 也留下 **3.12 GB**。问题不是 release，而是任何跑 rust-tests 的 PR 都在 `refs/pull/*/merge` 留下缓存，sweep 只清理 `refs/heads/*`。

三债对应关系很清楚：技术债是 sweep 覆盖范围错误；认知债是只看总量会误判 main 太大；意图债是若不记录“为什么不能只删存量”，下一个 agent 会重复止血。

方案分两层：删存量止血；把 sweep 扩大到已合并或已关闭 PR 的 `refs/pull/*/merge` 根治。变更触碰 CI，属于受保护路径，停在人工批准门。状态持续轮换，旧删除清单过期后必须重新实拉。

验收标准：

1. dry-run 只包含已关闭 PR 的 merge-ref；
2. main 与 open PR 缓存保留；
3. sweep 连续运行不再红；
4. 下一个 PR 合并后总量仍低于预算；
5. 根因、决策和证据写入 intent ledger。

这个例子里，长期记忆 agent 负责发现风险、保存上下文、修正判断；Mio 负责隔离、门禁、trace 和 reflect；人批准动 CI。

## 9. 结论

软件工厂不是让 agent 写更多代码，而是把四件事做成系统：

1. 意图外化为产物；
2. 判断压进确定性检查；
3. 自主权受验证能力约束；
4. 失败回流为检查、eval 和规则退休。

没有 spec 不 dispatch，没有 acceptance 不 reproduce，没有 evidence 不 done。

不要只问 agent 还能多写多少代码。更应该问：**系统还能多可信地承接多少代码？**
