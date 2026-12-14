---
title: "MCPES 2026 CH01 · Computer Architecture Overview"
title_zh: "MCPES 2026 CH01 · 介绍"
title_ja: "MCPES 2026 CH01 · コンピュータアーキテクチャ入門"
date: "2026-12-14"
field: "engineering"
topic: "embedded"
kind: "course"
source: "MCPES 2026 lecture slides, CH01 (Tao Su)"
source_zh: "MCPES 2026 CH01 介绍（粟涛）"
source_ja: "MCPES 2026 講義資料 CH01（粟涛）"
body_zh: "从键盘翻页追踪软硬件协作，再用执行时间、功耗和成本评价设计。\n\n[打开或下载学习笔记 PDF](/assets/uploads/mcpes-2026/ch01-study-notes.pdf)\n\n## 跨层追踪 [4–25]\n\n按键经过设备控制器和桥片发出中断，内核保存现场、读取输入并唤醒应用；应用更新画面，显示硬件扫描帧缓冲。卡顿可出现在调度、渲染或传输路径上。存储程序结构让控制器从存储器取指，由运算器执行，输入输出部件负责交换数据。处理器的流水线、缓存和 DMA 改变并行方式，仍属于存储程序模型。\n\n## 如何量化 [26–45]\n\n同一工作负载下以完成时间比较单次性能，以单位时间完成的任务数衡量吞吐量。CPU 时间 = 动态指令数 × CPI / 主频；按同一范围计数时 IPC = 1/CPI。比较多项基准可先用共同参考机归一化，再取几何平均；SPEC 的 speed 与 rate 分别着眼于单任务速度与多副本吞吐。\n\n## 约束与演进 [46–73]\n\n晶片面积影响每片晶圆可切出的数量和成品率，封装测试也计入成本。动态翻转功耗随活动率、电容和频率增加，近似正比于电压平方；漏电形成静态功耗。工艺放缓后，存储墙、功耗墙和带宽制约促使设计采用多核、向量、异构和更高带宽互连。\n\n## 平衡与自测 [74–82]\n\n缓存利用时间和空间局部性；流水线、多核和向量分别挖掘相应的并行性；虚拟化把软件看到的资源形态与底层实现解耦。若一项优化只覆盖原耗时的 40%，且该部分加速 4 倍，总加速比是 1/(0.6+0.4/4) ≈ 1.43。继续增强同一单元的收益会受剩余 60% 限制。"
body_ja: "キー入力から画面更新までを追い、性能・消費電力・コストを比較する。\n\n[学習ノート PDF を開く・ダウンロード（中国語）](/assets/uploads/mcpes-2026/ch01-study-notes.pdf)"
---

Trace a page turn across the hardware and software stack, then compare performance, power, and cost.

[Open or download the study notes PDF (Chinese)](/assets/uploads/mcpes-2026/ch01-study-notes.pdf)
