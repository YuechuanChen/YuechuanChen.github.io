---
title: "MCPES 2026 CH02 · Instruction Set Architecture"
title_zh: "MCPES 2026 CH02 · 指令系统"
title_ja: "MCPES 2026 CH02 · 命令セットアーキテクチャ"
date: "2026-12-14"
field: "engineering"
topic: "embedded"
kind: "course"
source: "MCPES 2026 lecture slides, CH02 (Tao Su)"
source_zh: "MCPES 2026 CH02 指令系统（粟涛）"
source_ja: "MCPES 2026 講義資料 CH02（粟涛）"
body_zh: "梳理 ISA、指令格式和寻址，并把 C 的调用与控制流映射为机器指令。\n\n[打开或下载学习笔记 PDF](/assets/uploads/mcpes-2026/ch02-study-notes.pdf)\n\n## ISA 的边界 [4–29]\n\nISA 定义程序可见的寄存器、指令语义和编码等接口。相同 ISA 可由不同微架构实现。兼容性、实现成本、编译器和应用共同塑造设计。经典 CISC 使用较丰富且可变长的编码；典型 RISC 偏向规则编码和 Load–Store；VLIW 由编译器把可并行操作组合到长指令字。\n\n## 特权与地址 [30–38]\n\n课件比较连续实地址、分段、分页和段页式。段式以段基址加段内偏移，分页以虚页号查物理页框并保留偏移；段页式将段内部再分页。运行级别规定哪些操作和资源可访问，虚拟化进一步引入客体和宿主的资源隔离。\n\n## 操作数与编码 [39–74]\n\n寄存器、立即数和内存是常见操作数来源。LoongArch 是 32 位定长编码的 Load–Store 架构，整数通用寄存器有 32 个；访存常由基址加符号扩展偏移形成有效地址，长常数可拆成数条指令组合。字节编址、宽度、对齐及大小端分别回答“地址指哪一字节、取几字节、起点限制、字节如何排列”。\n\n## 从 C 到汇编 [75–87]\n\nC 的调用、分支和循环通过跳转、比较及寄存器/栈操作实现。LoongArch 的 BL 写入返回地址，返回可用以 ra 为基址的 JIRL。自测：若 A、B、C 都在内存，用两次 load 取值、寄存器相加、一次 store 写 C；画出 if/else 的条件分支以及两条路径如何汇合。"
body_ja: "ISA のオペランドとアドレッシングを整理し、C の呼び出しと制御フローを命令に対応づける。\n\n[学習ノート PDF を開く・ダウンロード（中国語）](/assets/uploads/mcpes-2026/ch02-study-notes.pdf)"
---

Follow instruction operands, addressing, and control flow from C to machine code.

[Open or download the study notes PDF (Chinese)](/assets/uploads/mcpes-2026/ch02-study-notes.pdf)
