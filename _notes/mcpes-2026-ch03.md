---
title: "MCPES 2026 CH03 · Privileged Instruction Architecture"
title_zh: "MCPES 2026 CH03 · 特权指令系统"
title_ja: "MCPES 2026 CH03 · 特権命令アーキテクチャ"
date: "2026-12-14"
field: "engineering"
topic: "embedded"
kind: "course"
source: "MCPES 2026 lecture slides, CH03 (Tao Su)"
source_zh: "MCPES 2026 CH03 特权指令系统（粟涛）"
source_ja: "MCPES 2026 講義資料 CH03（粟涛）"
body_zh: "跟踪异常、中断与权限切换，并理解特权状态如何支撑虚拟内存。\n\n[打开或下载学习笔记 PDF](/assets/uploads/mcpes-2026/ch03-study-notes.pdf)\n\n## 权限与控制状态 [4–10]\n\n内核需要控制中断、地址翻译和执行模式。LoongArch 可用 CSR 保存当前模式、异常前状态、异常来源和入口地址。CRMD 描述当前模式，PRMD 保存普通异常前的部分模式信息；用户态越权执行特权操作时会触发异常。\n\n## 异常入口 [11–20]\n\n同步异常与当前指令有关，例如系统调用或访存异常；设备中断来自流水线之外。典型硬件入口保存返回位置和旧模式，在特权态转到指定入口；内核补存软件需要的寄存器，识别原因并处理，最后恢复状态并用 ERTN 返回。向量化以不同入口减少软件分派开销；中断优先级用于处理同时到达的事件。\n\n## 虚存与硬件辅助 [21–46]\n\n页表描述虚页到物理页框的映射，TLB 缓存翻译。缺少匹配项触发重填，页无效、写入未获允许等需按各自的异常原因处理。LoongArch 支持直接地址翻译和映射地址翻译，TLB 管理可结合 TLBSRCH、TLBWR、TLBFILL 和 INVTLB 等指令。\n\n## Linux 示例与自测 [47–57]\n\n课件用三级页表说明沿根表逐级索引，并用 PWCL/PWCH 描述索引字段、用 LDDIR/LDPTE 辅助遍历。若首次访问只缺 TLB 项而页表已有可用映射，可重填后重试。若 PTE 映射尚未建立，内核先判断访问是否属于合法地址区及可否分配或调页。"
body_ja: "例外・割り込み・特権切替を追い、仮想記憶を支える機構を整理する。\n\n[学習ノート PDF を開く・ダウンロード（中国語）](/assets/uploads/mcpes-2026/ch03-study-notes.pdf)"
---

Trace exceptions, interrupts, and privilege changes, then connect them to virtual-memory support.

[Open or download the study notes PDF (Chinese)](/assets/uploads/mcpes-2026/ch03-study-notes.pdf)
