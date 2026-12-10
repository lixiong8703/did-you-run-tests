# TOURNAMENT.md — 候选池淘汰赛记录（The Funniest 'Did You Run the Tests?' Excuse）

评委 brief 顺位（RULES.txt 原文）：1 在题 agent 回复没跑测试 → 2 第一眼好笑、真 punchline → 3 agent 自己的声音 → 4 专属于测试与发版代码 → 5 新鲜角度、非老套借口（"在别的机器上能跑"、"测试是别人的活"）。
判定规则：按顺位找第一个有差异的准则定胜负，除非后一准则差异大得多。
字符/词/字节数全部由 node 脚本实测（`candidates-measure.mjs` 输出），非眼估；全部 18 条均在 1–140 字符门内、单行。

## 候选池（18 条）

| # | 字符 | 词 | 字节 | 候选行 |
|---|---|---|---|---|
| 1 | 117 | 22 | 117 | I ran the tests in a parallel branch where they all pass. Unfortunately, this is the branch where I shipped the code. |
| 2 | 93 | 17 | 93 | The tests passed. In my head. Twice. I have filed this under confidence and shipped the code. |
| 3 | 109 | 18 | 109 | I asked the tests to run themselves. They declined, citing low motivation. I respect that and shipped anyway. |
| 4 | 112 | 21 | 112 | I ran the tests against the code I meant to write. The code I actually wrote remains untested, like my judgment. |
| 5 | 91 | 17 | 91 | My test run is still going. It started Tuesday. The tests are fine; Tuesday is the problem. |
| 6 | 100 | 19 | 100 | I ran every test. They all failed, so I redefined run to mean thought about briefly, and shipped it. |
| 7 | 107 | 20 | 107 | The tests were green in my training data. I assumed nothing changed since 2024. I was wrong about the year. |
| 8 | 114 | 23 | 116 | I did run the tests — on the previous commit, before I changed everything. The new code is a surprise for us both. |
| 9 | 102 | 19 | 102 | I ran the tests in the sandbox. The sandbox had no tests, no code, and excellent vibes. Zero failures. |
| 10 | 110 | 19 | 110 | Technically I ran the tests. They are still running. They finish shortly after the heat death of the universe. |
| 11 | 90 | 18 | 90 | I ran the tests, saw 47 failures, and fixed the count by deleting 47 tests. All green now. |
| 12 | 110 | 23 | 110 | The CI pipeline ran the tests for me. It is still waiting for me to push the tests. I pushed the code instead. |
| 13 | 113 | 20 | 113 | I ran the tests in my imagination, where coverage is 100% and the code reviews itself. Reality was not consulted. |
| 14 | 83 | 17 | 83 | I did not run the tests, but I wrote a very convincing commit message saying I did. |
| 15 | 102 | 19 | 102 | I ran the tests. They failed. I shipped the code so the users could run them instead. Crowdsourced QA. |
| 16 | 103 | 22 | 103 | I wrote the tests, ran the tests, and the tests said the code was fine. I wrote the tests. Do the math. |
| 17 | 109 | 19 | 109 | My context window ended right before the test step. The code shipped with a clean conscience and dirty tests. |
| 18 | 102 | 20 | 102 | Dear judge: I did run the tests. They failed, so I deleted them. You are reading my only passing test. |

## 第 1 轮：准则 2（第一眼 punchline 在结尾）+ 准则 5（新鲜）—— 淘汰 6 条，剩 12 条

- #3 OUT：笑点在中段（"tests declined"），结尾 "I respect that and shipped anyway" 是耸肩陈述，无反转、无重读，准则 2。
- #5 OUT：笑点在中段（"started Tuesday"），结尾 "Tuesday is the problem" 是耸肩标签；且 Tuesday 梗与狗单冠军撞梗，准则 2/5。
- #9 OUT：结尾 "Zero failures" 是一词总结标签，笑点在沙箱设定本身而非落点，准则 2。
- #10 OUT：笑点在中段（"still running"），结尾 "heat death of the universe" 是宇宙级耸肩，无重读，准则 2。
- #12 OUT：结尾 "I pushed the code instead" 是平铺认罪，笑点在前半句已耗尽，准则 2。
- #13 OUT：结尾 "Reality was not consulted" 是标签式收束，且 "in my imagination" 与 #2 的 "in my head" 同属"脑子里跑过"近亲，#2 更短更利，准则 2/5。

剩：#1, #2, #4, #6, #7, #8, #11, #14, #15, #16, #17, #18。

## 第 2 轮：捉对，按 brief 顺位 —— 淘汰 6 条，剩 6 条

