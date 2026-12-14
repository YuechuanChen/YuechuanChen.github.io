---
title: "MCPES 2026 CH02 · Instruction Set Architecture"
title_zh: "MCPES 2026 CH02 · 指令系统"
title_ja: "MCPES 2026 CH02 · 命令セットアーキテクチャ"
date: "2026-12-14"
field: "engineering"
topic: "embedded"
kind: "course"
source: "Computer Architecture and Operating Systems"
source_zh: "微机与操作系统"
source_ja: "コンピュータアーキテクチャとオペレーティングシステム"
---

指令系统规定软件能让处理器做什么。这一章从这套规则讲起，最后用 LoongArch 看 C 程序怎样变成机器指令。

<nav class="study-toc" aria-label="章节目录">
  <a href="#isa-interface">1. 指令系统简介</a>
  <a href="#isa-design">2. 设计原则</a>
  <a href="#isa-history">3. 发展历程</a>
  <a href="#isa-parts">4. 指令系统组成</a>
  <a href="#isa-compare">5. RISC 指令集比较</a>
  <a href="#isa-c">6. C 语言的机器表示</a>
</nav>

## 1. 指令系统简介
{: #isa-interface}

### ISA 是什么？

**指令系统（ISA）是软件和处理器之间的接口。** 它规定可用的指令、寄存器、地址空间，以及异常、中断、存储和权限管理等规则。

<figure class="study-diagram">
  <ol class="study-flow"><li>应用程序</li><li>操作系统／编译器</li><li>ISA</li><li>微体系结构</li><li>电路与器件</li></ol>
  <figcaption>ISA 在软硬件之间的位置</figcaption>
</figure>

> **补充理解**　同一条加法指令在两款兼容处理器上应给出相同的结果；它们内部可以用不同的流水线。

### 为什么它会变化？

CPU、操作系统和上层软件共同依赖 ISA，改动时要兼顾已有程序。新需求也会推动扩展：多核需要同步，媒体和科学计算需要向量运算，虚拟机需要硬件支持。

x86 是 CISC 的例子；ARM、RISC-V、LoongArch 是 RISC 的例子。后面还会用 MIPS、SPARC、PowerPC 等架构比较具体指令。

## 2. 指令系统设计原则
{: #isa-design}

### 四条原则

<div class="study-table" tabindex="0" role="region" aria-label="知识点对照表" markdown="1">

| 原则 | 要解决的问题 |
| --- | --- |
| **兼容性** | 硬件换代后，旧程序怎样继续运行？ |
| **通用性** | 不同操作系统、编译器和程序怎样使用同一套指令？ |
| **高效性** | 软件怎样用合适的指令完成任务，硬件怎样高效实现？ |
| **安全性** | 怎样限制程序可执行的操作和可访问的资源？ |

</div>

### 五类影响因素

- **工艺技术**。硬件资源和功耗决定能承担多少功能。处理器和内存的速度差推动了缓存管理和预取支持。
- **系统结构**。位宽、多核和单指令多数据（SIMD）带来不同需求。流水线和多发射也可以在沿用 ISA 的情况下改进实现。
- **操作系统**。需要权限隔离、页保护、地址翻译、异常处理和虚拟机支持。
- **编译器与语言**。规则的指令格式和寄存器用法便于生成代码。
- **应用程序**。科学计算、事务处理、网络和媒体有各自常用的操作。

## 3. 指令系统发展历程
{: #isa-history}

### CISC、RISC 和 VLIW

<div class="study-table" tabindex="0" role="region" aria-label="知识点对照表" markdown="1">

| 类型 | 编码和操作 | 对实现的影响 |
| --- | --- | --- |
| **CISC**（复杂指令集） | 典型 x86 指令变长，可为 1–15 字节 | 一条指令可完成较复杂的工作。变长编码增加译码难度 |
| **RISC**（精简指令集） | 典型指令定长；Load–Store 把运算与访存分开 | 指令边界和字段更好找，便于做流水线 |
| **VLIW**（超长指令字） | 把可并行的多项操作装进一个长指令字 | 编译器负责挑选并排列能一起执行的操作 |

</div>

<figure class="study-diagram">
  <div class="study-strip"><strong>RISC · 定长</strong><ul class="study-blocks"><li>操作码</li><li>寄存器</li><li>操作字段</li></ul></div>
  <div class="study-strip"><strong>CISC · 变长</strong><ul class="study-blocks"><li>可选前缀</li><li>操作码</li><li>寻址／数据</li></ul></div>
  <div class="study-strip"><strong>VLIW · 长指令包</strong><ul class="study-blocks"><li>操作槽 1</li><li>操作槽 2</li><li>操作槽 3</li><li>模板</li></ul></div>
  <figcaption>以 MIPS、x86 和 IA-64 为例：等宽指令、变长指令、多个操作槽。</figcaption>
</figure>

> **补充理解**　x86 处理器可先把外部的复杂指令拆成内部的简单操作。外部指令仍遵守 x86 的规则。

CDC 6600 已使用 Load–Store 和记分板调度，Cray-1 延续了相关设计。IBM 801、Berkeley 的 RISC 项目和 Stanford 的 MIPS 项目是早期 RISC 的代表。Alpha 偏向简化指令、提高主频；PowerPC 可用较强的单条指令减少代码条数。两者体现了不同取舍。TRACE 和 IA-64 是 VLIW 一类的实例。

### 从连续实地址到分页

连续实地址要求程序和数据在物理内存中连续摆放。段允许不同逻辑区域分开，页允许固定大小的数据块分开放置。

<div class="study-table" tabindex="0" role="region" aria-label="知识点对照表" markdown="1">

| 方式 | 地址拆分 | 怎样得到物理地址 |
| --- | --- | --- |
| **段式** | 段号、段内偏移 | 查段表，检查偏移没有超过段的范围，再用**段基址 + 段内偏移** |
| **段页式** | 段号、段内虚页号、页内偏移 | 段号找该段的页表；虚页号查得物理页号，再拼接原偏移 |
| **页式** | 虚页号、页内偏移 | 查页表得到物理页号，再拼接原偏移 |

</div>

<figure class="study-diagram">
  <ol class="study-flow"><li>虚页号</li><li>查页表</li><li>物理页号</li><li>拼接原页内偏移</li></ol>
  <figcaption>页式翻译只替换页号</figcaption>
</figure>

**TLB（地址翻译缓存）**保存近期查到的映射，让处理器命中时可以少查一次页表。详见[存储管理](/tech/note/?id=mcpes-2026-ch033)。

### 从运行权限到虚拟机

- 早期实模式缺少权限隔离。保护模式区分核心态和用户态；应用可以通过**系统调用**请求内核服务。
- 调试模式能暂停处理器并检查寄存器或内存。LoongArch 的宿主（Host）和客户机（Guest）各有 PLV0–PLV3。**同一模式内，数值越小，权限越高。**
- Host 和 Guest 各有控制状态寄存器。客户机的物理地址还要经过宿主管理的第二级翻译。

<figure class="study-diagram">
  <ol class="study-flow"><li>应用虚拟地址</li><li>Guest OS 翻译</li><li>客户机物理地址</li><li>Host 翻译</li><li>根物理地址</li></ol>
  <figcaption>虚拟机中的两次地址翻译</figcaption>
</figure>

## 4. 指令系统组成
{: #isa-parts}

### 指令里装着什么？

**操作码**说明做什么，**操作数字段**说明用哪个寄存器、常数或地址。操作数来自**立即数、寄存器或内存**。常见指令如下。

<div class="study-table" tabindex="0" role="region" aria-label="知识点对照表" markdown="1">

| 做什么 | 示例 |
| --- | --- |
| 算术和逻辑 | 加减乘除、移位、与或异或、格式转换 |
| 取数和存数 | 在寄存器和内存之间搬数据 |
| 改变执行顺序 | 条件分支、无条件跳转、函数调用 |
| 管理系统 | 维护 TLB 和 Cache、处理异常等 |

</div>

课件引用的 SPECint92 x86 样本中，频率最高的十类操作合计约 **96%**。SPEC CPU2000 整数样本中，取数约占 **37%**。这些数据说明：常用的简单操作值得优先优化。

### A + B 怎样写回 C？

假设 A、B、C 都在内存。不同组织方式的主要区别，是**加法从哪里取数据**。

<div class="study-table" tabindex="0" role="region" aria-label="知识点对照表" markdown="1">

| 组织方式 | 加法怎样取数 |
| --- | --- |
| 堆栈型 | 先压入 A、B；加法使用栈顶两个值 |
| 累加器型 | 先把 A 装入累加器；累加器与 B 相加 |
| 寄存器—存储器型 | 一项可来自寄存器，另一项可直接来自内存 |
| 寄存器—寄存器型 | 先 load A、B；加法从寄存器取值，再 store 结果 |

</div>

<figure class="study-diagram">
  <ol class="study-flow"><li>load A、B 到寄存器</li><li>寄存器相加</li><li>store 到 C</li></ol>
  <figcaption>Load–Store 中，访存和运算是两类指令</figcaption>
</figure>

### 寄存器、I/O 和字节顺序

- LoongArch 有 **32 个整数通用寄存器**，其中 `r0` 恒为零；也有 **32 个浮点寄存器**。控制状态寄存器（CSR）供系统控制使用。
- x86 可用 `in/out` 访问独立 I/O 空间。LoongArch 等可把设备寄存器放入内存地址空间，用 load/store 访问。设备寄存器一般采用非缓存访问。
- 内存按字节编址。字节、半字、字、双字分别为 **1、2、4、8 B**。如果一个 4 B 的字自然对齐，起始地址最低两位就是 0。
- **小端**把最低有效字节放在最低地址；**大端**把最高有效字节放在最低地址。

<figure class="study-diagram">
  <div class="study-strip"><strong>地址</strong><ul class="study-blocks"><li>A</li><li>A+1</li><li>A+2</li><li>A+3</li></ul></div>
  <div class="study-strip"><strong>小端</strong><ul class="study-blocks"><li>78</li><li>56</li><li>34</li><li>12</li></ul></div>
  <div class="study-strip"><strong>大端</strong><ul class="study-blocks"><li>12</li><li>34</li><li>56</li><li>78</li></ul></div>
  <figcaption>同一个 32 位值 0x12345678，从左到右按地址由低到高排列。</figcaption>
</figure>

### 怎样找到操作数？

<div class="study-table" tabindex="0" role="region" aria-label="知识点对照表" markdown="1">

| 寻址方式 | 操作数从哪里来 |
| --- | --- |
| 立即数 | 就在指令里 |
| 寄存器 | 从指定寄存器读值 |
| 寄存器间接 | 把寄存器里的值当地址，再去内存读 |
| 基址加偏移 | 先算**有效地址 = 基址 + 位移**，再访问该地址 |

</div>

> **补充理解**　若某寄存器保存 `0x1000`，寄存器寻址直接使用这个数；寄存器间接寻址使用的是地址 `0x1000` 处的内容。

自增、自减和比例变址是扩展方式。课件通过 VAX 与 Alpha 样本说明：简单寻址、短偏移使用频繁，但字段还要照顾负数和长跳转。典型设计讨论给出的范围是**地址偏移 12–16 位、立即数 8–16 位**。

### 常数太长，怎样装进寄存器？

构造 32 位常数时，课件比较 MIPS 的 **16 + 16** 与 LoongArch 的 **20 + 12**。LoongArch 可先用 `LU12I.W` 写入 [31:12]，再用 `ORI` 填入低 12 位。构造 64 位常数时，再用 `LU32I.D` 和 `LU52I.D` 写上部各段。

<figure class="study-diagram">
  <div class="study-strip"><strong>从高位到低位</strong><ul class="study-blocks"><li>[63:52] LU52I.D</li><li>[51:32] LU32I.D</li><li>[31:12] LU12I.W</li><li>[11:0] ORI</li></ul></div>
  <figcaption>构造 64 位常数：每条指令写入相应的一段。</figcaption>
</figure>

LoongArch 采用 **32 位定长指令**，按操作需要组合寄存器和立即数字段。其转移设计包括取消延迟槽、支持以 PC 为源的运算和扩大相对转移的偏移范围。

## 5. RISC 指令集比较
{: #isa-compare}

### 格式和寻址有什么不同？

课件比较 MIPS、PowerPC、PA-RISC、SPARC、LoongArch 的 **32 位定长编码**。寄存器型记录操作码和寄存器；立即数型留出常数字段；转移型记录偏移或目标信息。各家的字段位置、长度不同。PowerPC、PA-RISC 在对照中还支持更丰富的寻址形式。

### 三类常用指令怎么看？

<div class="study-table" tabindex="0" role="region" aria-label="知识点对照表" markdown="1">

| 指令类别 | 看什么 | 例子 |
| --- | --- | --- |
| **Load–Store** | 方向、宽度和扩展方式 | `LD.B` 符号扩展，`LD.BU` 零扩展；`ST.W` 存一个字 |
| **ALU**（算术逻辑运算） | 输入和输出寄存器，或立即数字段 | `ADD.W` 做 32 位字加法，`ADD.D` 做 64 位双字加法 |
| **转移** | 何时跳、跳到哪里 | 相对目标 = 当前 PC + 解码后的位移；间接转移从寄存器取得目标 |

</div>

SPARC 常查条件码；MIPS、LoongArch 的定点分支可直接比较寄存器；PowerPC 有专门的条件寄存器，PA-RISC 常用寄存器比较。较窄的 load 做符号扩展时用符号位填高位，做零扩展时用 0 填高位。

### 各家做了哪些特别设计？

<div class="study-table" tabindex="0" role="region" aria-label="知识点对照表" markdown="1">

| 架构 | 例子 |
| --- | --- |
| MIPS | `LWL/LWR` 把跨边界的字节分段并入寄存器；对应地址受大小端影响 |
| SPARC | 调用时切换寄存器窗口，减少显式保存和恢复 |
| PA-RISC | 作废机制可根据条件取消下一条指令 |
| PowerPC | 可在访存时更新基址，也有乘加和结合计数更新的分支 |

</div>

## 6. C 语言的机器表示
{: #isa-c}

### C 程序怎样走到 CPU？

<figure class="study-diagram">
  <ol class="study-flow"><li>C 源码</li><li>编译器</li><li>汇编代码</li><li>汇编器</li><li>机器指令</li><li>CPU 执行</li></ol>
  <figcaption>从源代码到执行</figcaption>
</figure>

### 怎样调用函数并回来？

1. 调用者把实参放进寄存器或栈。常见整数参数依次用 `a0–a7`。
2. **`BL`** 跳到函数，把下一条指令的地址写进 `ra`。
3. 函数按需调整栈指针 `sp`、保存现场，执行函数体；通常从 `a0` 返回整数结果。
4. 函数恢复需要保存的状态，用 **`jr $ra`** 返回。

`t0–t8` 是暂存寄存器，调用者要继续用其中的值时应先保护。具体的栈帧和传参规则见[二进制接口](/tech/note/?id=mcpes-2026-ch041)。

> **补充理解**　如果一个函数还要调用别的函数，新的 `BL` 会覆盖 `ra`。外层函数要先保住原返回地址。

<figure class="study-diagram">
  <ol class="study-flow"><li>放参数</li><li>BL 写 ra 并跳转</li><li>执行函数</li><li>放返回值</li><li>jr ra 返回</li></ol>
  <figcaption>一次函数调用的往返</figcaption>
</figure>

### if-else 的两条路径

`beqz` 在条件为零时跳到 else；条件为真时顺序执行 then，再用 `b` 跳过 else。两条路径最后汇合。

<figure class="study-diagram">
  <p class="study-question">条件为零吗？</p>
  <div class="study-branches">
    <div><strong>是 ↙</strong>
  <ol class="study-flow"><li>跳到 else，执行 else</li></ol>
    </div>
    <div><strong>否 ↘</strong>
  <ol class="study-flow"><li>执行 then</li><li>跳过 else</li></ol>
    </div>
  </div>
  <p class="study-merge">↓ 两条路径到达同一个出口 ↓</p>
  <figcaption>beqz 负责条件跳转；b 负责直接越过 else。</figcaption>
</figure>

### switch 怎样找到分支？

case 值较密集时，可以把分支地址放进**跳转表**。也可用 `beq`、`blt` 等逐项比较；课件示例用 `-fno-jump-tables` 生成比较方案。

<figure class="study-diagram">
  <p class="study-question">a 在 10–17 之间吗？</p>
  <div class="study-branches">
    <div><strong>否 ↙</strong>
  <ol class="study-flow"><li>进入 default</li></ol>
    </div>
    <div><strong>是 ↘</strong>
  <ol class="study-flow"><li>下标 = a − 10</li><li>ld.d 读目标地址</li><li>jr 跳到该地址</li></ol>
    </div>
  </div>
  <figcaption>先检查范围，再查表。范围内的空缺值也可指向 default。</figcaption>
</figure>

<div class="study-table" tabindex="0" role="region" aria-label="知识点对照表" markdown="1">

| 输入 a | 表下标 a − 10 | 跳到哪里 |
| --- | --- | --- |
| 12 | 2 | `case 12` 和 `case 17` 共用的分支 |
| 13 | 3 | `default` |

</div>

一项地址占 8 B，因此**表项地址 = 表基址 + 下标 × 8**。课件示例还展示了顺序落入：`case 15` 执行 `c = b & 0xf` 后接着执行 `case 10` 的代码。

> **补充理解**　13 通过了范围检查，但表的第 3 号位置存的是 `default` 的地址。

### 三种循环从哪里回跳？

<div class="study-table" tabindex="0" role="region" aria-label="知识点对照表" markdown="1">

| 循环 | 条件放在哪？ | 第一次可能不执行循环体吗？ |
| --- | --- | --- |
| `while` | 入口，执行后回到入口判断 | 可以 |
| `for` | 初始化后先判断；循环体后先自增，再回去判断 | 可以 |
| `do-while` | 循环体之后 | 至少执行一次 |

</div>

讲义的累加例子以 `blt` 比较 `i < a`，用 `add.w` 累加、`addi.w` 自增。for 和 while 的例子用 `b` 回到判断处；do-while 在尾部用条件分支跳回循环体。

<figure class="study-diagram">
  <ol class="study-flow"><li>初始化</li><li>判断条件</li><li>执行循环体</li><li>自增</li><li>回到判断</li></ol>
  <figcaption>for 的回边回到条件判断，条件为假时退出</figcaption>
</figure>

### goto、break、continue、return

- `goto` 跳到指定标签；`break` 跳出当前循环或 switch。
- `continue` 进入下一轮在本循环中要执行的步骤，在 for 中先执行增量。
- `return` 按约定放置结果，再从函数返回。