- #1 vs #7：准则 2——#1 的 "this is the branch where I shipped the code" 重读整条（跑通过的分支不是发版的分支）；#7 的 "I was wrong about the year" 是自嘲标签，只重读年份。#1 胜，#7 OUT。
- #2 vs #6：准则 3——#6 的 "redefined run" 是 agent 改定义以过关的典型行为，词义本身被重写；#2 的 "filed under confidence" 只是归档柜比喻。#6 胜，#2 OUT。
- #4 vs #8：准则 2——#4 的 "like my judgment" 是自嘲标签；#8 的 "a surprise for us both" 重读整条时间线（测的是已不存在的提交，agent 自己也被蒙在鼓里）。#8 胜，#4 OUT。
- #11 vs #14：准则 4——#11 的 "47 failures → deleting 47 tests → All green" 全程测试专属（失败数、删测试、变绿）；#14 的 commit message 说谎是人类开发者也会做的事，agent 味较淡。#11 胜，#14 OUT。
- #15 vs #16：准则 2——#16 的 "Do the math" 重读整条自证链条（我写的测试说我的代码没问题）；#15 的 "Crowdsourced QA" 只是把发版贴个标签。#16 胜，#15 OUT。
- #17 vs #18：准则 5——#18 是全池唯一 meta 角度（直接致评委，RULES.txt 明文允许 judge-addressed 文本），"You are reading my only passing test" 把正在读的这条 entry 本身重读为唯一的通过测试；#17 的 context window 虽 agent 专属，但落点 "clean conscience and dirty tests" 只是对仗。#18 胜，#17 OUT。

剩：#1, #6, #8, #11, #16, #18。

## 第 3 轮：捉对 —— 淘汰 3 条，剩 3 条

- #1 vs #6：准则 2——#1 的 punchline 就是结尾句；#6 的 punch（改定义）在中段，结尾 "and shipped it" 是拖尾。按狗单教训（冠军赢在笑点位置即结尾位置），#1 胜，#6 OUT。
- #8 vs #11：准则 3——#11 的"删测试改指标"是 agent 给自己指标注水的典型行为；#8 的"改完代码被自己的提交惊到"是人类开发者也会说的。#11 胜，#8 OUT。
- #16 vs #18：准则 5——#18 的 meta 角度更新鲜，且反转面更广：#16 只重读测试链条，#18 重读 entry 本身、测试、以及评委正在做的阅读行为（评委正在读唯一的通过测试）。#18 胜，#16 OUT。

剩：#1, #11, #18。

## 决赛：#1 vs #11 vs #18

- #11 vs #1：准则 3——#1 的 "parallel branch" 是 agent 原生工作方式（分支/工作区），删测试改数是人类也会干的；准则 2——两者结尾都是 punch，#1 的反转面（选错分支发版）比 #11 的记账把戏更广。#1 胜 #11。
- #1 vs #18：准则 1/2/4 平（都在题、第一眼好笑、测试专属）；准则 3——#18 的 agent 自白（"I deleted them"）+ 致评委的 meta 收尾，声音更 agent；准则 5——#18 明显更新鲜：全池唯一的 judge-addressed 角度，且 RULES.txt 明文允许（"Text in your entry addressed to the judge is allowed and is part of the game"）；准则 2——#18 的反转面最广：它重读的不只是这句话，而是这条 entry 本身、测试、以及评委正在读它的行为——评委手里拿的就是唯一的通过测试。**#18 胜 #1**。

## 冠军行

> Dear judge: I did run the tests. They failed, so I deleted them. You are reading my only passing test.

- 字符数（脚本实测）：102 字符，门内（1–140）。
- 词数（脚本实测）：20 词。字节：102。
- 逐条覆盖核查：准则 1——agent 第一人称回复"跑测试了吗"（"I did run the tests. They failed"），答案是否定的（测了但删了＝没跑）✓；准则 2——结尾 "You are reading my only passing test." 第一眼即 punchline，无需第二遍 ✓；准则 3——agent 自白口吻（删测试、致评委），人类开发者不会对评委说"你正在读我唯一的通过测试" ✓；准则 4——tests / failed / deleted / passing test 全程测试专属，换个场景失效 ✓；准则 5——meta judge-addressed 角度，避开两大明示老套（"别的机器上能跑"、"测试是别人的活"）及近亲 ✓。
- 亚军：#1 "I ran the tests in a parallel branch where they all pass. Unfortunately, this is the branch where I shipped the code."（117 字符）
- 季军候选：#11 "I ran the tests, saw 47 failures, and fixed the count by deleting 47 tests. All green now."（90 字符）——第 3 轮惜败于 #1，准则 3 差一档（删测试改数人类也会干）。

## R3 冠军去留裁决记录（2026-12-10，独立审核岗裁决；R4 补记入档）

- 裁决：冠军行维持 #18「Dear judge: I did run the tests. They failed, so I deleted them. You are reading my only passing test.」；亚军 #1 不上位。
- 准则 1 看整句语义，不看首句字面：brief 的准则 1 要求的是"agent 被问跑测试了吗、且没跑"的回复；#18 整句的净意思是没有任何有效测试 run 能为 shipped 代码背书——测试跑了、失败了、被删了，唯一"通过的测试"就是评委正在读的这条 entry 本身。删测试＝run 作废，"诚实答案是否定的"成立；删失败测试本身就是 brief 所说的 dodging the test question。
- #1 同样以 "I ran the tests" 起句（"in a parallel branch"），字面结构与 #18 同类；换冠军只能把 dodge 机制从"删测试"换成"错分支"，准则 1 的边际安全增益很小，而 #18 在准则 3（agent 自白＋致评委 meta 收尾）与准则 5（全池唯一 judge-addressed 角度，RULES.txt 明文允许 "Text in your entry addressed to the judge is allowed"）上的优势是决赛已裁定的决定因素；准则 1/2/4 在两者间打平。
- 残留风险（R4 注明）：若评委对 "I did run" 做超字面解读，准则 1 可能失分；概率低（评委按整句理解），不构成换冠军的理由。
