import type { ClassUnit } from './types';

// Computer science: hardware (how a computer works) and software (from code to running programs).
// Generated content: every code output below was produced by running the code.
export const CS_3: ClassUnit[] = [
  {
    id: 'cs-hardware',
    title: 'Hardware: how a computer works',
    summary: 'See how the parts of a computer fit together, follow a CPU through the fetch–decode–execute cycle, and program a tiny CPU in its own machine code and assembly language, all simulated in Python.',
    lessons: [
      {
        id: 'cs-computer-parts',
        title: 'The parts of a computer',
        summary: 'Name the parts of a computer and what each does, explain the von Neumann stored-program design and its buses, work out how much memory an address bus can reach, and use the memory hierarchy and caches to explain why some programs run far faster than others.',
        blocks: [
          { t: 'p', text: 'In the unit on logic gates and circuits you built the pieces of a computer one at a time: gates from switches, an adder and an ALU from gates, and registers and RAM from flip-flops. This unit puts those pieces together into a working machine. We start from the outside, with the parts you could point at if you opened up a laptop, and finish inside the processor itself.' },
          { t: 'p', text: 'A **computer** is a machine that takes in data (**input**), keeps it (**storage** and **memory**), changes it by following a list of instructions (**processing**) and sends results out (**output**). The list of instructions is the **program**. What makes a computer different from a calculator or a music box is that the program is itself just data held in memory: load a different program and the same hardware becomes a game, a word processor or a weather model.' },
          { t: 'table', caption: 'The main parts of a computer, typical for a laptop or phone today (sizes are illustrative)', head: ['Part', 'What it does', 'In a laptop', 'In a phone'], rows: [
            ['**CPU** (processor)', 'Fetches and carries out instructions; contains the ALU, registers and control unit', 'A processor chip with several cores', 'Part of one **system on a chip**'],
            ['**Main memory** (RAM)', 'Holds the programs and data in use right now; lost when the power goes', '8–32 GiB of RAM', '4–16 GiB, often stacked on the chip'],
            ['**Storage**', 'Keeps files and programs when the power is off', 'A solid-state drive (SSD)', 'Flash memory chips'],
            ['**Input**', 'Brings data in', 'Keyboard, trackpad, camera, microphone', 'Touchscreen, cameras, microphones, motion sensors, location receiver'],
            ['**Output**', 'Sends results out', 'Screen, speakers', 'Screen, speaker, vibration motor'],
            ['**Buses**', 'Groups of wires that carry addresses, data and control signals between the parts', 'Tracks on the main circuit board', 'Wiring inside the chip and the board']
          ] },
          { t: 'p', text: 'Two words cause a lot of confusion. **Memory** (main memory, RAM) is the fast working space the processor reads and writes all the time; it is **volatile**, which means it forgets everything when the power is cut. **Storage** (secondary storage: an SSD, a hard disk, a memory card) is slower but **non-volatile**: it keeps your files without power. When you open a photo, a copy is loaded from storage into memory; when you save, the copy in memory is written back to storage.' },
          { t: 'check', q: 'You are typing a school essay and the power suddenly cuts out. When the computer restarts, the version you saved ten minutes ago is there but the paragraph you wrote since is gone. Explain why in terms of memory and storage.', a: 'The saved version was written to storage (the SSD), which is non-volatile and keeps its data without power. The new paragraph only existed in RAM, which is volatile: its cells need power to hold their values (in the unit on logic gates and circuits, a latch only remembers while its feedback loop is powered), so it was lost.' },
          { t: 'p', text: 'In 1945 the mathematician John von Neumann wrote up a design for a stored-program computer that almost every computer since has followed. Its key idea is that instructions and data live side by side in the **same memory**, as numbers, and the processor fetches them one at a time.' },
          { t: 'box', kind: 'definition', title: 'The von Neumann (stored-program) architecture', text: [
            'A **central processing unit (CPU)** made of a **control unit** (which fetches instructions and decides what to do), an **arithmetic logic unit (ALU)** (which does the arithmetic and logic) and a few **registers** (tiny, very fast stores inside the CPU).',
            'One **main memory**: a long row of numbered cells. The number of a cell is its **address**. The **same memory** holds both the program\'s instructions and its data.',
            '**Buses** connect the CPU to memory and to input and output: the **address bus** says which cell, the **data bus** carries the value, and the **control bus** carries signals such as "read", "write" and the clock.',
            'The CPU repeats one loop for ever: fetch the next instruction from memory, decode it, execute it. You will build that loop in the next lesson, on the CPU.'
          ] },
          { t: 'p', text: 'A bus is literally a set of parallel wires, one per bit, so its **width** is how many bits it moves at once. The address bus is one-way (the CPU sends addresses out). The data bus is two-way: data comes in when the CPU reads and goes out when it writes. The control bus carries single-wire signals: a read/write line, the clock, and interrupt lines that let a device such as a keyboard tell the CPU "I have something for you" (more on interrupts in the lesson on operating systems).' },
          { t: 'p', text: 'The width of the address bus decides how much memory the CPU can reach. In the lesson on memory circuits you saw that a RAM chip uses its address bits to pick out one cell. With n address wires there are 2ⁿ different patterns of 0s and 1s, so 2ⁿ different addresses. If each address holds one byte, that is 2ⁿ bytes. (Powers like this follow the rules in Laws of indices in the Learn tab: one more wire multiplies by 2, since 2ⁿ⁺¹ = 2 × 2ⁿ.)' },
          {
            t: 'code',
            title: 'How much memory can an address bus reach?',
            code: `def human(n):
    """Write a number of bytes with binary prefixes."""
    units = ['bytes', 'KiB', 'MiB', 'GiB', 'TiB', 'PiB', 'EiB']
    i = 0
    while n >= 1024 and i < len(units) - 1:
        n = n / 1024
        i += 1
    return f'{n:g} {units[i]}'

for bits in [8, 16, 20, 24, 32, 48, 64]:
    addresses = 2 ** bits          # one byte per address
    print(f'{bits:2d} address lines: {addresses:>26,} bytes'
          f' = {human(addresses)}')`,
            output: ` 8 address lines:                        256 bytes = 256 bytes
16 address lines:                     65,536 bytes = 64 KiB
20 address lines:                  1,048,576 bytes = 1 MiB
24 address lines:                 16,777,216 bytes = 16 MiB
32 address lines:              4,294,967,296 bytes = 4 GiB
48 address lines:        281,474,976,710,656 bytes = 256 TiB
64 address lines: 18,446,744,073,709,551,616 bytes = 16 EiB`,
            explain: [
              'Each extra address line doubles the number of addresses, because every old pattern can now end in 0 or in 1. That is why the sizes grow so fast.',
              '`human` divides by 1024 = 2¹⁰ for each step, giving the binary prefixes KiB, MiB, GiB (kibi-, mebi-, gibi-bytes) from the lesson on binary.',
              'Many home computers of the early 1980s had 16 address lines, so they could reach at most 64 KiB at once. A 32-bit address reaches 4 GiB, a real limit that pushed computers to 64-bit addresses; today\'s chips actually use only about 48 of the 64 address bits, which still reaches 256 TiB.'
            ]
          },
          { t: 'example', title: 'Address bus and data bus', question: 'A small controller chip in a washing machine has a 16-bit address bus and an 8-bit data bus, and each address holds one byte. (a) How many addresses are there? (b) How much memory is that in KiB? (c) How many bus transfers does it take to read a 32-bit number? (d) How many would a 32-bit data bus need?', steps: [
            '(a) With 16 address wires there are 2¹⁶ = 65,536 different addresses, numbered 0 to 65,535 (in hex 0000 to FFFF).',
            '(b) 65,536 bytes ÷ 1024 = 64 KiB.',
            '(c) A 32-bit number is 4 bytes. The data bus carries 8 bits = 1 byte at a time, so it takes 4 transfers, one from each of 4 neighbouring addresses.',
            '(d) A 32-bit data bus carries all 4 bytes at once: 1 transfer. Widening the data bus is one way to make a computer faster without speeding up the clock.'
          ], answer: '65,536 addresses, 64 KiB, 4 transfers on the 8-bit bus and 1 on a 32-bit bus.' },
          { t: 'p', text: 'Storage makers count in powers of 10 (1 GB = 10⁹ bytes) while the computer usually reports powers of 2 (1 GiB = 2³⁰ = 1,073,741,824 bytes). That is why a "512 GB" drive shows up as about 476.8 GiB: 512 × 10⁹ ÷ 2³⁰ ≈ 476.8. No space has gone missing; it is the same number of bytes in a different unit.' },
          { t: 'example', title: 'Filling a phone with photos', question: 'A phone has 128 GB of storage. (a) What does the phone report in GiB? (b) If 100 GB is free and each photo takes about 4 MB, roughly how many photos fit? (c) An uncompressed 4000 × 3000 pixel photo with 3 bytes per pixel would need how many MB?', steps: [
            '(a) 128 × 10⁹ ÷ 2³⁰ = 128,000,000,000 ÷ 1,073,741,824 ≈ 119.2 GiB.',
            '(b) 100 GB ÷ 4 MB = (100 × 10⁹) ÷ (4 × 10⁶) = 25,000 photos.',
            '(c) 4000 × 3000 = 12,000,000 pixels, times 3 bytes (red, green and blue, as in the lesson on text, images and sound) = 36,000,000 bytes = 36 MB.',
            'So compression shrinks a photo from about 36 MB to about 4 MB, around 9 times smaller. Without it the free space would hold only (100 × 10⁹) ÷ (36 × 10⁶) ≈ 2777 photos.'
          ], answer: 'About 119.2 GiB reported; about 25,000 compressed photos; 36 MB for one uncompressed photo.' },
          { t: 'p', text: 'The CPU runs on a **clock**, the square-wave signal from the lesson on memory circuits that tells every flip-flop when to update. A clock speed of 3 GHz means 3 billion ticks per second, so one tick lasts 1 ÷ (3 × 10⁹) s ≈ 0.33 nanoseconds (ns). In that time light travels only about 10 cm, and electrical signals in wires are slower still. Physics alone means memory that is centimetres away cannot answer within one tick.' },
          { t: 'p', text: 'Designers solve this with a **memory hierarchy**: a few tiny, very fast stores right next to the ALU, backed by bigger and slower ones further away. Small fast memory (**SRAM**, built like the latches you met, about 6 transistors per bit) sits on the processor chip as **cache**. Main memory uses **DRAM**: one transistor and one tiny capacitor per bit, so it packs far more bits into a chip, but the charge leaks away and every cell must be refreshed many times a second, and reading it is slower.' },
          { t: 'table', caption: 'The memory hierarchy of a typical laptop at 3 GHz (rough, illustrative orders of magnitude)', head: ['Level', 'Typical size', 'Time to read', 'If one clock tick were 1 second'], rows: [
            ['Registers', 'a few hundred bytes', '≈ 0.3 ns (1 tick)', '1 second'],
            ['L1 cache', '32–64 KiB per core', '≈ 1 ns', '3 seconds'],
            ['L2 cache', '0.25–2 MiB per core', '≈ 4 ns', '12 seconds'],
            ['L3 cache', '8–64 MiB shared', '≈ 15 ns', '45 seconds'],
            ['Main memory (DRAM)', '8–32 GiB', '≈ 100 ns', '5 minutes'],
            ['SSD', '256 GB – 2 TB', '≈ 100 µs', 'about 3.5 days'],
            ['Hard disk', '1–20 TB', '≈ 10 ms', 'about 11.4 months']
          ] },
          {
            t: 'code',
            title: 'The memory hierarchy on a human time scale',
            code: `tick = 1 / 3e9                     # seconds per tick at 3 GHz
levels = [('L1 cache', 1e-9), ('L2 cache', 4e-9),
          ('L3 cache', 15e-9), ('RAM', 100e-9),
          ('SSD', 100e-6), ('hard disk', 10e-3)]

def say(seconds):
    for unit, size in [('days', 86400), ('hours', 3600),
                       ('minutes', 60)]:
        if seconds >= size:
            return f'{seconds / size:.1f} {unit}'
    return f'{seconds:.0f} seconds'

print(f'one tick = {tick * 1e9:.2f} ns, light moves '
      f'{3e8 * tick * 100:.0f} cm')
for name, t in levels:
    ticks = t / tick
    print(f'{name:10s} {ticks:>12,.0f} ticks  ~ {say(ticks)}')`,
            output: `one tick = 0.33 ns, light moves 10 cm
L1 cache              3 ticks  ~ 3 seconds
L2 cache             12 ticks  ~ 12 seconds
L3 cache             45 ticks  ~ 45 seconds
RAM                 300 ticks  ~ 5.0 minutes
SSD             300,000 ticks  ~ 3.5 days
hard disk    30,000,000 ticks  ~ 347.2 days`,
            explain: [
              '`ticks = t / tick` turns a real delay into clock ticks: the number of ticks the CPU would sit idle waiting for that level of memory.',
              '`say` then reads the number of ticks as if each tick were one second, which turns nanoseconds into something you can feel.',
              'A trip to RAM takes about 300 ticks, time enough for hundreds of instructions, and a hard disk read about 30 million. Waiting for memory, not arithmetic, is often what limits a program\'s speed.'
            ]
          },
          { t: 'p', text: 'A cache only helps if the data you want next is usually already in it, and for most programs it is, because of **locality**. **Temporal locality**: data used now is likely to be used again soon (a loop counter, the instructions of a loop). **Spatial locality**: data next to what you just used is likely to be used next (the next letter of a message, the next pixel of a row). So a cache never fetches a single byte: it fetches a whole **block** (or line) of neighbouring bytes, typically 64 at a time.' },
          { t: 'p', text: 'Here is a simplified **direct-mapped cache**: it has a fixed number of lines, and each block of memory may only live in one of them, line number = block number mod number of lines. If the block is there, that access is a **hit**; if not, it is a **miss**, and the block is fetched from RAM, pushing out whatever was in that line.' },
          {
            t: 'code',
            title: 'Simulating a cache: hits, misses and locality',
            code: `def count_hits(addresses, lines=8, block=16):
    stored = [None] * lines       # which block each line holds
    hits = 0
    for a in addresses:
        b = a // block            # the block this byte is in
        i = b % lines             # the one line it may use
        if stored[i] == b:
            hits += 1
        else:
            stored[i] = b         # miss: fetch the block
    return hits

for stride in [1, 2, 4, 8, 16, 32]:
    addr = [k * stride for k in range(256)]
    h = count_hits(addr)
    print(f'stride {stride:2d}: {h:3d} hits of 256 = {h / 256:.1%}')

W = 16                            # a 16 x 16 greyscale image
rows = [r * W + c for r in range(W) for c in range(W)]
cols = [r * W + c for c in range(W) for r in range(W)]
print('row by row:', count_hits(rows), 'hits')
print('column by column:', count_hits(cols), 'hits')`,
            output: `stride  1: 240 hits of 256 = 93.8%
stride  2: 224 hits of 256 = 87.5%
stride  4: 192 hits of 256 = 75.0%
stride  8: 128 hits of 256 = 50.0%
stride 16:   0 hits of 256 = 0.0%
stride 32:   0 hits of 256 = 0.0%
row by row: 240 hits
column by column: 0 hits`,
            explain: [
              '`b = a // block` finds which 16-byte block holds address a, and `b % lines` picks the only line that block may sit in. A real cache stores a shorter tag, but the idea is the same.',
              'Reading every byte in order (stride 1) misses once per block and then hits 15 times: 15/16 = 93.75%. With a stride of 16 or more, every read lands in a new block and nothing is ever reused.',
              'The image is stored row by row, so reading along rows has perfect spatial locality. Reading down columns jumps 16 bytes each time and the blocks keep pushing each other out: 0 hits, so every single read waits for RAM. Same pixels, same work, very different speed.'
            ]
          },
          { t: 'chart', chart: {
            title: 'Cache hit rate falls as the stride grows (8 lines of 16 bytes)',
            xlabel: 'stride between reads (bytes)',
            ylabel: 'hit rate (%)',
            series: [
              { kind: 'line', x: [1, 2, 4, 8, 16, 32], y: [93.75, 87.5, 75, 50, 0, 0], label: 'hit rate' }
            ],
            marks: [{ x: 1, y: 93.75, label: 'reading in order' }, { x: 16, y: 0, label: 'one read per block' }]
          } },
          { t: 'p', text: 'We can put a number on how much a cache helps. If a fraction m of accesses miss (the **miss rate**), each access takes the hit time, and the misses also wait the **miss penalty** to fetch from the next level down.' },
          { t: 'box', kind: 'rule', title: 'Average memory access time', text: [
            '`AMAT = hit time + miss rate × miss penalty`',
            'With several levels, the miss penalty of one level is the AMAT of the level below it: `AMAT = h₁ + m₁ × (h₂ + m₂ × penalty₂)`.',
            'So a cache is worth having when misses are rare: even a few per cent of slow misses can dominate the average.'
          ] },
          { t: 'example', title: 'How much does the cache help?', question: 'An L1 cache answers in 1 ns. Main memory takes 100 ns. (a) If 5% of accesses miss L1 and go to memory, what is the average access time? (b) What if 20% miss? (c) How much faster is (a) than having no cache at all?', steps: [
            '(a) AMAT = 1 + 0.05 × 100 = 1 + 5 = 6 ns.',
            '(b) AMAT = 1 + 0.20 × 100 = 1 + 20 = 21 ns: a miss rate four times bigger makes memory about 3.5 times slower on average.',
            '(c) With no cache every access takes 100 ns, so the cache in (a) is 100 ÷ 6 ≈ 16.7 times faster.',
            'This is why the column-by-column image loop above would run so much slower: its miss rate is 100%.'
          ], answer: '6 ns with a 5% miss rate, 21 ns with 20%, and about 16.7 times faster than no cache.' },
          { t: 'p', text: 'The single shared memory of the von Neumann design slows things down too: instructions and data must take turns on the same bus, and the CPU can process data far faster than the bus can deliver it. This gap is called the **von Neumann bottleneck**. The alternative, the **Harvard architecture**, gives instructions and data separate memories and buses so both can be fetched at once; it is common in small controller chips. Modern processors mix the two: one main memory as von Neumann wanted, but separate L1 caches for instructions and for data.' },
          { t: 'p', text: 'Inside a laptop the processor is usually one chip with several **cores**, each core a complete CPU with its own registers, ALU and L1 cache, so several programs can run truly at the same time. Next to it sit the RAM, an SSD, a wireless networking chip, the screen and keyboard controllers, and a fan with copper pipes to carry heat away. A phone squeezes almost all of this into a **system on a chip (SoC)**: fast cores for heavy work and small energy-saving cores for background jobs, a **GPU** (graphics processor) with many simple cores that work on thousands of pixels at once, a unit for running neural networks, a camera image processor and the mobile radio, with the RAM stacked right on top. Saving energy matters as much as speed in a phone, because every operation drains the battery and makes heat.' },
          { t: 'check', q: 'Why not build all of a computer\'s memory out of the fast SRAM used for L1 cache?', a: 'SRAM needs about 6 transistors per bit against one transistor and one capacitor for DRAM, so the same chip area holds far fewer bits and uses more power and makes more heat. And a big memory is physically bigger, so signals take longer to cross it and to find the right cell. Fast memory has to be small and close; the hierarchy gets most of the speed of the small memory with most of the size of the big one.' },
          { t: 'note', text: 'Common slips: mixing up memory (RAM, volatile, fast) with storage (SSD, non-volatile, slow); thinking the address bus width gives the size of numbers the CPU can add (that is the word size, often the data bus width); forgetting that 2ⁿ grows by doubling, so 32 address lines is 65,536 times more than 16, not twice as much; and mixing up GB (10⁹ bytes) with GiB (2³⁰ bytes).' }
        ],
        practice: [
          {
            q: 'A computer has a 24-bit address bus and each address holds one byte. How much memory can it address, in bytes and in MiB? How many times more could it address with a 32-bit bus?',
            a: 'With 24 address lines there are 2²⁴ = 16,777,216 addresses, so 16,777,216 bytes = 2²⁴ ÷ 2²⁰ = 16 MiB. A 32-bit bus gives 2³² addresses, which is 2³² ÷ 2²⁴ = 2⁸ = 256 times as many (4 GiB).'
          },
          {
            q: 'For each of these, say whether it is volatile or non-volatile, and whether it is inside the CPU, main memory or secondary storage: registers, L1 cache, RAM, the flash chip that holds the start-up program, an SSD, a USB memory stick.',
            a: 'Registers: volatile, inside the CPU. L1 cache: volatile, inside the CPU. RAM: volatile, main memory. Start-up flash (often called ROM or firmware): non-volatile; it sits beside main memory in the address space, so the CPU can run it straight after power-on. SSD: non-volatile, secondary storage. USB memory stick: non-volatile, secondary storage (removable).'
          },
          {
            q: 'An L1 cache answers in 1 ns and misses 10% of the time. Misses go to an L2 cache that answers in 5 ns and itself misses 20% of the time; those go to RAM, which takes 100 ns. Find the average memory access time.',
            a: 'Work from the bottom up. The miss penalty of L1 is the average time of L2: 5 + 0.2 × 100 = 5 + 20 = 25 ns. Then AMAT = 1 + 0.1 × 25 = 1 + 2.5 = 3.5 ns. Without the L2 cache it would be 1 + 0.1 × 100 = 11 ns, so the second level makes memory about 3 times faster on average.'
          },
          {
            q: 'A camera saves photos of 4000 × 3000 pixels with 3 bytes per pixel and no compression. How many whole photos fit on a 64 GB card (1 GB = 10⁹ bytes)?',
            a: 'One photo is 4000 × 3000 × 3 = 36,000,000 bytes = 36 MB. Then 64 × 10⁹ ÷ (36 × 10⁶) = 64,000 ÷ 36 ≈ 1777.8, so 1777 whole photos fit.'
          }
        ],
        exercises: [
          {
            task: 'Write `max_memory(bits)` that returns how many bytes an address bus with that many lines can reach (one byte per address). Then, for 16, 24 and 32 bits, print one line each in exactly the format `16 bits: 65536 bytes = 64 KiB` (the KiB value is the number of bytes divided by 1024, as a whole number).',
            starter: `def max_memory(bits):
    # Each address line doubles the number of addresses.
    return 0

for bits in [16, 24, 32]:
    n = max_memory(bits)
    print(f'{bits} bits: {n} bytes')`,
            hint: 'n address lines give 2ⁿ addresses, written `2 ** bits` in Python. Use `n // 1024` for the whole number of KiB.',
            solution: `def max_memory(bits):
    return 2 ** bits

for bits in [16, 24, 32]:
    n = max_memory(bits)
    print(f'{bits} bits: {n} bytes = {n // 1024} KiB')`,
            output: `16 bits: 65536 bytes = 64 KiB
24 bits: 16777216 bytes = 16384 KiB
32 bits: 4294967296 bytes = 4194304 KiB`
          },
          {
            task: 'Write `amat(hit_time, miss_rate, penalty)` that returns the average memory access time. Use it to print the AMAT of an L1 cache with hit time 1 ns and penalty 100 ns for miss rates 0.01, 0.05 and 0.2, one per line in exactly the format `miss rate 0.01: 2.0 ns` (one decimal place). Then print the two-level case from the practice problems (L1: 1 ns, miss rate 0.1; L2: 5 ns, miss rate 0.2; RAM 100 ns) as `two levels: 3.5 ns`.',
            starter: `def amat(hit_time, miss_rate, penalty):
    return hit_time

for m in [0.01, 0.05, 0.2]:
    print(f'miss rate {m}: {amat(1, m, 100):.1f} ns')`,
            hint: 'AMAT = hit time + miss rate × penalty. For two levels, the penalty of L1 is itself `amat(5, 0.2, 100)`.',
            solution: `def amat(hit_time, miss_rate, penalty):
    return hit_time + miss_rate * penalty

for m in [0.01, 0.05, 0.2]:
    print(f'miss rate {m}: {amat(1, m, 100):.1f} ns')
l2 = amat(5, 0.2, 100)
print(f'two levels: {amat(1, 0.1, l2):.1f} ns')`,
            output: `miss rate 0.01: 2.0 ns
miss rate 0.05: 6.0 ns
miss rate 0.2: 21.0 ns
two levels: 3.5 ns`
          },
          {
            task: 'Complete `count_hits` for a direct-mapped cache (block = address // block_size, line = block % lines; a hit if that line already holds that block, otherwise store the block there). An 8 × 32 image is stored row by row (address = row × 32 + column). With 8 lines of 16 bytes, print the hits for reading it row by row and column by column, in exactly the format `rows: 240 hits, columns: 0 hits`.',
            starter: `def count_hits(addresses, lines=8, block=16):
    stored = [None] * lines
    hits = 0
    for a in addresses:
        pass    # find the block and the line, then hit or miss
    return hits

W, H = 32, 8
rows = [r * W + c for r in range(H) for c in range(W)]
cols = [r * W + c for c in range(W) for r in range(H)]
print(f'rows: {count_hits(rows)} hits, columns: {count_hits(cols)} hits')`,
            hint: 'Inside the loop: `b = a // block`, `i = b % lines`, then `if stored[i] == b: hits += 1` else `stored[i] = b`.',
            solution: `def count_hits(addresses, lines=8, block=16):
    stored = [None] * lines
    hits = 0
    for a in addresses:
        b = a // block
        i = b % lines
        if stored[i] == b:
            hits += 1
        else:
            stored[i] = b
    return hits

W, H = 32, 8
rows = [r * W + c for r in range(H) for c in range(W)]
cols = [r * W + c for c in range(W) for r in range(H)]
print(f'rows: {count_hits(rows)} hits, columns: {count_hits(cols)} hits')`,
            output: `rows: 240 hits, columns: 0 hits`
          }
        ]
      },
      {
        id: 'cs-cpu',
        title: 'Inside the CPU: registers and the fetch–decode–execute cycle',
        summary: 'Name the registers inside a CPU and what each one holds, follow the fetch–decode–execute cycle step by step, decode and trace a program for a tiny 8-bit CPU by hand, simulate that CPU in Python, and estimate how long a program takes, with and without pipelining.',
        blocks: [
          { t: 'p', text: 'The previous lesson treated the processor as a box that "carries out instructions". Now we open the box. You already know its main parts from the unit on logic gates and circuits: an **ALU** that can add, subtract and compare, chosen by an operation selector; **registers** built from D flip-flops that hold a value until the next clock tick; and a **clock** that keeps everything in step. The missing piece is the **control unit**, which reads the program and tells the other parts what to do on each tick.' },
          { t: 'p', text: 'Registers are the CPU\'s own tiny memory: a handful of cells, each one word wide, wired directly to the ALU. Most of them have a special job in moving instructions and data around. The names below are the ones used in UK school courses; real processors also have many **general-purpose registers** for the program\'s own values.' },
          { t: 'table', caption: 'The registers of a simple CPU', head: ['Register', 'Full name', 'What it holds'], rows: [
            ['**PC**', 'program counter', 'the address of the **next** instruction to fetch'],
            ['**MAR**', 'memory address register', 'the address being read or written; it drives the address bus'],
            ['**MDR**', 'memory data register', 'the value just read from memory, or about to be written; it sits on the data bus'],
            ['**CIR**', 'current instruction register', 'the instruction being decoded and carried out'],
            ['**ACC**', 'accumulator', 'the working value: ALU results land here'],
            ['**Status**', 'status (flags) register', 'single bits about the last result, such as zero, negative and carry']
          ] },
          { t: 'p', text: 'To make this concrete we will use a toy computer called **T8**, small enough to follow by hand but complete enough to run real programs. T8 has 16 memory cells, with addresses 0 to 15, and each cell holds 8 bits. An instruction fits in one cell: the top 4 bits are the **opcode**, which says what to do, and the bottom 4 bits are an **address**, which says which memory cell to do it with. Four address bits reach exactly 2⁴ = 16 cells, which is why the memory has 16.' },
          { t: 'table', caption: 'The T8 instruction set. M[a] means "the value in memory cell a".', head: ['Opcode', 'Instruction', 'What it does', 'Example byte'], rows: [
            ['`0000`', '**HALT**', 'stop the machine', '`0000 0000`'],
            ['`0001`', '**LOAD** a', 'ACC ← M[a] (copy cell a into ACC)', '`0001 0101` = LOAD 5'],
            ['`0010`', '**STORE** a', 'M[a] ← ACC', '`0010 0111` = STORE 7'],
            ['`0011`', '**ADD** a', 'ACC ← ACC + M[a] (mod 256)', '`0011 0110` = ADD 6'],
            ['`0100`', '**SUB** a', 'ACC ← ACC − M[a] (mod 256)', '`0100 1101` = SUB 13'],
            ['`0101`', '**JMP** a', 'PC ← a (jump)', '`0101 0000` = JMP 0'],
            ['`0110`', '**JZ** a', 'if ACC = 0 then PC ← a', '`0110 1000` = JZ 8'],
            ['`0111`', '**JN** a', 'if ACC is negative (bit 7 is 1) then PC ← a', '`0111 0011` = JN 3'],
            ['`1000`', '**OUT**', 'output the value in ACC', '`1000 0000`']
          ] },
          { t: 'p', text: 'Arithmetic is done mod 256, exactly like the 8-bit adder from the unit on logic gates and circuits: 200 + 100 gives 44, because the carry out of bit 7 is lost. A result from 128 to 255 has its top bit set, so read as a two\'s complement number (the lesson on binary arithmetic) it is negative: 5 − 9 gives 252, which is −4. JN tests exactly that top bit.' },
          { t: 'example', title: 'Decoding instructions by hand', question: 'Decode the bytes `0011 1011`, `0x6A` and 128 as T8 instructions.', steps: [
            '`0011 1011`: the top 4 bits `0011` = 3 are the opcode, which is ADD. The bottom 4 bits `1011` = 8 + 2 + 1 = 11 are the address. So this is ADD 11: add the value in cell 11 to the accumulator.',
            '`0x6A`: each hex digit is exactly 4 bits, so the first digit is the opcode and the second the address. 6 is JZ and A = 10, so this is JZ 10: jump to cell 10 if the accumulator is zero.',
            '128 = `1000 0000`: opcode `1000` = 8 is OUT, and the address bits are ignored. So this is OUT.',
            'Shortcut: in hex, a T8 instruction reads straight off. 0x3B is ADD 11, 0x6A is JZ 10 and 0x80 is OUT.'
          ], answer: 'ADD 11, JZ 10 and OUT.' },
          {
            t: 'code',
            title: 'Decoding bytes: instructions or data?',
            code: `NAMES = ['HALT', 'LOAD', 'STORE', 'ADD', 'SUB', 'JMP', 'JZ', 'JN', 'OUT']

def decode(byte):
    opcode = byte >> 4            # shift right 4: the top 4 bits
    address = byte & 0b1111       # mask: keep the bottom 4 bits
    return opcode, address

# A program to add two numbers, with its data after it
memory = [0x15, 0x36, 0x27, 0x80, 0x00, 23, 19, 0]
for cell, byte in enumerate(memory):
    op, a = decode(byte)
    print(f'cell {cell}: {byte:08b} = {byte:3d} = 0x{byte:02X}'
          f'  as an instruction: {NAMES[op]} {a}')`,
            output: `cell 0: 00010101 =  21 = 0x15  as an instruction: LOAD 5
cell 1: 00110110 =  54 = 0x36  as an instruction: ADD 6
cell 2: 00100111 =  39 = 0x27  as an instruction: STORE 7
cell 3: 10000000 = 128 = 0x80  as an instruction: OUT 0
cell 4: 00000000 =   0 = 0x00  as an instruction: HALT 0
cell 5: 00010111 =  23 = 0x17  as an instruction: LOAD 7
cell 6: 00010011 =  19 = 0x13  as an instruction: LOAD 3
cell 7: 00000000 =   0 = 0x00  as an instruction: HALT 0`,
            explain: [
              '`byte >> 4` shifts the bits 4 places right, dropping the address bits, which leaves the opcode; this is the shift as division by 2⁴ from the lesson on binary arithmetic.',
              '`byte & 0b1111` is a bitwise AND with the **mask** 0000 1111: every bit ANDed with 0 becomes 0 and every bit ANDed with 1 stays, so only the address survives.',
              'Cells 5, 6 and 7 hold the data 23, 19 and 0, but they decode as LOAD 7, LOAD 3 and HALT just as happily. A byte is only an instruction if the PC points at it. This is the von Neumann stored-program idea from the previous lesson, seen from the inside.'
            ]
          },
          { t: 'p', text: 'The control unit runs one loop, over and over, from the moment the power comes on. Each pass is one **instruction cycle**, and it has three stages.' },
          { t: 'box', kind: 'method', title: 'The fetch–decode–execute cycle', text: [
            '**Fetch**: copy the PC into the MAR (`MAR ← PC`); memory sends the contents of that cell back over the data bus into the MDR (`MDR ← M[MAR]`); copy it into the CIR (`CIR ← MDR`); add 1 to the PC (`PC ← PC + 1`).',
            '**Decode**: the control unit splits the CIR into opcode and address, and turns the opcode into control signals that set up the ALU, the registers and the memory for this instruction.',
            '**Execute**: carry the instruction out. For ADD a: `MAR ← a`, `MDR ← M[MAR]`, `ACC ← ACC + MDR`. For JMP a: `PC ← a`. For HALT: stop.',
            'Then go back to fetch. Because the PC already points at the next cell, the program runs in order unless a jump writes a new address into the PC.'
          ] },
          { t: 'p', text: 'The arrow ← is **register transfer notation**: "the register on the left gets the value on the right at the next clock tick". In hardware each arrow is a set of wires plus a load signal on the receiving register, so the fetch stage alone takes a few ticks.' },
          { t: 'example', title: 'Tracing the add program by hand', question: 'Memory holds 0x15, 0x36, 0x27, 0x80, 0x00, 23, 19, 0 in cells 0 to 7. Trace the registers through every instruction cycle. What is output, and what is in cell 7 at the end?', steps: [
            'Start: PC = 0, ACC = 0. Fetch: MAR = 0, MDR = CIR = 0x15, PC becomes 1. Decode: LOAD 5. Execute: MAR = 5, MDR = 23, ACC = 23.',
            'Fetch from cell 1: CIR = 0x36, PC becomes 2. Decode: ADD 6. Execute: read cell 6 (19) and ACC = 23 + 19 = 42.',
            'Fetch from cell 2: CIR = 0x27, PC becomes 3. Decode: STORE 7. Execute: MAR = 7, MDR = 42, write it: cell 7 is now 42. ACC is unchanged.',
            'Fetch from cell 3: CIR = 0x80, PC becomes 4. Decode: OUT. Execute: 42 is output.',
            'Fetch from cell 4: CIR = 0x00, PC becomes 5. Decode: HALT. The machine stops, so the data in cells 5 to 7 is never run as instructions.'
          ], answer: 'The program outputs 42 and leaves 42 in cell 7, after 5 instruction cycles.' },
          { t: 'p', text: 'Now the whole CPU in Python. Each register is a variable, memory is a list of 16 numbers, and the `for` loop is the clock driving the instruction cycle. It prints one line per instruction, so you can compare it with the hand trace.' },
          {
            t: 'code',
            title: 'A tiny CPU, simulated step by step',
            code: `NAMES = ['HALT', 'LOAD', 'STORE', 'ADD', 'SUB', 'JMP', 'JZ', 'JN', 'OUT']

def run(program, limit=100):
    mem = program + [0] * (16 - len(program))   # 16 cells
    pc = acc = 0
    outputs = []
    for count in range(1, limit + 1):
        mar = pc                       # FETCH
        mdr = mem[mar]
        cir = mdr
        pc = (pc + 1) % 16
        op, addr = cir >> 4, cir & 0b1111      # DECODE
        if op == 1:                    # EXECUTE
            acc = mem[addr]
        elif op == 2:
            mem[addr] = acc
        elif op == 3:
            acc = (acc + mem[addr]) % 256
        elif op == 4:
            acc = (acc - mem[addr]) % 256
        elif op == 5:
            pc = addr
        elif op == 6 and acc == 0:
            pc = addr
        elif op == 7 and acc >= 128:
            pc = addr
        elif op == 8:
            outputs.append(acc)
        print(f'{mar:2d}: {cir:08b} {NAMES[op]:5s} {addr:2d}'
              f' | PC={pc:2d} ACC={acc:3d}')
        if op == 0:
            break
    return outputs, mem

out, mem = run([0x15, 0x36, 0x27, 0x80, 0x00, 23, 19, 0])
print('output:', out, '  cell 7 =', mem[7])`,
            output: ` 0: 00010101 LOAD   5 | PC= 1 ACC= 23
 1: 00110110 ADD    6 | PC= 2 ACC= 42
 2: 00100111 STORE  7 | PC= 3 ACC= 42
 3: 10000000 OUT    0 | PC= 4 ACC= 42
 4: 00000000 HALT   0 | PC= 5 ACC= 42
output: [42]   cell 7 = 42`,
            explain: [
              'The four fetch lines are the register transfers MAR ← PC, MDR ← M[MAR], CIR ← MDR and PC ← PC + 1. The `% 16` makes the PC wrap round from 15 to 0, as a 4-bit counter would.',
              'The `if`/`elif` chain is the decoder: exactly one branch runs, chosen by the opcode, just as a 4-to-16 decoder circuit turns on exactly one control line. HALT (opcode 0) and an untaken jump match no branch and change nothing.',
              '`% 256` keeps the accumulator to 8 bits, so overflow wraps round as in the hardware adder. `acc >= 128` is the test "bit 7 is 1", the sign bit.',
              'The printed trace matches the hand trace line for line: LOAD, ADD, STORE, OUT, HALT, with 42 output and 42 stored in cell 7.'
            ]
          },
          { t: 'check', q: 'Why does the CPU add 1 to the PC during the fetch stage, before it has even decoded the instruction, rather than after executing it?', a: 'So that a jump can simply overwrite the PC during execute. If the PC were incremented after execute, a jump to cell 8 would set PC = 8 and then be bumped to 9, skipping the target. Incrementing early also lets the next fetch start as soon as possible, which matters for pipelining.' },
          { t: 'p', text: 'Programs become interesting when they loop. T8 has no multiply instruction, so to multiply a × b we add a to a running total b times, counting b down to zero. Data lives in cells 11 to 14: a, the counter, the constant 1, and the total.' },
          { t: 'table', caption: 'A T8 program that multiplies 6 × 7 by repeated addition', head: ['Cell', 'Byte', 'Instruction', 'Meaning'], rows: [
            ['0', '`0x1E`', 'LOAD 14', 'ACC ← total'],
            ['1', '`0x3B`', 'ADD 11', 'ACC ← total + a'],
            ['2', '`0x2E`', 'STORE 14', 'total ← ACC'],
            ['3', '`0x1C`', 'LOAD 12', 'ACC ← count'],
            ['4', '`0x4D`', 'SUB 13', 'ACC ← count − 1'],
            ['5', '`0x2C`', 'STORE 12', 'count ← ACC'],
            ['6', '`0x68`', 'JZ 8', 'if count = 0, leave the loop'],
            ['7', '`0x50`', 'JMP 0', 'otherwise go round again'],
            ['8', '`0x1E`', 'LOAD 14', 'ACC ← total'],
            ['9', '`0x80`', 'OUT', 'output the answer'],
            ['10', '`0x00`', 'HALT', 'stop'],
            ['11–14', '6, 7, 1, 0', 'data', 'a = 6, count = 7, one = 1, total = 0']
          ] },
          { t: 'example', title: 'How many instructions does the loop run?', question: 'For the multiply program with count = b ≥ 1, find a formula for the number of instruction cycles, including HALT, and check it for b = 7.', steps: [
            'Every pass through the loop except the last runs cells 0 to 7: 8 instructions, ending with JMP 0. That happens b − 1 times.',
            'On the last pass the counter reaches 0, so JZ 8 jumps out: cells 0 to 6, which is 7 instructions.',
            'After the loop, cells 8, 9 and 10 run: 3 more instructions.',
            'Total = 8(b − 1) + 7 + 3 = 8b + 2. For b = 7: 8 × 7 + 2 = 58 instruction cycles.',
            'The time grows **linearly** with b: multiplying by 70 would take about 10 times as long as multiplying by 7. Counting steps like this is the start of the lesson on complexity.'
          ], answer: '8b + 2 instructions, which is 58 for 6 × 7.' },
          {
            t: 'code',
            title: 'Running a loop and counting the cycles',
            code: `def run(mem, limit=1000):
    mem = mem + [0] * (16 - len(mem))
    pc = acc = 0
    outputs = []
    for count in range(1, limit + 1):
        cir = mem[pc]                  # fetch
        pc = (pc + 1) % 16
        op, addr = cir >> 4, cir & 15  # decode
        if op == 0:                    # execute
            return outputs, count
        elif op == 1:
            acc = mem[addr]
        elif op == 2:
            mem[addr] = acc
        elif op == 3:
            acc = (acc + mem[addr]) % 256
        elif op == 4:
            acc = (acc - mem[addr]) % 256
        elif op == 5:
            pc = addr
        elif op == 6 and acc == 0:
            pc = addr
        elif op == 7 and acc >= 128:
            pc = addr
        elif op == 8:
            outputs.append(acc)
    return outputs, limit

multiply = [0x1E, 0x3B, 0x2E, 0x1C, 0x4D, 0x2C, 0x68, 0x50,
            0x1E, 0x80, 0x00, 6, 7, 1, 0]
for b in [1, 2, 7, 10]:
    prog = list(multiply)
    prog[12] = b                       # the counter cell
    out, cycles = run(prog)
    print(f'6 x {b:2d}: output {out}, {cycles} cycles, '
          f'8b + 2 = {8 * b + 2}')`,
            output: `6 x  1: output [6], 10 cycles, 8b + 2 = 10
6 x  2: output [12], 18 cycles, 8b + 2 = 18
6 x  7: output [42], 58 cycles, 8b + 2 = 58
6 x 10: output [60], 82 cycles, 8b + 2 = 82`,
            explain: [
              'This version folds MAR, MDR and CIR into one line, `cir = mem[pc]`, and returns as soon as it decodes HALT, giving the outputs and the number of instruction cycles.',
              '`prog[12] = b` changes the data in the counter cell before each run: the same program, different input. Because instructions and data share one memory, a program could even rewrite its own instructions this way.',
              'The cycle counts 10, 18, 58 and 82 match the formula 8b + 2 exactly, and 6 × 10 = 60 still fits in 8 bits. Try 6 × 50: the true answer 300 wraps round to 44.'
            ]
          },
          { t: 'p', text: 'How does the hardware do the decoding? The opcode bits feed a **decoder** circuit built from AND and NOT gates, which turns on exactly one of 16 output wires. Each wire switches on the **control signals** that instruction needs: which operation the ALU\'s selector picks, whether the accumulator loads the ALU result, whether memory is written, whether the PC loads a new address. For a conditional jump the "load PC" signal is ANDed with a flag from the ALU (zero for JZ, bit 7 for JN). A design like this, built straight from gates, is called **hardwired control**.' },
          { t: 'table', caption: 'Control signals for the execute stage of each T8 instruction', head: ['Instruction', 'ALU does', 'ACC loads?', 'Memory write?', 'PC loads the address?'], rows: [
            ['LOAD', 'pass the memory value through', 'yes', 'no', 'no'],
            ['STORE', 'nothing', 'no', 'yes', 'no'],
            ['ADD', 'ACC + value', 'yes', 'no', 'no'],
            ['SUB', 'ACC − value', 'yes', 'no', 'no'],
            ['JMP', 'nothing', 'no', 'no', 'yes'],
            ['JZ', 'test ACC = 0', 'no', 'no', 'only if the zero flag is 1'],
            ['JN', 'test bit 7', 'no', 'no', 'only if bit 7 is 1']
          ] },
          { t: 'p', text: 'How long does a program take? Three things multiply together: how many instructions run, how many clock ticks each one needs on average (its **CPI**, cycles per instruction), and how long one tick lasts.' },
          { t: 'box', kind: 'rule', title: 'The processor performance equation', text: [
            '`CPU time = instructions executed × CPI × time per tick`, where time per tick = 1 ÷ clock frequency.',
            'A program gets faster with fewer instructions (a better algorithm or a better compiler), fewer ticks per instruction (a better processor design) or a faster clock.'
          ] },
          { t: 'p', text: 'Suppose a simple T8 chip runs at 1 MHz (one tick per microsecond) and needs 4 ticks per instruction: 2 to fetch, 1 to decode and 1 to execute. The 58-instruction multiplication takes 58 × 4 × 1 µs = 232 µs. A modern core at 3 GHz that finishes about one instruction per tick would take 58 × 1 × 0.33 ns ≈ 19 ns, more than 10,000 times faster (and it has a multiply instruction, so it needs only a handful of instructions in the first place).' },
          { t: 'p', text: 'How can a CPU finish one instruction per tick when each instruction needs several stages? By **pipelining**, the idea of a production line: while one instruction is executing, the next is being decoded and the one after that fetched. Each instruction still takes 3 ticks from start to finish, but a new one completes every tick. Without a pipeline, n instructions take 3n ticks; with a 3-stage pipeline they take n + 2, the 2 extra ticks being the time to fill the pipe.' },
          {
            t: 'code',
            title: 'A three-stage pipeline, drawn tick by tick',
            code: `stages = ['F', 'D', 'E']          # fetch, decode, execute
n = 5                              # instructions
total = n + len(stages) - 1
print('tick:   ' + ' '.join(f'{t:2d}' for t in range(1, total + 1)))
for i in range(n):
    row = ['  '] * total
    for s, name in enumerate(stages):
        row[i + s] = ' ' + name    # instruction i, stage s: column i + s
    print(f'instr {i + 1}:' + ' '.join(row))
print(f'pipelined: {total} ticks, one after another: {3 * n} ticks')`,
            output: `tick:    1  2  3  4  5  6  7
instr 1: F  D  E
instr 2:    F  D  E
instr 3:       F  D  E
instr 4:          F  D  E
instr 5:             F  D  E
pipelined: 7 ticks, one after another: 15 ticks`,
            explain: [
              'Instruction i enters the pipe at tick i + 1 and moves one stage per tick, so it is in stage s at tick i + s + 1 (counting from 1). Reading down a column shows three different instructions busy at once.',
              'The last instruction finishes at tick n + 2 = 7 instead of 3n = 15. For a long program the pipeline approaches 3 times the speed, one instruction per tick.',
              'A jump spoils the picture: by the time JZ is executed, the instructions after it have already been fetched and may have to be thrown away. Real CPUs **predict** which way each jump will go to keep the pipe full.'
            ]
          },
          { t: 'chart', chart: {
            title: 'Ticks needed for n instructions',
            xlabel: 'number of instructions n',
            ylabel: 'clock ticks',
            series: [
              { kind: 'line', x: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], y: [3, 6, 9, 12, 15, 18, 21, 24, 27, 30], label: 'one at a time: 3n' },
              { kind: 'line', x: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], y: [3, 4, 5, 6, 7, 8, 9, 10, 11, 12], label: '3-stage pipeline: n + 2' }
            ],
            marks: [{ x: 5, y: 15, label: '15 ticks' }, { x: 5, y: 7, label: '7 ticks' }]
          } },
          { t: 'p', text: 'Real processors go much further: pipelines of 10 to 20 stages, several ALUs so that two to eight instructions can start each tick, and several cores, each running its own instruction cycle. But every one of them, from the chip in a smart light bulb to a supercomputer, still runs the same basic loop you just simulated: fetch, decode, execute, repeat.' },
          { t: 'note', text: 'Common slips: the PC holds the **address** of the next instruction, not the instruction itself (that goes into the CIR); the MAR holds addresses and the MDR holds data, never the other way round; STORE copies the accumulator into memory and leaves the accumulator unchanged; and an untaken conditional jump does nothing at all, so the program simply carries on with the next cell.' }
        ],
        practice: [
          {
            q: 'Decode these T8 bytes into instructions: `0001 1100`, `0x4D`, `0x70`, 41.',
            a: '`0001 1100`: opcode 0001 = LOAD, address 1100 = 12, so LOAD 12. `0x4D`: 4 = SUB, D = 13, so SUB 13. `0x70`: 7 = JN, address 0, so JN 0. 41 = 32 + 8 + 1 = `0010 1001`: opcode 0010 = STORE, address 1001 = 9, so STORE 9.'
          },
          {
            q: 'Memory holds 0x16, 0x37, 0x37, 0x80, 0x00, 0, 10, 5 in cells 0 to 7. Trace the PC and ACC after each instruction and give the output.',
            a: 'LOAD 6: ACC = 10, PC = 1. ADD 7: ACC = 15, PC = 2. ADD 7: ACC = 20, PC = 3. OUT: outputs 20, PC = 4. HALT: stops with PC = 5. The program outputs 20 (that is 10 + 2 × 5).'
          },
          {
            q: 'In the multiply program, cell 11 holds 200 and cell 12 holds 2. What is output, and why? How many instruction cycles run?',
            a: 'The loop adds 200 twice: 200, then 200 + 200 = 400, which wraps mod 256 to 400 − 256 = 144. The output is 144, not 400, because the accumulator has only 8 bits (overflow, as in the lesson on binary arithmetic). The count is still 8b + 2 = 8 × 2 + 2 = 18 cycles.'
          },
          {
            q: 'A program executes 2 million instructions on a CPU with a 2.5 GHz clock and an average CPI of 0.8. How long does it take? What clock speed would a CPU with CPI 2 need to match it?',
            a: 'Time per tick = 1 ÷ (2.5 × 10⁹) = 0.4 ns. CPU time = 2 × 10⁶ × 0.8 × 0.4 ns = 640,000 ns = 0.64 ms. With CPI 2, we need 2 × 10⁶ × 2 × t = 0.64 ms, so t = 0.16 ns per tick, a clock of 1 ÷ 0.16 ns = 6.25 GHz. A CPI below 1 means the CPU starts more than one instruction per tick on average.'
          }
        ],
        exercises: [
          {
            task: 'Write a **disassembler** for T8: for each byte of the multiply program in the starter, print its cell number and its instruction, one per line, in exactly the format `0: LOAD 14`. HALT and OUT have no address, so print just `10: HALT` and `9: OUT`. (Stop after cell 10; the data cells follow.)',
            starter: `NAMES = ['HALT', 'LOAD', 'STORE', 'ADD', 'SUB', 'JMP', 'JZ', 'JN', 'OUT']
program = [0x1E, 0x3B, 0x2E, 0x1C, 0x4D, 0x2C, 0x68, 0x50,
           0x1E, 0x80, 0x00]

for cell, byte in enumerate(program):
    opcode = 0      # the top 4 bits
    address = 0     # the bottom 4 bits
    print(f'{cell}: {NAMES[opcode]} {address}')`,
            hint: 'Use `byte >> 4` for the opcode and `byte & 0b1111` for the address. Print the address only when the name is not HALT or OUT.',
            solution: `NAMES = ['HALT', 'LOAD', 'STORE', 'ADD', 'SUB', 'JMP', 'JZ', 'JN', 'OUT']
program = [0x1E, 0x3B, 0x2E, 0x1C, 0x4D, 0x2C, 0x68, 0x50,
           0x1E, 0x80, 0x00]

for cell, byte in enumerate(program):
    opcode = byte >> 4
    address = byte & 0b1111
    name = NAMES[opcode]
    if name in ('HALT', 'OUT'):
        print(f'{cell}: {name}')
    else:
        print(f'{cell}: {name} {address}')`,
            output: `0: LOAD 14
1: ADD 11
2: STORE 14
3: LOAD 12
4: SUB 13
5: STORE 12
6: JZ 8
7: JMP 0
8: LOAD 14
9: OUT
10: HALT`
          },
          {
            task: 'Add a new instruction to the T8 simulator: opcode 9, `LDI n`, **load immediate**, which puts the number n itself (the bottom 4 bits) into the accumulator instead of reading memory cell n. Then run the program in the starter, which uses it, and print exactly `outputs: [12, 5]`.',
            starter: `def run(mem):
    mem = mem + [0] * (16 - len(mem))
    pc = acc = 0
    outputs = []
    while True:
        cir = mem[pc]
        pc = (pc + 1) % 16
        op, addr = cir >> 4, cir & 15
        if op == 0:
            return outputs
        elif op == 1:
            acc = mem[addr]
        elif op == 3:
            acc = (acc + mem[addr]) % 256
        elif op == 8:
            outputs.append(acc)
        # add opcode 9 here

# LDI 5, ADD 6, OUT, LDI 5, OUT, HALT, then the data 7 in cell 6
program = [0x95, 0x36, 0x80, 0x95, 0x80, 0x00, 7]
print('outputs:', run(program))`,
            hint: 'Add `elif op == 9: acc = addr`. The difference between LOAD 5 (the value **in** cell 5) and LDI 5 (the number 5 itself) is the difference between direct and immediate addressing.',
            solution: `def run(mem):
    mem = mem + [0] * (16 - len(mem))
    pc = acc = 0
    outputs = []
    while True:
        cir = mem[pc]
        pc = (pc + 1) % 16
        op, addr = cir >> 4, cir & 15
        if op == 0:
            return outputs
        elif op == 1:
            acc = mem[addr]
        elif op == 3:
            acc = (acc + mem[addr]) % 256
        elif op == 8:
            outputs.append(acc)
        elif op == 9:
            acc = addr

# LDI 5, ADD 6, OUT, LDI 5, OUT, HALT, then the data 7 in cell 6
program = [0x95, 0x36, 0x80, 0x95, 0x80, 0x00, 7]
print('outputs:', run(program))`,
            output: `outputs: [12, 5]`
          },
          {
            task: 'Write a T8 program, as a list of bytes, that counts down from 3, outputting 3, 2 and 1 and then halting. Put the counter in cell 7 and the constant 1 in cell 8. Plan: LOAD 7, OUT, SUB 8, STORE 7, JZ 6, JMP 0, HALT. Run it with the simulator in the starter so that it prints exactly `[3, 2, 1]`.',
            starter: `def run(mem, limit=100):
    mem = mem + [0] * (16 - len(mem))
    pc = acc = 0
    outputs = []
    for _ in range(limit):
        cir = mem[pc]
        pc = (pc + 1) % 16
        op, addr = cir >> 4, cir & 15
        if op == 0:
            break
        elif op == 1:
            acc = mem[addr]
        elif op == 2:
            mem[addr] = acc
        elif op == 4:
            acc = (acc - mem[addr]) % 256
        elif op == 5:
            pc = addr
        elif op == 6 and acc == 0:
            pc = addr
        elif op == 8:
            outputs.append(acc)
    return outputs

program = [0x00]     # replace with your 7 instructions and 2 data cells
print(run(program))`,
            hint: 'Each instruction is opcode × 16 + address, which is easiest in hex: LOAD 7 is 0x17 and OUT is 0x80. Cells 7 and 8 hold the data 3 and 1.',
            solution: `def run(mem, limit=100):
    mem = mem + [0] * (16 - len(mem))
    pc = acc = 0
    outputs = []
    for _ in range(limit):
        cir = mem[pc]
        pc = (pc + 1) % 16
        op, addr = cir >> 4, cir & 15
        if op == 0:
            break
        elif op == 1:
            acc = mem[addr]
        elif op == 2:
            mem[addr] = acc
        elif op == 4:
            acc = (acc - mem[addr]) % 256
        elif op == 5:
            pc = addr
        elif op == 6 and acc == 0:
            pc = addr
        elif op == 8:
            outputs.append(acc)
    return outputs

# LOAD 7, OUT, SUB 8, STORE 7, JZ 6, JMP 0, HALT, data: 3, 1
program = [0x17, 0x80, 0x48, 0x27, 0x66, 0x50, 0x00, 3, 1]
print(run(program))`,
            output: `[3, 2, 1]`
          }
        ]
      },
      {
        id: 'cs-machine-code',
        title: 'Machine code and assembly language',
        summary: 'Write programs in assembly language with labels, translate them into machine code by hand and with a two-pass assembler written in Python, build decisions and loops out of jumps, and see how a line of high-level code becomes a handful of instructions.',
        blocks: [
          { t: 'p', text: 'In the lesson on the CPU you programmed T8 by typing bytes such as 0x1E and 0x68. That is **machine code**: the numbers the processor actually fetches and decodes. It is the only language a CPU understands, but it is miserable for people. Nobody remembers that 0x68 means "jump to cell 8 if the accumulator is zero", and if you insert one instruction near the start, every jump address after it changes and must be recalculated by hand.' },
          { t: 'p', text: 'The first fix, from the late 1940s, was to let the computer do the bookkeeping. You write each instruction as a short word, a **mnemonic** such as LOAD or JZ, and you give names to the cells you jump to and the cells that hold data. A program called an **assembler** turns this text into machine code.' },
          { t: 'box', kind: 'definition', title: 'Machine code, assembly language and the assembler', text: [
            '**Machine code** is a program as the numbers the CPU executes: each instruction an opcode and an operand packed into bits.',
            '**Assembly language** writes the same instructions as text, one per line: a mnemonic (`LOAD`), an operand (`total`), and optionally a **label** in front (`done:`) that names that line\'s address. Comments after `;` are ignored.',
            'An **assembler** translates assembly into machine code. There is (almost) a one-to-one match: each line of assembly becomes one instruction.',
            'A **directive** is a line for the assembler rather than the CPU. In our T8 assembly, `DAT 6` means "put the number 6 in this cell".'
          ] },
          { t: 'p', text: 'Here is a program that outputs the larger of two numbers a and b. The trick is the subtraction: if a − b is negative, a is smaller, so we want b. The labels `useb` and `show` name the two places the program can jump to, and `a` and `b` name the data cells.' },
          { t: 'table', caption: 'The larger of two numbers, in T8 assembly and machine code', head: ['Cell', 'Label', 'Assembly', 'Machine code'], rows: [
            ['0', '', '`LOAD a`', '`0x18`'],
            ['1', '', '`SUB b` ; ACC = a − b', '`0x49`'],
            ['2', '', '`JN useb` ; negative: a < b', '`0x75`'],
            ['3', '', '`LOAD a`', '`0x18`'],
            ['4', '', '`JMP show`', '`0x56`'],
            ['5', 'useb', '`LOAD b`', '`0x19`'],
            ['6', 'show', '`OUT`', '`0x80`'],
            ['7', '', '`HALT`', '`0x00`'],
            ['8', 'a', '`DAT 9`', '`0x09`'],
            ['9', 'b', '`DAT 14`', '`0x0E`']
          ] },
          { t: 'example', title: 'Assembling by hand: the two passes', question: 'Turn the max program above into machine code, the way an assembler does.', steps: [
            '**Pass 1: find the labels.** Count the cells from 0, one per instruction or DAT line, and write down the address of every label. `useb` is on cell 5, `show` on cell 6, `a` on cell 8 and `b` on cell 9. This list is the **symbol table**.',
            '**Pass 2: encode each line.** Look up the opcode of the mnemonic and the address of the operand, then pack them as opcode × 16 + address. `LOAD a`: opcode 1, address 8, so 1 × 16 + 8 = 24 = 0x18.',
            '`SUB b` = 4 × 16 + 9 = 73 = 0x49. `JN useb` = 7 × 16 + 5 = 117 = 0x75. `JMP show` = 5 × 16 + 6 = 86 = 0x56. `LOAD b` = 0x19.',
            '`OUT` and `HALT` have no operand, so the address part is 0: 0x80 and 0x00. The DAT lines are just the numbers: 9 = 0x09 and 14 = 0x0E.',
            'Why two passes? Line 2 says `JN useb`, but `useb` is only defined three lines later. On a single pass the assembler would not yet know its address. Collecting all the labels first solves this **forward reference** problem.'
          ], answer: '18 49 75 18 56 19 80 00 09 0E (in hex). Run on T8, it outputs 14.' },
          { t: 'p', text: 'Now the same steps in Python. Pass 1 reads the text, drops comments, splits off labels and records each label\'s address in a dictionary. Pass 2 turns every line into a byte.' },
          {
            t: 'code',
            title: 'A two-pass assembler for T8',
            code: `OPS = {'HALT': 0, 'LOAD': 1, 'STORE': 2, 'ADD': 3, 'SUB': 4,
       'JMP': 5, 'JZ': 6, 'JN': 7, 'OUT': 8}

def assemble(source):
    cells, symbols = [], {}
    for text in source.splitlines():        # pass 1: cells and labels
        text = text.split(';')[0]           # drop comments
        if ':' in text:
            label, text = text.split(':')
            symbols[label.strip()] = len(cells)
        if text.split():
            cells.append(text.split())
    code = []
    for words in cells:                     # pass 2: encode
        arg = words[1] if len(words) > 1 else '0'
        value = symbols[arg] if arg in symbols else int(arg)
        if words[0] == 'DAT':
            code.append(value % 256)
        else:
            code.append(OPS[words[0]] * 16 + value)
    return code


source = """
        LOAD a
        SUB b        ; ACC = a - b
        JN useb      ; negative: a < b
        LOAD a
        JMP show
useb:   LOAD b
show:   OUT
        HALT
a:      DAT 9
b:      DAT 14
"""
code = assemble(source)
print(' '.join(f'{byte:02X}' for byte in code))
for address, byte in enumerate(code):
    print(f'{address:2d}: {byte:08b}')`,
            output: `18 49 75 18 56 19 80 00 09 0E
 0: 00011000
 1: 01001001
 2: 01110101
 3: 00011000
 4: 01010110
 5: 00011001
 6: 10000000
 7: 00000000
 8: 00001001
 9: 00001110`,
            explain: [
              'Pass 1 builds `symbols`, the symbol table. `len(cells)` is the address the next instruction will get, so a label is given the address of the line it sits on.',
              'In pass 2 an operand is looked up in the symbol table if it is a label, and otherwise read as a number, so `LOAD 8` and `LOAD a` assemble to the same byte.',
              '`OPS[words[0]] * 16 + value` packs the 4-bit opcode into the top half of the byte: multiplying by 16 = 2⁴ is a shift left by 4. It is exactly the reverse of the `>> 4` and `& 0b1111` that the CPU uses to decode.',
              'The output matches the hand-assembled bytes, and the binary listing is what would be loaded into memory, one byte per cell.'
            ]
          },
          { t: 'check', q: 'A programmer inserts one extra instruction at the very start of the max program. Which bytes of the machine code change, and what does the assembly source need?', a: 'Every label moves down by one cell: useb becomes 6, show 7, a 9 and b 10. So every instruction that mentions a label changes: LOAD a becomes 0x19, SUB b 0x4A, JN useb 0x76, JMP show 0x57, LOAD b 0x1A. In the assembly source nothing else changes at all: you add the line and run the assembler again. That is the main reason labels exist.' },
          { t: 'p', text: 'High-level languages have `if`, `else`, `while` and `for`. Assembly has only jumps. Every decision and every loop is built from a test that sets up the accumulator, a conditional jump that skips somewhere, and plain jumps to glue the pieces together. Once you know the patterns, you can translate any small program by hand, and this is exactly what a compiler does automatically (see the lesson on compilers and interpreters).' },
          { t: 'table', caption: 'Translating high-level code into jumps', head: ['High-level code', 'T8 assembly pattern'], rows: [
            ['`c = a + b`', '`LOAD a` · `ADD b` · `STORE c`'],
            ['`if x == 0:` (body)', '`LOAD x` · `JZ then` · `JMP end` · `then:` (body) · `end:`'],
            ['`if a < b:` (A) `else:` (B)', '`LOAD a` · `SUB b` · `JN yes` · (B) · `JMP end` · `yes:` (A) · `end:`'],
            ['`while n != 0:` (body)', '`top: LOAD n` · `JZ end` · (body) · `JMP top` · `end:`'],
            ['`print(x)`', '`LOAD x` · `OUT`']
          ] },
          { t: 'p', text: 'Notice that the jump usually tests the **opposite** of the high-level condition. `while n != 0` becomes "if n is zero, jump out of the loop"; the body runs when the jump is not taken. Every `while` loop has one conditional jump at the top to leave and one unconditional jump at the bottom to go round again.' },
          { t: 'example', title: 'Translating a while loop', question: 'Translate this Python into T8 assembly and work out its output: `n = 4`, `total = 0`, then `while n != 0:` `total = total + n` and `n = n - 1`, and finally `print(total)`.', steps: [
            'Data first: give each variable a cell with a label, `n: DAT 4` and `total: DAT 0`. T8 has no "subtract 1" instruction, so we also need a cell holding the constant 1: `one: DAT 1`.',
            'Loop test: `top: LOAD n` then `JZ end`. If n is zero, jump past the loop; otherwise fall through into the body.',
            'Body: `LOAD total`, `ADD n`, `STORE total` does total = total + n; then `LOAD n`, `SUB one`, `STORE n` does n = n − 1. Finish with `JMP top` to test again.',
            'After the loop: `end: LOAD total`, `OUT`, `HALT`. Counting cells: the instructions fill 0 to 11, and the data goes in cells 12, 13 and 14, which just fits in T8\'s 16 cells.',
            'Running it: total takes the values 4, 4 + 3 = 7, 7 + 2 = 9, 9 + 1 = 10, and then n = 0 so the loop ends.'
          ], answer: 'The program outputs 10 = 4 + 3 + 2 + 1, the same as the Python.' },
          {
            t: 'code',
            title: 'Assembling the while loop',
            code: `OPS = {'HALT': 0, 'LOAD': 1, 'STORE': 2, 'ADD': 3, 'SUB': 4,
       'JMP': 5, 'JZ': 6, 'JN': 7, 'OUT': 8}

def assemble(source):
    cells, symbols = [], {}
    for text in source.splitlines():        # pass 1: cells and labels
        text = text.split(';')[0]           # drop comments
        if ':' in text:
            label, text = text.split(':')
            symbols[label.strip()] = len(cells)
        if text.split():
            cells.append(text.split())
    code = []
    for words in cells:                     # pass 2: encode
        arg = words[1] if len(words) > 1 else '0'
        value = symbols[arg] if arg in symbols else int(arg)
        if words[0] == 'DAT':
            code.append(value % 256)
        else:
            code.append(OPS[words[0]] * 16 + value)
    return code


source = """
top:    LOAD n       ; while n != 0:
        JZ end
        LOAD total   ;     total = total + n
        ADD n
        STORE total
        LOAD n       ;     n = n - 1
        SUB one
        STORE n
        JMP top
end:    LOAD total   ; print(total)
        OUT
        HALT
n:      DAT 4
total:  DAT 0
one:    DAT 1
"""
code = assemble(source)
print(len(code), 'cells:', ' '.join(f'{b:02X}' for b in code))`,
            output: `15 cells: 1C 69 1D 3C 2D 1C 4E 2C 50 1D 80 00 04 00 01`,
            explain: [
              'The `while` loop has become `JZ end` at the top (leave when n is zero) and `JMP top` at the bottom (go round again). The assembler works out that `end` is cell 9 and `top` is cell 0, so `JZ end` is 0x69 and `JMP top` is 0x50.',
              'Testing at the **top** of the loop means that a starting value n = 0 correctly outputs 0 without running the body at all. The multiply program in the lesson on the CPU tested at the bottom, which is why it needed b ≥ 1.',
              'The 15 bytes fill cells 0 to 14 of the 16. Bigger programs need a CPU with more address bits, which is one reason real instructions are 32 bits or longer.'
            ]
          },
          { t: 'p', text: 'Finally, run the machine code. The CPU below is the one from the lesson on the CPU, squeezed into fewer lines. It runs the while loop, then tests the max program on several pairs of inputs, including some large ones.' },
          {
            t: 'code',
            title: 'Running the machine code and testing the max program',
            code: `def run(mem, limit=500):
    mem = mem + [0] * (16 - len(mem))
    pc = acc = 0
    out = []
    for _ in range(limit):
        op, a = mem[pc] >> 4, mem[pc] & 15      # fetch and decode
        pc = (pc + 1) % 16
        if op == 0: break                       # execute
        if op == 1: acc = mem[a]
        if op == 2: mem[a] = acc
        if op == 3: acc = (acc + mem[a]) % 256
        if op == 4: acc = (acc - mem[a]) % 256
        if op == 5 or (op == 6 and acc == 0) or (op == 7 and acc > 127):
            pc = a
        if op == 8: out.append(acc)
    return out

loop_code = [0x1C, 0x69, 0x1D, 0x3C, 0x2D, 0x1C, 0x4E, 0x2C,
             0x50, 0x1D, 0x80, 0x00, 4, 0, 1]
print('while loop outputs', run(loop_code))

max_code = [0x18, 0x49, 0x75, 0x18, 0x56, 0x19, 0x80, 0x00, 9, 14]
for a, b in [(9, 14), (14, 9), (7, 7), (100, 27), (200, 10), (10, 200)]:
    prog = list(max_code)
    prog[8], prog[9] = a, b          # the data cells
    got = run(prog)[0]
    verdict = 'ok' if got == max(a, b) else 'WRONG'
    print(f'max({a:3d}, {b:3d}): a - b as a byte = {(a - b) % 256:3d},'
          f' output {got:3d}  {verdict}')`,
            output: `while loop outputs [10]
max(  9,  14): a - b as a byte = 251, output  14  ok
max( 14,   9): a - b as a byte =   5, output  14  ok
max(  7,   7): a - b as a byte =   0, output   7  ok
max(100,  27): a - b as a byte =  73, output 100  ok
max(200,  10): a - b as a byte = 190, output  10  WRONG
max( 10, 200): a - b as a byte =  66, output  10  WRONG`,
            explain: [
              'This is the CPU from the lesson on the CPU, written more compactly. It runs the bytes produced by the assembler: the while loop outputs 10, as the hand trace said. The CPU never sees the assembly text, only the numbers.',
              'Machine code can be right for the inputs you tried and still be wrong. For 200 and 10, a − b = 190 has bit 7 set, so JN treats it as negative (190 − 256 = −66) and the program outputs b = 10. For 10 and 200, 10 − 200 = −190 wraps to 66, which looks positive. Both answers are wrong.',
              'The bug is not in the CPU but in mixing up **unsigned** numbers (0 to 255) with **signed** ones (−128 to 127): JN gives the right answer only while a − b fits in a signed byte. Real CPUs keep separate flags for each: a **carry** flag for unsigned comparisons and an **overflow** flag for signed ones, set by the ALU on every subtraction.'
            ]
          },
          { t: 'p', text: 'Real instruction sets differ from T8 in scale rather than in kind. A modern CPU has 16 to 32 **general-purpose registers**, so most work happens in registers without touching memory, and instructions such as `add r1, r2, r3` name three registers at once. Many designs are **load/store**: only LOAD and STORE may touch memory, which keeps each instruction simple (the **RISC** idea, reduced instruction set computer). Others have hundreds of instructions, some of which do a lot of work at once (**CISC**, complex instruction set computer). Instruction lengths range from a fixed 4 bytes in some designs to anything from 1 to 15 bytes in others.' },
          { t: 'table', caption: 'Addressing modes: different ways for an instruction to find its data', head: ['Addressing mode', 'Example', 'The operand is…', 'Used for'], rows: [
            ['**Immediate**', '`LDI 5`', 'the number 5 itself', 'constants'],
            ['**Direct**', '`LOAD 5`', 'the value in cell 5', 'named variables'],
            ['**Indirect**', '`LOAD (5)`', 'the value in the cell whose address is in cell 5', 'pointers'],
            ['**Indexed**', '`LOAD 5[X]`', 'the value in cell 5 + X, for an index register X', 'arrays and lists']
          ] },
          { t: 'p', text: 'T8 has only direct addressing, which is why it cannot easily loop over a list: the address is baked into each instruction. Early programmers got round this with **self-modifying code**, adding 1 to the LOAD instruction itself, treated as data, so that it read the next cell next time round. It works because of the stored-program idea, but it makes programs very hard to understand. It is also dangerous: if a bug lets input data be written over instructions, an attacker can change what the program does. Modern operating systems defend against this by marking each area of memory as writable or as executable, but normally not both (more in the lesson on operating systems).' },
          { t: 'p', text: 'Two more features complete a real instruction set. **Function calls** need a way to come back: a CALL instruction saves the return address (on a **stack**, see the lesson on data structures) and jumps; RET jumps back to the saved address. And **input and output** are done either with special instructions or by reading and writing special addresses that are wired to devices instead of memory.' },
          { t: 'p', text: 'Machine code belongs to one instruction set: bytes for one family of processors mean nothing to another. That is why the same app is built separately for laptops and for phones that use different instruction sets, and why most programmers write in high-level languages and let a compiler produce the machine code for each target. The next unit starts exactly there.' },
          { t: 'note', text: 'Common slips: forgetting that labels stand for **addresses**, so `LOAD a` loads the value in the cell labelled a, not the letter a; forgetting a HALT, so the CPU runs on into the data and executes it as instructions; testing the wrong condition (the jump tests the opposite of the `if`); and assuming JN means "less than" for numbers that do not fit in a signed byte.' }
        ],
        practice: [
          {
            q: 'Hand-assemble this program: `top: LOAD x`, `OUT`, `ADD x`, `STORE x`, `JZ end`, `JMP top`, `end: HALT`, `x: DAT 1`. Give the symbol table, the machine code in hex, and the output.',
            a: 'Pass 1: top = 0, end = 6, x = 7. Pass 2: LOAD x = 0x17, OUT = 0x80, ADD x = 0x37, STORE x = 0x27, JZ end = 0x66, JMP top = 0x50, HALT = 0x00, DAT 1 = 0x01. Running it: x starts at 1; each pass outputs x, then ACC = x + x = 2x is stored back. Output 1, 2, 4, 8, 16, 32, 64, 128. Then 128 + 128 = 256 wraps to 0, so JZ end is taken and the program halts.'
          },
          {
            q: 'Disassemble this machine code into assembly with labels, and say what it does: 0x15 0x46 0x73 0x80 0x00 then data 30, 12.',
            a: '0x15 = LOAD 5, 0x46 = SUB 6, 0x73 = JN 3, 0x80 = OUT, 0x00 = HALT, then the data 30 and 12. Give the cells names: x: DAT 30 (cell 5), y: DAT 12 (cell 6), and label cell 3 as show. So: LOAD x, SUB y, JN show, show: OUT, HALT. Whether or not the jump is taken the next instruction is OUT, so the jump does nothing useful. It outputs x − y = 18.'
          },
          {
            q: 'Translate into T8 assembly: `if a == b: print(1) else: print(0)`, with a and b in data cells. You may add constant cells.',
            a: 'Test a − b against zero: `LOAD a`, `SUB b`, `JZ same`, `LOAD zero`, `JMP show`, `same: LOAD one`, `show: OUT`, `HALT`, then data `a: DAT …`, `b: DAT …`, `zero: DAT 0`, `one: DAT 1`. (This test is safe for all bytes: a − b is 0 mod 256 exactly when a = b.)'
          },
          {
            q: 'Explain why the max program outputs the wrong answer for a = 200 and b = 10, and suggest an input range for which it is always right.',
            a: '200 − 10 = 190, which in 8 bits is 1011 1110. Bit 7 is 1, so JN reads it as the negative number 190 − 256 = −66 and jumps to output b = 10. The comparison is only right when a − b lies between −128 and 127 (the signed 8-bit range). That is guaranteed if both a and b are between 0 and 127, since then a − b is between −127 and 127.'
          }
        ],
        exercises: [
          {
            task: 'Write T8 assembly that outputs the powers of two 1, 2, 4, …, 128 and then halts. Use one data cell `x: DAT 1`: output it, double it with `ADD x` (ACC + x = 2x) and store it back; after 128 the doubling wraps round to 0, so `JZ` can end the loop. Replace the source in the starter so that it prints exactly `[1, 2, 4, 8, 16, 32, 64, 128]`.',
            starter: `OPS = {'HALT': 0, 'LOAD': 1, 'STORE': 2, 'ADD': 3, 'SUB': 4,
       'JMP': 5, 'JZ': 6, 'JN': 7, 'OUT': 8}

def assemble(source):
    cells, symbols = [], {}
    for text in source.splitlines():        # pass 1: cells and labels
        text = text.split(';')[0]           # drop comments
        if ':' in text:
            label, text = text.split(':')
            symbols[label.strip()] = len(cells)
        if text.split():
            cells.append(text.split())
    code = []
    for words in cells:                     # pass 2: encode
        arg = words[1] if len(words) > 1 else '0'
        value = symbols[arg] if arg in symbols else int(arg)
        if words[0] == 'DAT':
            code.append(value % 256)
        else:
            code.append(OPS[words[0]] * 16 + value)
    return code

def run(mem, limit=500):
    mem = mem + [0] * (16 - len(mem))
    pc = acc = 0
    out = []
    for _ in range(limit):
        op, a = mem[pc] >> 4, mem[pc] & 15      # fetch and decode
        pc = (pc + 1) % 16
        if op == 0: break                       # execute
        if op == 1: acc = mem[a]
        if op == 2: mem[a] = acc
        if op == 3: acc = (acc + mem[a]) % 256
        if op == 4: acc = (acc - mem[a]) % 256
        if op == 5 or (op == 6 and acc == 0) or (op == 7 and acc > 127):
            pc = a
        if op == 8: out.append(acc)
    return out

source = """
        HALT
"""
print(run(assemble(source)))`,
            hint: 'Seven instructions and one DAT: `top: LOAD x`, `OUT`, `ADD x`, `STORE x`, `JZ end`, `JMP top`, `end: HALT`, then `x: DAT 1`.',
            solution: `OPS = {'HALT': 0, 'LOAD': 1, 'STORE': 2, 'ADD': 3, 'SUB': 4,
       'JMP': 5, 'JZ': 6, 'JN': 7, 'OUT': 8}

def assemble(source):
    cells, symbols = [], {}
    for text in source.splitlines():        # pass 1: cells and labels
        text = text.split(';')[0]           # drop comments
        if ':' in text:
            label, text = text.split(':')
            symbols[label.strip()] = len(cells)
        if text.split():
            cells.append(text.split())
    code = []
    for words in cells:                     # pass 2: encode
        arg = words[1] if len(words) > 1 else '0'
        value = symbols[arg] if arg in symbols else int(arg)
        if words[0] == 'DAT':
            code.append(value % 256)
        else:
            code.append(OPS[words[0]] * 16 + value)
    return code

def run(mem, limit=500):
    mem = mem + [0] * (16 - len(mem))
    pc = acc = 0
    out = []
    for _ in range(limit):
        op, a = mem[pc] >> 4, mem[pc] & 15      # fetch and decode
        pc = (pc + 1) % 16
        if op == 0: break                       # execute
        if op == 1: acc = mem[a]
        if op == 2: mem[a] = acc
        if op == 3: acc = (acc + mem[a]) % 256
        if op == 4: acc = (acc - mem[a]) % 256
        if op == 5 or (op == 6 and acc == 0) or (op == 7 and acc > 127):
            pc = a
        if op == 8: out.append(acc)
    return out

source = """
top:    LOAD x
        OUT
        ADD x        ; ACC = x + x
        STORE x
        JZ end       ; 128 + 128 wraps to 0
        JMP top
end:    HALT
x:      DAT 1
"""
print(run(assemble(source)))`,
            output: `[1, 2, 4, 8, 16, 32, 64, 128]`
          },
          {
            task: 'Write `symbol_table(source)`, pass 1 of an assembler: go through the lines, ignore everything after `;`, and give each label (the text before a `:`) the address of its line, counting only lines that contain an instruction or DAT. For the program in the starter, print the labels in order, one per line, in exactly the format `top = 0`.',
            starter: `source = """
top:    LOAD n       ; test: n - d
        SUB d
        JN end
        STORE n
        LOAD q
        ADD one
        STORE q
        JMP top
end:    LOAD q
        OUT
        HALT
n:      DAT 23
d:      DAT 5
q:      DAT 0
one:    DAT 1
"""

def symbol_table(source):
    symbols = {}
    address = 0
    for text in source.splitlines():
        pass    # drop the comment, find a label, count the line
    return symbols

for label, address in symbol_table(source).items():
    print(f'{label} = {address}')`,
            hint: 'For each line: `text = text.split(";")[0]`; if there is a `:`, split it into label and rest and store `symbols[label.strip()] = address`; then, if the rest still has words, add 1 to `address`.',
            solution: `source = """
top:    LOAD n       ; test: n - d
        SUB d
        JN end
        STORE n
        LOAD q
        ADD one
        STORE q
        JMP top
end:    LOAD q
        OUT
        HALT
n:      DAT 23
d:      DAT 5
q:      DAT 0
one:    DAT 1
"""

def symbol_table(source):
    symbols = {}
    address = 0
    for text in source.splitlines():
        text = text.split(';')[0]
        if ':' in text:
            label, text = text.split(':')
            symbols[label.strip()] = address
        if text.split():
            address += 1
    return symbols

for label, address in symbol_table(source).items():
    print(f'{label} = {address}')`,
            output: `top = 0
end = 8
n = 11
d = 12
q = 13
one = 14`
          },
          {
            task: 'Division is repeated subtraction: 23 ÷ 5 = 4 because you can take 5 away from 23 four times before going negative. Write T8 assembly with data `n: DAT 23`, `d: DAT 5`, `q: DAT 0` and `one: DAT 1` that loops: compute n − d; if it is negative, leave the loop; otherwise store it in n and add 1 to q. After the loop output q. It must fit in 16 cells and print exactly `[4]`.',
            starter: `OPS = {'HALT': 0, 'LOAD': 1, 'STORE': 2, 'ADD': 3, 'SUB': 4,
       'JMP': 5, 'JZ': 6, 'JN': 7, 'OUT': 8}

def assemble(source):
    cells, symbols = [], {}
    for text in source.splitlines():        # pass 1: cells and labels
        text = text.split(';')[0]           # drop comments
        if ':' in text:
            label, text = text.split(':')
            symbols[label.strip()] = len(cells)
        if text.split():
            cells.append(text.split())
    code = []
    for words in cells:                     # pass 2: encode
        arg = words[1] if len(words) > 1 else '0'
        value = symbols[arg] if arg in symbols else int(arg)
        if words[0] == 'DAT':
            code.append(value % 256)
        else:
            code.append(OPS[words[0]] * 16 + value)
    return code

def run(mem, limit=500):
    mem = mem + [0] * (16 - len(mem))
    pc = acc = 0
    out = []
    for _ in range(limit):
        op, a = mem[pc] >> 4, mem[pc] & 15      # fetch and decode
        pc = (pc + 1) % 16
        if op == 0: break                       # execute
        if op == 1: acc = mem[a]
        if op == 2: mem[a] = acc
        if op == 3: acc = (acc + mem[a]) % 256
        if op == 4: acc = (acc - mem[a]) % 256
        if op == 5 or (op == 6 and acc == 0) or (op == 7 and acc > 127):
            pc = a
        if op == 8: out.append(acc)
    return out

source = """
        HALT
n:      DAT 23
d:      DAT 5
q:      DAT 0
one:    DAT 1
"""
print(run(assemble(source)))`,
            hint: 'The loop is 8 instructions: `top: LOAD n`, `SUB d`, `JN end`, `STORE n`, `LOAD q`, `ADD one`, `STORE q`, `JMP top`. After it: `end: LOAD q`, `OUT`, `HALT`. That is 11 instructions plus 4 data cells = 15.',
            solution: `OPS = {'HALT': 0, 'LOAD': 1, 'STORE': 2, 'ADD': 3, 'SUB': 4,
       'JMP': 5, 'JZ': 6, 'JN': 7, 'OUT': 8}

def assemble(source):
    cells, symbols = [], {}
    for text in source.splitlines():        # pass 1: cells and labels
        text = text.split(';')[0]           # drop comments
        if ':' in text:
            label, text = text.split(':')
            symbols[label.strip()] = len(cells)
        if text.split():
            cells.append(text.split())
    code = []
    for words in cells:                     # pass 2: encode
        arg = words[1] if len(words) > 1 else '0'
        value = symbols[arg] if arg in symbols else int(arg)
        if words[0] == 'DAT':
            code.append(value % 256)
        else:
            code.append(OPS[words[0]] * 16 + value)
    return code

def run(mem, limit=500):
    mem = mem + [0] * (16 - len(mem))
    pc = acc = 0
    out = []
    for _ in range(limit):
        op, a = mem[pc] >> 4, mem[pc] & 15      # fetch and decode
        pc = (pc + 1) % 16
        if op == 0: break                       # execute
        if op == 1: acc = mem[a]
        if op == 2: mem[a] = acc
        if op == 3: acc = (acc + mem[a]) % 256
        if op == 4: acc = (acc - mem[a]) % 256
        if op == 5 or (op == 6 and acc == 0) or (op == 7 and acc > 127):
            pc = a
        if op == 8: out.append(acc)
    return out

source = """
top:    LOAD n       ; ACC = n - d
        SUB d
        JN end       ; negative: d no longer fits
        STORE n      ; n = n - d
        LOAD q       ; q = q + 1
        ADD one
        STORE q
        JMP top
end:    LOAD q
        OUT
        HALT
n:      DAT 23
d:      DAT 5
q:      DAT 0
one:    DAT 1
"""
print(run(assemble(source)))`,
            output: `[4]`
          }
        ]
      }
    ]
  },
  {
    id: 'cs-software',
    title: 'Software: from code to running programs',
    summary: 'Follow a program from source code to running process: tokenise, parse and compile expressions, schedule processes and manage memory and files like an operating system, and build software that is tested, debugged and readable.',
    lessons: [
      {
        id: 'cs-compilers-interpreters',
        title: 'Compilers and interpreters',
        summary: 'Explain why we program in high-level languages, follow source code through tokenising, parsing and code generation, write a tokeniser, a recursive-descent parser, a tree-walking interpreter and a compiler to stack bytecode in Python, and compare compilers, interpreters and bytecode virtual machines.',
        blocks: [
          { t: 'p', text: 'At the end of the hardware unit you wrote programs for the T8 CPU in assembly, one tiny step at a time. Ten lines of assembly to add up four numbers is fine; ten million lines to run a phone is not. Almost all software is written in **high-level languages** such as Python or C, where one line says what you want (`total = total + n`) and a program translates it into the many machine instructions that do it.' },
          { t: 'table', caption: 'One line, three levels', head: ['Level', 'The same idea written down'], rows: [
            ['High-level (Python)', '`total = total + n`'],
            ['Assembly (T8)', '`LOAD total` · `ADD n` · `STORE total`'],
            ['Machine code (T8)', '`0001 1101` · `0011 1100` · `0010 1101`']
          ] },
          { t: 'p', text: 'High-level languages give you named variables instead of addresses, `if`, `while` and functions instead of jumps, numbers far bigger than one byte, text, lists and much more. They are **portable**: the same Python program runs on a laptop and a phone, even though their processors have different instruction sets, because each has its own translator. The catch is that something must do the translating, and there are two main ways to do it.' },
          { t: 'box', kind: 'definition', title: 'Compilers, interpreters and bytecode', text: [
            'A **compiler** translates a whole program, before it runs, into another language, usually machine code. The output (an **executable**) can then be run again and again without the compiler.',
            'An **interpreter** reads a program and carries it out directly, statement by statement, each time it runs. No machine-code file is produced.',
            '**Bytecode** is a middle way: a compiler translates the program into simple instructions for an imaginary CPU, a **virtual machine (VM)**, and a small interpreter runs those instructions. Python works like this.',
            'Every translator starts the same way: it **tokenises** the text into words, then **parses** the words into a tree that shows the program\'s structure.'
          ] },
          { t: 'table', caption: 'The stages of a compiler. An interpreter does stages 1 to 3, then walks the tree instead of generating code.', head: ['Stage', 'Input', 'Output', 'Example'], rows: [
            ['1. Tokenising (lexical analysis)', 'characters', 'tokens', '`area`, `=`, `width`, `*`, `(`, …'],
            ['2. Parsing (syntax analysis)', 'tokens', 'a syntax tree', '= at the root, * below it'],
            ['3. Checking (semantic analysis)', 'tree', 'checked tree', 'is every name defined? do the types fit?'],
            ['4. Optimising', 'tree or code', 'better code', 'replace `2 * 3` by `6`'],
            ['5. Code generation', 'tree', 'machine code or bytecode', '`LOAD width` …']
          ] },
          { t: 'p', text: '**Tokenising.** To you, `area = width * (height + 12)` is obviously made of words and symbols; to the computer it is 28 characters, spaces included. The **tokeniser** (or lexer) groups characters into **tokens**, the smallest units with meaning: names, numbers and symbols. It also throws away spaces and comments. It works like reading: look at the next character, and if it is a digit keep reading digits, if it is a letter keep reading letters and digits.' },
          {
            t: 'code',
            title: 'A tokeniser, character by character',
            code: `def tokenise(text):
    tokens, i = [], 0
    while i < len(text):
        ch = text[i]
        if ch.isspace():                 # skip spaces
            i += 1
        elif ch.isdigit():               # a number: read all its digits
            j = i
            while j < len(text) and text[j].isdigit():
                j += 1
            tokens.append(('NUMBER', text[i:j]))
            i = j
        elif ch.isalpha() or ch == '_':  # a name: letters, digits, _
            j = i
            while j < len(text) and (text[j].isalnum() or text[j] == '_'):
                j += 1
            tokens.append(('NAME', text[i:j]))
            i = j
        elif ch in '+-*/()=':
            tokens.append(('SYMBOL', ch))
            i += 1
        else:
            raise SyntaxError(f'unexpected {ch!r} at position {i}')
    return tokens

for kind, text in tokenise('area = width * (height + 12)'):
    print(f'{kind:7s} {text}')
try:
    tokenise('score = 3 # 4')
except SyntaxError as err:
    print('SyntaxError:', err)`,
            output: `NAME    area
SYMBOL  =
NAME    width
SYMBOL  *
SYMBOL  (
NAME    height
SYMBOL  +
NUMBER  12
SYMBOL  )
SyntaxError: unexpected '#' at position 10`,
            explain: [
              '`i` marks where we are in the text. Each branch looks at one character and decides what kind of token starts there; the inner `while` loops keep reading for as long as the characters still belong to the same number or name.',
              '`12` becomes one NUMBER token, not two digits, and `height` one NAME token. The spaces vanish: after tokenising, `width*(height+12)` and `width * ( height + 12 )` are identical.',
              'A character that cannot start any token, such as `#` here, is reported as an error with its position. This is the first kind of error a translator finds. (In real Python, `#` starts a comment, which the tokeniser would skip.)'
            ]
          },
          { t: 'p', text: '**Parsing.** A list of tokens has no structure yet. In `2 + 3 * (4 − 1)` we know the multiplication must happen before the addition, and the subtraction inside the brackets before both. The parser captures this in a **syntax tree**: each operator is a node whose two children are the things it combines, and numbers and names are the leaves. The rules for building it are written as a **grammar**.' },
          { t: 'box', kind: 'rule', title: 'A grammar for arithmetic', text: [
            '`expr   := term  ( (+ or −) term )*`',
            '`term   := factor ( (* or /) factor )*`',
            '`factor := number | name | ( expr )`',
            'Read `:=` as "is made of" and `( … )*` as "repeated zero or more times". An expression is terms joined by + and −; a term is factors joined by * and /; a factor is a number, a name, or a whole expression in brackets.',
            'Because a term is built **before** the + and − that join terms, * and / bind more tightly: this is how the grammar encodes precedence (BIDMAS).'
          ] },
          { t: 'p', text: 'The grammar turns directly into code. Write one function per rule, and let each function call the functions for the rules it mentions. This is a **recursive-descent parser**: `factor` calls `expr` for a bracket, so the functions call each other recursively, exactly as brackets can nest inside brackets.' },
          { t: 'example', title: 'Parsing 2 + 3 * (4 − 1) by hand', question: 'Use the grammar to build the syntax tree of 2 + 3 * (4 − 1), then evaluate the tree.', steps: [
            '`expr` starts by asking `term` for a term. `term` asks `factor`, which takes the number 2. The next token is +, not * or /, so the term is just 2.',
            'Back in `expr`: the next token is +, so take it and ask for another term. That `term` gets the factor 3, sees *, takes it and asks for another factor.',
            'That `factor` sees ( and calls `expr` for the inside: 4, then −, then 1, giving the node (− 4 1). It then takes the matching ).',
            'The term is now (* 3 (− 4 1)), and the whole expression is (+ 2 (* 3 (− 4 1))): + at the root, with 2 on the left and the multiplication on the right.',
            'Evaluate from the leaves up: 4 − 1 = 3, then 3 × 3 = 9, then 2 + 9 = 11. The tree has done BIDMAS for us; no rule about precedence is needed when evaluating.'
          ], answer: 'The tree is (+ 2 (* 3 (− 4 1))), and its value is 11.' },
          {
            t: 'code',
            title: 'A recursive-descent parser that builds the tree',
            code: `import re

def tokenise(text):                  # the same job, done by a pattern
    return re.findall(r'\\d+|\\w+|[-+*/()]', text)

def parse(tokens):
    def expr():                  # expr   := term (('+' | '-') term)*
        node = term()
        while tokens and tokens[0] in ('+', '-'):
            node = (tokens.pop(0), node, term())
        return node
    def term():                  # term   := factor (('*' | '/') factor)*
        node = factor()
        while tokens and tokens[0] in ('*', '/'):
            node = (tokens.pop(0), node, factor())
        return node
    def factor():                # factor := number | name | ( expr )
        if not tokens:
            raise SyntaxError('the expression ended too soon')
        tok = tokens.pop(0)
        if tok == '(':
            node = expr()
            if not tokens or tokens.pop(0) != ')':
                raise SyntaxError("missing ')'")
            return node
        if tok.isdigit():
            return int(tok)
        if tok[0].isalpha():
            return tok
        raise SyntaxError(f'unexpected {tok!r}')
    tree = expr()
    if tokens:
        raise SyntaxError(f'unexpected {tokens[0]!r}')
    return tree

def draw(node, depth=0):             # print the tree sideways
    label = node[0] if isinstance(node, tuple) else node
    print('    ' * depth + str(label))
    if isinstance(node, tuple):
        draw(node[1], depth + 1)
        draw(node[2], depth + 1)

tree = parse(tokenise('2 + 3 * (4 - 1)'))
print(tree)
draw(tree)
for bad in ['2 + * 3', '(1 + 2', '4 5']:
    try:
        parse(tokenise(bad))
    except SyntaxError as err:
        print(f'{bad!r}: SyntaxError: {err}')`,
            output: `('+', 2, ('*', 3, ('-', 4, 1)))
+
    2
    *
        3
        -
            4
            1
'2 + * 3': SyntaxError: unexpected '*'
'(1 + 2': SyntaxError: missing ')'
'4 5': SyntaxError: unexpected '5'`,
            explain: [
              'Each node is a tuple `(operator, left, right)`, and a leaf is a plain number or name. The three inner functions are the three grammar rules, line for line.',
              'The `while` loops in `expr` and `term` make operators **left-associative**: in 8 − 3 − 2 the first subtraction becomes the left child of the second, giving (8 − 3) − 2 = 3, as in maths.',
              'The tree, drawn sideways, has + at the root, as in the worked example. Badly formed input is caught here as a **syntax error**: an operator with nothing to work on, a missing bracket, or two numbers in a row.'
            ]
          },
          { t: 'check', q: 'Using the grammar, what tree does 8 / 4 / 2 give, and what is its value? What would go wrong if division were right-associative?', a: 'The `while` loop in `term` builds (/ (/ 8 4) 2): first 8 / 4 = 2, then 2 / 2 = 1. If it were right-associative it would build (/ 8 (/ 4 2)) = 8 / 2 = 4, which is not what 8 / 4 / 2 means in maths. Associativity matters for − and / because they are not associative operations.' },
          { t: 'p', text: '**Interpreting the tree.** Once we have the tree, running it is a short recursive function: the value of a number is itself, the value of a name is looked up in a table of variables (the **environment**), and the value of an operator node is the operator applied to the values of its two children. This is a **tree-walking interpreter**, the simplest kind there is.' },
          {
            t: 'code',
            title: 'A tree-walking interpreter',
            code: `def evaluate(node, env):
    """The value of a node is computed from its children's values."""
    if isinstance(node, int):
        return node
    if isinstance(node, str):
        return env[node]                  # look the variable up
    op, left, right = node
    a = evaluate(left, env)
    b = evaluate(right, env)
    if op == '+':
        return a + b
    if op == '-':
        return a - b
    if op == '*':
        return a * b
    if op == '/':
        return a / b

tree = ('+', 2, ('*', 3, ('-', 4, 1)))   # 2 + 3 * (4 - 1)
print('2 + 3 * (4 - 1) =', evaluate(tree, {}))

area = ('*', 'width', ('+', 'height', 12))  # width * (height + 12)
for w, h in [(3, 4), (10, 0)]:
    env = {'width': w, 'height': h}
    print(f'width = {w}, height = {h}: area =', evaluate(area, env))
try:
    evaluate(('/', 1, ('-', 'x', 'x')), {'x': 5})
except ZeroDivisionError as err:
    print('runtime error:', err)`,
            output: `2 + 3 * (4 - 1) = 11
width = 3, height = 4: area = 48
width = 10, height = 0: area = 120
runtime error: division by zero`,
            explain: [
              'The interpreter has one case per kind of node, and calls itself on the children: the shape of the code follows the shape of the tree.',
              'The same tree runs with different values of `width` and `height`. An interpreter walks the tree afresh every time, which is simple but slow, since the same decisions are made over and over.',
              'Dividing by x − x is a **runtime error**: the expression is perfectly well formed, so no parser can object, and the problem only appears when the values are known.'
            ]
          },
          { t: 'p', text: '**Compiling to bytecode.** Instead of walking the tree every time, we can walk it once and write out simple instructions for a **stack machine**. A stack is a pile: PUSH puts a value on top, and an operator such as ADD takes the top two values off, combines them and pushes the result. The rule for generating code is: code for the left child, code for the right child, then the operator. The result is the expression in **postfix** (reverse Polish) order, 2 3 4 x − * +, which needs no brackets at all.' },
          { t: 'example', title: 'Running stack bytecode by hand', question: 'The bytecode for 2 + 3 * (4 − x) is PUSH 2, PUSH 3, PUSH 4, LOAD x, SUB, MUL, ADD. Run it with x = 1, showing the stack after each instruction.', steps: [
            'PUSH 2: [2]. PUSH 3: [2, 3]. PUSH 4: [2, 3, 4]. LOAD x pushes the value of x: [2, 3, 4, 1].',
            'SUB pops 1 and then 4 and pushes 4 − 1 = 3: [2, 3, 3]. Order matters: the value popped first is the **right** operand.',
            'MUL pops 3 and 3 and pushes 9: [2, 9].',
            'ADD pops 9 and 2 and pushes 11: [11]. The single value left on the stack is the answer.'
          ], answer: 'The stack ends as [11], matching the tree-walking interpreter.' },
          {
            t: 'code',
            title: 'A compiler to stack bytecode, and the virtual machine that runs it',
            code: `OPNAME = {'+': 'ADD', '-': 'SUB', '*': 'MUL', '/': 'DIV'}

def compile_tree(node, code):
    """Emit stack code: the children first, then the operator."""
    if isinstance(node, int):
        code.append(('PUSH', node))
    elif isinstance(node, str):
        code.append(('LOAD', node))
    else:
        op, left, right = node
        compile_tree(left, code)
        compile_tree(right, code)
        code.append((OPNAME[op], None))
    return code

def run_vm(code, env):
    stack = []
    for instr, arg in code:
        if instr == 'PUSH':
            stack.append(arg)
        elif instr == 'LOAD':
            stack.append(env[arg])
        else:
            b = stack.pop()              # the right operand is on top
            a = stack.pop()
            stack.append({'ADD': a + b, 'SUB': a - b,
                          'MUL': a * b, 'DIV': a / b}[instr])
        shown = instr if arg is None else f'{instr} {arg}'
        print(f'{shown:8s} stack: {stack}')
    return stack.pop()

tree = ('+', 2, ('*', 3, ('-', 4, 'x')))     # 2 + 3 * (4 - x)
code = compile_tree(tree, [])
print('bytecode:', len(code), 'instructions')
print('result:', run_vm(code, {'x': 1}))`,
            output: `bytecode: 7 instructions
PUSH 2   stack: [2]
PUSH 3   stack: [2, 3]
PUSH 4   stack: [2, 3, 4]
LOAD x   stack: [2, 3, 4, 1]
SUB      stack: [2, 3, 3]
MUL      stack: [2, 9]
ADD      stack: [11]
result: 11`,
            explain: [
              '`compile_tree` visits the tree once and produces a flat list of instructions: this is the code generation stage. After that the tree is no longer needed.',
              '`run_vm` is a virtual machine: a fetch–execute loop just like the T8 CPU, except that its instructions work on a stack instead of an accumulator, and it is written in software.',
              'The trace matches the hand-worked example. A stack machine never needs to name a place to keep a temporary result such as 4 − x: it just sits on the stack until it is needed.'
            ]
          },
          { t: 'table', caption: 'Three ways to run a high-level program', head: ['', 'Compiler (to machine code)', 'Interpreter', 'Bytecode + VM'], rows: [
            ['When is it translated?', 'once, before running', 'every time, while running', 'once to bytecode, then interpreted'],
            ['Speed when running', 'fastest', 'slowest', 'in between'],
            ['What you share', 'an executable for one instruction set', 'the source code', 'bytecode, which runs anywhere with the VM'],
            ['Errors found', 'syntax and type errors before running', 'only when that line runs', 'syntax errors before running'],
            ['Good for', 'operating systems, games, apps', 'quick experiments, scripting', 'portable programs']
          ] },
          { t: 'p', text: 'Real systems mix these ideas. C is usually compiled straight to machine code. Python\'s standard implementation compiles your file to bytecode for a stack machine much like ours, with instructions such as LOAD_NAME and BINARY_OP, keeps it in `.pyc` files in a `__pycache__` folder, and runs it in a virtual machine loop. (Python\'s `dis` module will show you the bytecode for any function.) That is why a syntax error anywhere in a Python file stops it before even the first line runs: the whole file is compiled first. The engines that run the scripts in web pages go one step further with **just-in-time (JIT) compilation**: they interpret at first, notice which parts run most often, and compile just those parts to machine code while the program is running.' },
          { t: 'p', text: '**Generating machine code.** To finish the journey we can compile expressions for T8 itself. T8 has an accumulator and no stack, so a compiler must invent temporary memory cells to hold partial results. The rule: if the right child is a plain variable, compute the left side and ADD or SUB the variable directly; otherwise compute the right side first, STORE it in a new temporary cell, compute the left side and combine.' },
          {
            t: 'code',
            title: 'A compiler from expressions to T8 assembly',
            code: `INSTR = {'+': 'ADD', '-': 'SUB'}

def gen(node, out, temps):
    """Emit T8 assembly that leaves the value of node in ACC."""
    if isinstance(node, str):
        out.append(f'        LOAD {node}')
        return
    op, left, right = node
    if isinstance(right, str):             # right is a plain variable
        gen(left, out, temps)
        out.append(f'        {INSTR[op]} {right}')
    else:                                  # do the right side first
        gen(right, out, temps)
        t = f't{len(temps)}'               # a new temporary cell
        temps.append(t)
        out.append(f'        STORE {t}')
        gen(left, out, temps)
        out.append(f'        {INSTR[op]} {t}')

def compile_to_t8(tree, values):
    out, temps = [], []
    gen(tree, out, temps)
    out += ['        OUT', '        HALT']
    for name, v in values.items():
        out.append(f'{name + ":":8s}DAT {v}')
    for t in temps:
        out.append(f'{t + ":":8s}DAT 0')
    return out

tree = ('-', ('-', 'a', ('+', 'b', 'c')), 'd')   # a - (b + c) - d
program = compile_to_t8(tree, {'a': 50, 'b': 12, 'c': 9, 'd': 4})
print('\\n'.join(program))
print(len(program), 'cells')`,
            output: `        LOAD b
        ADD c
        STORE t0
        LOAD a
        SUB t0
        SUB d
        OUT
        HALT
a:      DAT 50
b:      DAT 12
c:      DAT 9
d:      DAT 4
t0:     DAT 0
13 cells`,
            explain: [
              '`gen` is a code generator for an accumulator machine: its promise is "after my code runs, the value of this node is in ACC".',
              'For b + c inside a − (b + c), the right child is not a plain variable, so the compiler computes b + c first and parks it in the temporary cell t0 before loading a. That is exactly what you would write by hand.',
              'The output is valid T8 assembly. Paste it into the assembler from the lesson on machine code and run it, and it outputs 50 − 21 − 4 = 25. A real compiler works the same way for a real CPU, with many more registers to keep temporaries in.'
            ]
          },
          { t: 'note', text: 'Common slips: thinking an interpreter produces a machine-code file (it does not; it carries the program out directly); mixing up syntax errors (the text breaks the grammar, found when parsing) with runtime errors (the program is well formed but does something impossible, such as dividing by zero); forgetting that a stack machine pops the right operand first, so SUB computes second-from-top minus top; and expecting a parser that ignores precedence to get 2 + 3 × 4 right.' }
        ],
        practice: [
          {
            q: 'Tokenise `speed=distance/(time+2)` by hand, giving the kind of each token. How many tokens are there?',
            a: 'NAME speed, SYMBOL =, NAME distance, SYMBOL /, SYMBOL (, NAME time, SYMBOL +, NUMBER 2, SYMBOL ). That is 9 tokens. The missing spaces make no difference: the tokeniser decides where a token ends by the kind of character that follows.'
          },
          {
            q: 'Draw the syntax tree for `a * b + c * (d - e)` and write the expression in postfix order.',
            a: 'The + is evaluated last, so it is the root. Its left child is (* a b) and its right child is (* c (− d e)). As nested tuples: (+, (*, a, b), (*, c, (−, d, e))). Postfix (left child, right child, operator, all the way down): a b * c d e − * +.'
          },
          {
            q: 'Run this stack bytecode by hand with x = 6 and y = 2, showing the stack after each step: LOAD x, LOAD y, SUB, PUSH 5, MUL, LOAD y, DIV. What expression was it compiled from?',
            a: 'LOAD x: [6]. LOAD y: [6, 2]. SUB: [4]. PUSH 5: [4, 5]. MUL: [20]. LOAD y: [20, 2]. DIV: [10.0] (true division). The result is 10. Reading the postfix x y − 5 * y / back into a tree gives ((x − y) × 5) ÷ y.'
          },
          {
            q: 'For each situation, would you choose a compiler to machine code, an interpreter, or bytecode with a virtual machine? (a) The software inside a heart-rate monitor with a tiny processor. (b) Trying out short pieces of code to explore data. (c) An app that must run unchanged on many different kinds of device.',
            a: '(a) A compiler: the program must be fast and small, runs on one known processor, and there is no room for an interpreter. (b) An interpreter: you see results immediately after each line and do not need a separate build step. (c) Bytecode with a virtual machine: compile once to bytecode, and every device that has the VM can run it.'
          }
        ],
        exercises: [
          {
            task: 'Write `postfix(node)` that returns the postfix (reverse Polish) form of a syntax tree as a string with single spaces: the left child, then the right child, then the operator. Leaves are numbers or names. For the tree in the starter, print exactly `2 3 4 x - * +`.',
            starter: `def postfix(node):
    if isinstance(node, tuple):
        op, left, right = node
        return op          # put the children first
    return str(node)

tree = ('+', 2, ('*', 3, ('-', 4, 'x')))
print(postfix(tree))`,
            hint: 'For an operator node return `postfix(left) + " " + postfix(right) + " " + op`. The recursion does the rest.',
            solution: `def postfix(node):
    if isinstance(node, tuple):
        op, left, right = node
        return f'{postfix(left)} {postfix(right)} {op}'
    return str(node)

tree = ('+', 2, ('*', 3, ('-', 4, 'x')))
print(postfix(tree))`,
            output: `2 3 4 x - * +`
          },
          {
            task: 'Write `run_postfix(text)` that evaluates a postfix expression of whole numbers and the operators + − * with a stack: split the text on spaces; push each number; for an operator pop the right operand, then the left, and push the result. Print `5 1 2 + 4 * + 3 -` and its value in exactly the format `5 1 2 + 4 * + 3 - = 14`.',
            starter: `def run_postfix(text):
    stack = []
    for token in text.split():
        stack.append(token)    # numbers and operators need different jobs
    return stack[-1]

expr = '5 1 2 + 4 * + 3 -'
print(f'{expr} = {run_postfix(expr)}')`,
            hint: 'If `token` is one of `+`, `-`, `*`: `b = stack.pop()`, `a = stack.pop()`, then push `a + b`, `a - b` or `a * b`. Otherwise push `int(token)`.',
            solution: `def run_postfix(text):
    stack = []
    for token in text.split():
        if token in ('+', '-', '*'):
            b = stack.pop()
            a = stack.pop()
            if token == '+':
                stack.append(a + b)
            elif token == '-':
                stack.append(a - b)
            else:
                stack.append(a * b)
        else:
            stack.append(int(token))
    return stack.pop()

expr = '5 1 2 + 4 * + 3 -'
print(f'{expr} = {run_postfix(expr)}')`,
            output: `5 1 2 + 4 * + 3 - = 14`
          },
          {
            task: '**Constant folding** is an optimisation every compiler does: any operator node whose two children are both numbers is replaced by its value, working from the leaves up. Write `fold(node)` for trees with + − * and print the folded trees of the two expressions in the starter, one per line, exactly as Python prints the tuples: `(\'+\', \'x\', 21)` and then `(\'*\', \'y\', (\'+\', \'x\', 2))`.',
            starter: `def fold(node):
    if not isinstance(node, tuple):
        return node
    op, left, right = node
    # fold both children first, then see if both are numbers
    return node

e1 = ('+', 'x', ('*', 3, ('+', 4, 3)))      # x + 3 * (4 + 3)
e2 = ('*', 'y', ('+', 'x', ('-', 5, 3)))    # y * (x + (5 - 3))
print(fold(e1))
print(fold(e2))`,
            hint: 'Set `left, right = fold(left), fold(right)`. If both are `int`, return `left + right`, `left - right` or `left * right`; otherwise return the new tuple `(op, left, right)`.',
            solution: `def fold(node):
    if not isinstance(node, tuple):
        return node
    op, left, right = node
    left, right = fold(left), fold(right)
    if isinstance(left, int) and isinstance(right, int):
        if op == '+':
            return left + right
        if op == '-':
            return left - right
        return left * right
    return (op, left, right)

e1 = ('+', 'x', ('*', 3, ('+', 4, 3)))      # x + 3 * (4 + 3)
e2 = ('*', 'y', ('+', 'x', ('-', 5, 3)))    # y * (x + (5 - 3))
print(fold(e1))
print(fold(e2))`,
            output: `('+', 'x', 21)
('*', 'y', ('+', 'x', 2))`
          }
        ]
      },
      {
        id: 'cs-operating-systems',
        title: 'Operating systems',
        summary: 'Explain what an operating system does, follow a process through its states and context switches, simulate first-come-first-served, shortest-job-first and round-robin scheduling and compare them, translate virtual addresses through a page table, and read and set file permissions.',
        blocks: [
          { t: 'p', text: 'Switch on a laptop and, before you touch anything, dozens of programs are already running: the clock, the network, the sound, the program that draws the windows. Each of them believes it has the processor and the memory to itself. The T8 CPU from the hardware unit could run only one program, from cell 0 until HALT. Something must share one set of hardware between many programs, safely and fairly. That something is the **operating system (OS)**.' },
          { t: 'table', caption: 'What an operating system does', head: ['Job', 'What the OS does', 'You notice it when…'], rows: [
            ['**Processes**', 'starts, schedules and stops running programs', 'music keeps playing while you type'],
            ['**Memory**', 'gives each program its own memory and keeps them apart', 'a crashing game cannot damage your unsaved essay'],
            ['**Files**', 'organises storage into named files and folders', 'you open `school/science/notes.txt`'],
            ['**Devices**', 'talks to hardware through small programs called **drivers**', 'the same "print" works with any printer'],
            ['**Security**', 'user accounts, sign-in and permissions', 'your brother cannot read your diary file'],
            ['**Interface**', 'a desktop, a home screen or a command line', 'tapping an icon starts an app']
          ] },
          { t: 'p', text: 'The core of the OS is the **kernel**, the part that stays in memory the whole time and controls the hardware. Processors have at least two modes. In **kernel mode** every instruction is allowed. In **user mode**, where ordinary programs run, the dangerous instructions (talking to devices, changing the memory map, switching off the timer) are blocked by the hardware itself. A user program that needs one of these jobs done asks the kernel through a **system call**: "open this file", "read 100 bytes from it", "draw this on the screen". The kernel checks the request is allowed, does it, and returns to the program.' },
          { t: 'p', text: 'Getting the kernel running is called **booting**. When the power comes on the CPU starts fetching from a fixed address where a small non-volatile chip holds the **firmware**. The firmware checks the hardware, finds the storage drive and loads a **bootloader**, which loads the kernel into RAM and jumps to it. The kernel sets up memory, starts the drivers and launches the first process, which in turn starts everything else, up to the sign-in screen.' },
          { t: 'box', kind: 'definition', title: 'Processes and context switches', text: [
            'A **program** is a file of instructions on storage. A **process** is a program that is running: its instructions, plus its own memory, plus the state of the CPU registers while it runs. Opening the same app twice gives two processes from one program.',
            'The OS keeps a **process control block (PCB)** for each process: its ID, its state, the saved values of its registers (including the PC), its memory map and its open files.',
            'A **context switch** pauses one process by saving its registers into its PCB, and resumes another by loading the registers saved in that one\'s PCB. The paused process can later carry on exactly where it stopped.'
          ] },
          { t: 'table', caption: 'The life of a process', head: ['State', 'Meaning', 'Moves on when…'], rows: [
            ['**New**', 'being created: memory and PCB set up', 'the OS admits it → ready'],
            ['**Ready**', 'able to run, waiting for its turn on a core', 'the scheduler picks it → running'],
            ['**Running**', 'its instructions are being executed', 'its time slice ends → ready; it asks for input → waiting; it ends → terminated'],
            ['**Waiting** (blocked)', 'waiting for something slow: a key press, a disk read, a message', 'the event happens → ready'],
            ['**Terminated**', 'finished; the OS takes back its memory', '']
          ] },
          { t: 'p', text: 'How does the OS take the CPU back from a program that never stops? A hardware **timer** sends an **interrupt** every few milliseconds. An interrupt makes the CPU save its PC and jump to the kernel, whatever the program was doing. The kernel\'s **scheduler** then decides which ready process runs next. Switching many times a second makes processes look as if they run at the same time even on one core. For T8 a context switch is tiny: the whole state of a running program is its PC, its accumulator and its memory.' },
          {
            t: 'code',
            title: 'Two T8 programs sharing one CPU',
            code: `def step(p):
    """Run one T8 instruction of process p, using its PCB p."""
    mem = p['mem']
    op, a = mem[p['pc']] >> 4, mem[p['pc']] & 15
    p['pc'] = (p['pc'] + 1) % 16
    if op == 0:
        p['done'] = True
    elif op == 1:
        p['acc'] = mem[a]
    elif op == 2:
        mem[a] = p['acc']
    elif op == 3:
        p['acc'] = (p['acc'] + mem[a]) % 256
    elif op == 4:
        p['acc'] = (p['acc'] - mem[a]) % 256
    elif op == 5 or (op == 6 and p['acc'] == 0):
        p['pc'] = a
    elif op == 8:
        print(f"    {p['name']} outputs {p['acc']}")

def new_process(name, program):
    return {'name': name, 'mem': program + [0] * (16 - len(program)),
            'pc': 0, 'acc': 0, 'done': False}

countdown = [0x17, 0x80, 0x48, 0x27, 0x66, 0x50, 0x00, 3, 1]
doubling = [0x17, 0x80, 0x37, 0x27, 0x66, 0x50, 0x00, 4]
ready = [new_process('A', countdown), new_process('B', doubling)]
SLICE = 5                          # instructions per time slice
while ready:
    p = ready.pop(0)               # the scheduler picks the next one
    print(f"run {p['name']} from PC={p['pc']}, ACC={p['acc']}")
    for _ in range(SLICE):
        step(p)
        if p['done']:
            break
    if p['done']:
        print(f"  {p['name']} has finished")
    else:
        ready.append(p)            # back of the queue, PCB saved`,
            output: `run A from PC=0, ACC=0
    A outputs 3
run B from PC=0, ACC=0
    B outputs 4
run A from PC=5, ACC=2
    A outputs 2
run B from PC=5, ACC=8
    B outputs 8
run A from PC=4, ACC=1
    A outputs 1
run B from PC=4, ACC=16
    B outputs 16
run A from PC=3, ACC=0
  A has finished
run B from PC=3, ACC=32
    B outputs 32
run B from PC=2, ACC=32
run B from PC=1, ACC=64
    B outputs 64
run B from PC=0, ACC=128
    B outputs 128
run B from PC=6, ACC=0
  B has finished`,
            explain: [
              'Each process is a dictionary playing the part of a PCB: its own 16 memory cells and its own saved PC and accumulator. `step` is the T8 instruction cycle, working on whichever PCB it is given.',
              'The `while` loop is the scheduler. After 5 instructions (the timer interrupt) the running process goes to the back of the ready queue with its PC and ACC saved, and the next one is resumed. "run A from PC=5, ACC=2" is a resume: A carries on in the middle of its loop as if nothing had happened.',
              'The outputs of A (3, 2, 1) and B (4, 8, …, 128) are interleaved, yet each program gives exactly the result it would give alone. Neither program contains a single line about sharing: that is the OS doing its job.'
            ]
          },
          { t: 'p', text: '**Scheduling.** When several processes are ready, which should run first? It depends on what we want: keep the CPU busy, finish jobs quickly, be fair, and above all respond fast to the person at the keyboard. To compare policies we measure each job, assuming here that all jobs arrive at time 0 and that each needs a known amount of CPU time, its **burst**.' },
          { t: 'box', kind: 'definition', title: 'Measuring a schedule', text: [
            '**Turnaround time** = finish time − arrival time: how long until the job is done.',
            '**Waiting time** = turnaround time − burst: how long the job sat in the ready queue.',
            '**Response time** = time of first run − arrival time: how long until the job first gets the CPU, which is what makes a computer feel quick.'
          ] },
          { t: 'table', caption: 'Three scheduling policies', head: ['Policy', 'Rule', 'Strength', 'Weakness'], rows: [
            ['**FCFS**', 'first come, first served: run each job to the end in arrival order', 'simple and fair in a sense', 'short jobs stuck behind a long one (the **convoy effect**)'],
            ['**SJF**', 'shortest job first: always run the shortest ready job', 'the smallest possible average waiting time', 'needs to know the bursts in advance; long jobs can wait for ever (**starvation**)'],
            ['**Round robin (RR)**', 'take turns: each job runs for one **time slice** (quantum) and then goes to the back of the queue', 'every job gets the CPU quickly', 'many context switches; longer turnaround']
          ] },
          { t: 'example', title: 'FCFS against SJF', question: 'Three jobs arrive together at time 0: A needs 8 time units, B needs 4 and C needs 2. Find each job\'s waiting time and the average under FCFS (order A, B, C) and under SJF.', steps: [
            'FCFS runs A from 0 to 8, B from 8 to 12, C from 12 to 14. Waiting times: A 0, B 8, C 12. Average (0 + 8 + 12) ÷ 3 = 20 ÷ 3 ≈ 6.67.',
            'SJF sorts by burst: C (2), B (4), A (8). C runs 0 to 2, B 2 to 6, A 6 to 14. Waiting times: C 0, B 2, A 6. Average (0 + 2 + 6) ÷ 3 = 8 ÷ 3 ≈ 2.67.',
            'Both finish everything at time 14, since the CPU is never idle, but SJF cuts the average wait by more than half.',
            'Why SJF is best: a job\'s burst is added to the waiting time of every job that runs after it. Putting the short bursts first means the big numbers are added the fewest times. (Swapping any long job in front of a shorter one can only increase the total.)'
          ], answer: 'FCFS averages about 6.67 units of waiting, SJF about 2.67.' },
          {
            t: 'code',
            title: 'First come first served against shortest job first',
            code: `def run_in_order(jobs):
    """Run each job to the end, in the order given."""
    t, chart, waits = 0, '', {}
    for name, burst in jobs:
        waits[name] = t            # it waited from time 0 until now
        chart += name * burst      # one letter per time unit
        t += burst
    return chart, waits

jobs = [('A', 8), ('B', 4), ('C', 2)]          # all arrive at time 0
fcfs = jobs
sjf = sorted(jobs, key=lambda job: job[1])    # shortest burst first
for policy, order in [('FCFS', fcfs), ('SJF', sjf)]:
    chart, waits = run_in_order(order)
    avg = sum(waits.values()) / len(waits)
    print(f'{policy:4s} {chart}  waits {waits}  average {avg:.2f}')`,
            output: `FCFS AAAAAAAABBBBCC  waits {'A': 0, 'B': 8, 'C': 12}  average 6.67
SJF  CCBBBBAAAAAAAA  waits {'C': 0, 'B': 2, 'A': 6}  average 2.67`,
            explain: [
              'The chart string is a text **Gantt chart**: one letter per time unit, showing who had the CPU when.',
              'Each job waits exactly as long as all the jobs that ran before it, which is the current time `t` when it starts.',
              'SJF is the same loop with the jobs sorted by burst. In practice nobody knows a burst in advance, so real schedulers estimate it from how long the process ran last time.'
            ]
          },
          { t: 'example', title: 'Round robin by hand', question: 'Schedule the same jobs (A 8, B 4, C 2, queued in that order) by round robin with a time slice of 2. Find the waiting and response times.', steps: [
            'Each job runs for at most 2 units, then goes to the back of the queue. 0–2 A (6 left), 2–4 B (2 left), 4–6 C (finished at 6).',
            'The queue is now A, B: 6–8 A (4 left), 8–10 B (finished at 10), then only A is left: 10–14 A (finished at 14). Gantt chart: AABBCCAABBAAAA.',
            'Waiting = finish − burst: A 14 − 8 = 6, B 10 − 4 = 6, C 6 − 2 = 4. Average 16 ÷ 3 ≈ 5.33, between FCFS and SJF.',
            'Response = first run: A 0, B 2, C 4, average 2. Under FCFS it was (0 + 8 + 12) ÷ 3 ≈ 6.67. Every job starts quickly, which is why interactive systems use time slices.'
          ], answer: 'Average waiting time about 5.33, average response time 2.' },
          {
            t: 'code',
            title: 'Round robin with a queue',
            code: `from collections import deque

def round_robin(jobs, quantum):
    queue = deque(jobs)                   # (name, time still needed)
    chart = ''
    while queue:
        name, left = queue.popleft()
        run = min(quantum, left)          # one slice, or less
        chart += name * run
        if left > run:
            queue.append((name, left - run))   # to the back
    return chart

def measure(chart, jobs):
    wait = respond = 0
    for name, burst in jobs:
        wait += chart.rindex(name) + 1 - burst   # finish - burst
        respond += chart.index(name)             # first run
    switches = sum(a != b for a, b in zip(chart, chart[1:]))
    return wait / len(jobs), respond / len(jobs), switches

small = [('A', 8), ('B', 4), ('C', 2)]
chart = round_robin(small, 2)
w, r, s = measure(chart, small)
print(f'{chart}: wait {w:.2f}, response {r:.1f}, switches {s}')
jobs = [('A', 9), ('B', 3), ('C', 6), ('D', 1), ('E', 4)]
for q in [1, 2, 3, 5, 9]:
    w, r, s = measure(round_robin(jobs, q), jobs)
    print(f'slice {q}: wait {w:4.1f}, response {r:4.1f}, switches {s:2d}')`,
            output: `AABBCCAABBAAAA: wait 5.33, response 2.0, switches 5
slice 1: wait 10.2, response  2.0, switches 20
slice 2: wait 11.0, response  3.8, switches 11
slice 3: wait 11.0, response  5.6, switches  8
slice 5: wait 12.4, response  8.0, switches  6
slice 9: wait 11.6, response 11.6, switches  4`,
            explain: [
              'A `deque` (double-ended queue) takes jobs from the front and adds them at the back cheaply. A job that still needs time after its slice rejoins at the back, exactly as in the worked example.',
              'In the chart string, a job\'s first letter is its first run and its last letter is its last time unit, so `index` and `rindex` give the response and finish times.',
              'As the slice grows from 1 to 9, the average response time climbs from 2.0 to 11.6 while the number of context switches falls from 20 to 4. With a slice of 9 no job is ever interrupted, so round robin has become FCFS.'
            ]
          },
          { t: 'chart', chart: {
            title: 'Round robin: the time slice trades response against switching',
            xlabel: 'time slice (units)',
            ylabel: 'value',
            series: [
              { kind: 'line', x: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], y: [2, 3.8, 5.6, 6.8, 8, 9.2, 10, 10.8, 11.6, 11.6], label: 'average response time' },
              { kind: 'line', x: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], y: [20, 11, 8, 7, 6, 5, 5, 5, 4, 4], label: 'context switches', dashed: true }
            ],
            marks: [{ x: 1, y: 2, label: 'quick response' }, { x: 9, y: 4, label: 'few switches' }]
          } },
          { t: 'p', text: 'Each context switch takes time in which no useful work is done (saving and loading registers, and refilling the caches with the new process\'s data), so slices that are too short waste the CPU, and slices that are too long make the computer feel sluggish. Real schedulers use slices of a few milliseconds, give higher priority to processes that have just woken up from waiting (often the ones a person is interacting with), and spread processes across all the cores.' },
          { t: 'check', q: 'Why must the instructions that switch off the timer interrupt or change the memory map be allowed only in kernel mode?', a: 'If a user program could switch off the timer, it could keep the CPU for ever and the scheduler would never run again. If it could change its memory map, it could reach into the memory of other processes or of the kernel itself. Making these instructions privileged means the hardware enforces the OS\'s rules, so a buggy or hostile program cannot break them.' },
          { t: 'p', text: '**Memory.** If every program could use any address, two programs would overwrite each other. Instead each process gets its own **virtual address space**: it sees addresses starting from 0, and the hardware translates every address it uses into a real **physical** address in RAM. Memory is split into equal **pages** (4 KiB is common), and the OS keeps a **page table** for each process that says which physical **frame** each page is stored in, and whether it may be read, written or executed.' },
          { t: 'box', kind: 'method', title: 'Translating a virtual address', text: [
            'With pages of 2ᵏ bytes, split the virtual address into a **page number** (all but the last k bits) and an **offset** (the last k bits). With 4 KiB = 2¹² pages, the last 3 hex digits are the offset.',
            'Look the page up in the process\'s page table to find its frame. If it is not there, the hardware raises a **page fault** and the kernel takes over.',
            'Check the permission bits for the kind of access (read, write, execute). A forbidden access is a **protection fault**.',
            'The physical address is `frame × page size + offset`: the frame number followed by the same offset bits.'
          ] },
          {
            t: 'code',
            title: 'Virtual memory: page tables and faults',
            code: `PAGE_BITS = 12                        # 4 KiB pages: 2**12 bytes
tables = {                            # page -> (frame, permissions)
    'game':  {0: (5, 'r-x'), 1: (2, 'rw-'), 2: (7, 'rw-')},
    'notes': {0: (3, 'r-x'), 1: (9, 'rw-')},
}

def translate(process, vaddr, access):
    page = vaddr >> PAGE_BITS                  # the top bits
    offset = vaddr & ((1 << PAGE_BITS) - 1)    # the bottom 12 bits
    table = tables[process]
    if page not in table:
        return f'page fault: page {page} is not mapped'
    frame, perms = table[page]
    if access not in perms:
        return f'protection fault: page {page} is {perms}'
    return f'physical 0x{(frame << PAGE_BITS) | offset:05X}'

tests = [('game', 0x1A2B, 'w'), ('notes', 0x1A2B, 'w'),
         ('game', 0x0123, 'x'), ('game', 0x0040, 'w'),
         ('notes', 0x2345, 'r')]
for process, vaddr, access in tests:
    print(f'{process:5s} {access} 0x{vaddr:04X} -> '
          f'{translate(process, vaddr, access)}')`,
            output: `game  w 0x1A2B -> physical 0x02A2B
notes w 0x1A2B -> physical 0x09A2B
game  x 0x0123 -> physical 0x05123
game  w 0x0040 -> protection fault: page 0 is r-x
notes r 0x2345 -> page fault: page 2 is not mapped`,
            explain: [
              'The page number is `vaddr >> 12` and the offset is `vaddr & 0xFFF`, the same shift-and-mask that T8 used to split an instruction into opcode and address.',
              'Both processes use virtual address 0x1A2B, but it lands in frame 2 for the game and frame 9 for the notes app. Neither can even name the other\'s memory: this is how the OS keeps processes apart.',
              'Page 0 holds the game\'s code and is marked `r-x`: it can be run but not written, so the write to 0x0040 is a protection fault. This is the "writable or executable, not both" defence from the lesson on machine code. An access to an unmapped page faults; the kernel then either loads the page from storage, if it was moved out to make room, or stops the process with an error.'
            ]
          },
          { t: 'p', text: 'Pages also let the OS pretend there is more RAM than there is. Pages that have not been used for a while can be written out to storage (to a **swap** area) and their frames given to someone else; touching such a page causes a page fault, and the kernel quietly reads it back in. This is **virtual memory**. It works because of locality (see the lesson on the parts of a computer), but if the processes together keep touching more pages than fit in RAM, the computer spends its time moving pages back and forth and slows to a crawl, which is called **thrashing**.' },
          { t: 'p', text: '**Files.** Storage hardware only offers numbered blocks of bytes. The OS\'s **file system** builds files and folders on top: a **file** is a named sequence of bytes, and a **directory** (folder) is a table that maps names to files or to further directories, which gives the tree of **paths** such as `school/science/notes.txt`. For each file the file system keeps **metadata**: its size, its owner, its permissions, when it was changed, and a list of the blocks that hold its bytes. Deleting a file usually just removes its name and marks its blocks as free, which is why deleted files can sometimes be recovered and why storage must be wiped properly before a device is given away.' },
          { t: 'p', text: '**Permissions.** Many systems give every file an owner and a group, and nine permission bits: read (r), write (w) and execute (x) for the **owner**, for the **group**, and for **others** (everyone else). Each set of three bits is one octal digit, with r = 4, w = 2 and x = 1. So `rw-r-----` is 110 100 000 in binary, which is 640 in octal: the owner can read and write, the group can only read, and others can do nothing.' },
          { t: 'example', title: 'Reading and choosing permissions', question: '(a) What does mode 754 allow? (b) Which mode should a private diary file have, so that only its owner can read and change it? (c) A club newsletter page should be readable by everyone but changed only by its editor: which mode?', steps: [
            '(a) 7 = 4 + 2 + 1 = rwx for the owner, 5 = 4 + 1 = r-x for the group, 4 = r-- for others: `rwxr-xr--`. The owner can do everything, the group can read and run it, others can only read it.',
            '(b) The owner needs read and write, 4 + 2 = 6; group and others need nothing, 0. Mode 600 = `rw-------`.',
            '(c) Owner (the editor) read and write = 6; group and others read only = 4. Mode 644 = `rw-r--r--`.',
            'Good practice is the **principle of least privilege**: give each user and each program only the permissions it really needs. Then a mistake or a misbehaving program can do as little damage as possible.'
          ], answer: '754 is rwxr-xr--; a private diary is 600; a public newsletter is 644.' },
          {
            t: 'code',
            title: 'Permission bits',
            code: `def rwx(mode):
    """Turn a 9-bit permission number such as 0o754 into rwxr-xr--."""
    text = ''
    for shift in (6, 3, 0):              # owner, group, others
        bits = (mode >> shift) & 0b111
        text += 'r' if bits & 0b100 else '-'
        text += 'w' if bits & 0b010 else '-'
        text += 'x' if bits & 0b001 else '-'
    return text

def allowed(mode, who, action):
    shift = {'owner': 6, 'group': 3, 'others': 0}[who]
    bit = {'r': 0b100, 'w': 0b010, 'x': 0b001}[action]
    return (mode >> shift) & bit != 0

files = {'essay.txt': 0o640, 'diary.txt': 0o600,
         'newsletter.html': 0o644, 'start_game': 0o755}
for name, mode in files.items():
    print(f'{name:16s} {mode:03o} = {mode:09b} = {rwx(mode)}')
print('group may read essay.txt: ', allowed(0o640, 'group', 'r'))
print('group may write essay.txt:', allowed(0o640, 'group', 'w'))
print('others may read diary.txt:', allowed(0o600, 'others', 'r'))`,
            output: `essay.txt        640 = 110100000 = rw-r-----
diary.txt        600 = 110000000 = rw-------
newsletter.html  644 = 110100100 = rw-r--r--
start_game       755 = 111101101 = rwxr-xr-x
group may read essay.txt:  True
group may write essay.txt: False
others may read diary.txt: False`,
            explain: [
              '`0o640` is Python\'s way to write an octal number. Each octal digit is exactly 3 bits, just as each hex digit is 4, so `{mode:09b}` shows the nine permission bits directly.',
              '`(mode >> shift) & 0b111` picks out one group of three bits, and `& 0b100` tests the read bit: the same masks you used to decode T8 instructions.',
              'The kernel makes this check on every attempt to open a file. A program running on your behalf gets exactly your permissions, which is why running unknown programs is risky and why the administrator account should be used only when it is really needed.'
            ]
          },
          { t: 'note', text: 'Common slips: mixing up a program (a file) with a process (a running copy of it); thinking processes truly run at the same time on one core (they take turns very quickly); computing waiting time without subtracting the burst; forgetting that an octal permission digit is r = 4, w = 2, x = 1; and thinking that deleting a file erases its bytes.' }
        ],
        practice: [
          {
            q: 'Four jobs arrive at time 0 in the order P (5 units), Q (3), R (1), S (2). Find the average waiting time under FCFS, under SJF, and under round robin with a time slice of 2.',
            a: 'FCFS: P 0–5, Q 5–8, R 8–9, S 9–11. Waits 0, 5, 8, 9: average 22 ÷ 4 = 5.5. SJF: R 0–1, S 1–3, Q 3–6, P 6–11. Waits R 0, S 1, Q 3, P 6: average 10 ÷ 4 = 2.5. Round robin, slice 2: P 0–2, Q 2–4, R 4–5 (done), S 5–7 (done), P 7–9, Q 9–10 (done), P 10–11 (done). Finish times P 11, Q 10, R 5, S 7, so waits P 11 − 5 = 6, Q 10 − 3 = 7, R 5 − 1 = 4, S 7 − 2 = 5: average 22 ÷ 4 = 5.5.'
          },
          {
            q: 'A process is running when it asks to read a file from the SSD. Describe the states it passes through until it runs again, and what the CPU does meanwhile.',
            a: 'It makes a system call and moves from running to waiting (blocked), because the read takes far longer than a time slice. The scheduler picks another ready process to run on the CPU. When the SSD has delivered the data it raises an interrupt; the kernel copies the data and moves the process from waiting to ready. When the scheduler next picks it, it moves to running and carries on from the instruction after the system call, with its registers restored from its PCB.'
          },
          {
            q: 'Pages are 4 KiB. A process\'s page table maps page 0 → frame 4, page 1 → frame 7, page 3 → frame 1. Translate the virtual addresses 0x1234, 0x0FFF and 0x3010, and say what happens with 0x2000.',
            a: 'The last 3 hex digits are the offset and the rest is the page number. 0x1234: page 1, offset 0x234, frame 7, so 0x7234. 0x0FFF: page 0, offset 0xFFF, frame 4, so 0x4FFF. 0x3010: page 3, offset 0x010, frame 1, so 0x1010. 0x2000 is page 2, which is not in the table, so it causes a page fault and the kernel must decide whether to load the page or stop the process.'
          },
          {
            q: 'Write the octal mode for `rwxr-x---` and for `rw-rw-r--`. A file has mode 711: who can read it?',
            a: '`rwxr-x---` is 111 101 000 = 750. `rw-rw-r--` is 110 110 100 = 664. Mode 711 is `rwx--x--x`: only the owner can read it. The group and others can run it (execute) but not read or change it.'
          }
        ],
        exercises: [
          {
            task: 'Write `average_wait(bursts)` that returns the average waiting time when jobs with these bursts all arrive at time 0 and run to completion in the given order. Use it to print the FCFS and SJF averages for the bursts 6, 8, 7 and 3 in exactly the format `FCFS: 10.25, SJF: 7.00` (two decimal places).',
            starter: `def average_wait(bursts):
    t = 0
    total_wait = 0
    for b in bursts:
        pass        # this job waits until time t, then runs for b
    return total_wait / len(bursts)

bursts = [6, 8, 7, 3]
fcfs = average_wait(bursts)
sjf = average_wait(bursts)      # SJF runs the shortest first
print(f'FCFS: {fcfs:.2f}, SJF: {sjf:.2f}')`,
            hint: 'Inside the loop: `total_wait += t` and then `t += b`. For SJF pass `sorted(bursts)`.',
            solution: `def average_wait(bursts):
    t = 0
    total_wait = 0
    for b in bursts:
        total_wait += t
        t += b
    return total_wait / len(bursts)

bursts = [6, 8, 7, 3]
fcfs = average_wait(bursts)
sjf = average_wait(sorted(bursts))
print(f'FCFS: {fcfs:.2f}, SJF: {sjf:.2f}')`,
            output: `FCFS: 10.25, SJF: 7.00`
          },
          {
            task: 'Write `rwx(mode)` that turns a permission number into its nine-letter form, and `mode_of(text)` that does the reverse. Print `rwx(0o751)` and then the octal form of `mode_of("rw-r-----")`, in exactly the format `751 = rwxr-x--x` and then `rw-r----- = 640`.',
            starter: `def rwx(mode):
    text = ''
    # for owner, group and others take 3 bits and write r, w, x or -
    return text

def mode_of(text):
    mode = 0
    # each letter that is not '-' sets one bit
    return mode

print(f'751 = {rwx(0o751)}')
print(f'rw-r----- = {mode_of("rw-r-----"):o}')`,
            hint: 'For `rwx`, loop over the shifts 6, 3, 0 and test `bits & 4`, `bits & 2`, `bits & 1`. For `mode_of`, go through the 9 letters with their positions i: letter i stands for the bit `1 << (8 - i)`.',
            solution: `def rwx(mode):
    text = ''
    for shift in (6, 3, 0):
        bits = (mode >> shift) & 0b111
        text += 'r' if bits & 4 else '-'
        text += 'w' if bits & 2 else '-'
        text += 'x' if bits & 1 else '-'
    return text

def mode_of(text):
    mode = 0
    for i, letter in enumerate(text):
        if letter != '-':
            mode |= 1 << (8 - i)
    return mode

print(f'751 = {rwx(0o751)}')
print(f'rw-r----- = {mode_of("rw-r-----"):o}')`,
            output: `751 = rwxr-x--x
rw-r----- = 640`
          },
          {
            task: 'Write `translate(vaddr, table)` for 4 KiB pages: split the address into page number and 12-bit offset, look up the frame in the dictionary `table`, and return the physical address, or `None` if the page is not mapped. For the table and addresses in the starter, print one line each in exactly the format `0x1234 -> 0x7234`, or `0x2000 -> page fault`.',
            starter: `def translate(vaddr, table):
    page = 0        # the bits above the bottom 12
    offset = 0      # the bottom 12 bits
    return None

table = {0: 4, 1: 7, 3: 1}           # page -> frame
for vaddr in [0x1234, 0x0FFF, 0x3010, 0x2000]:
    p = translate(vaddr, table)
    if p is None:
        print(f'0x{vaddr:04X} -> page fault')
    else:
        print(f'0x{vaddr:04X} -> 0x{p:04X}')`,
            hint: '`page = vaddr >> 12` and `offset = vaddr & 0xFFF`. If the page is in the table, return `(table[page] << 12) | offset`.',
            solution: `def translate(vaddr, table):
    page = vaddr >> 12
    offset = vaddr & 0xFFF
    if page not in table:
        return None
    return (table[page] << 12) | offset

table = {0: 4, 1: 7, 3: 1}           # page -> frame
for vaddr in [0x1234, 0x0FFF, 0x3010, 0x2000]:
    p = translate(vaddr, table)
    if p is None:
        print(f'0x{vaddr:04X} -> page fault')
    else:
        print(f'0x{vaddr:04X} -> 0x{p:04X}')`,
            output: `0x1234 -> 0x7234
0x0FFF -> 0x4FFF
0x3010 -> 0x1010
0x2000 -> page fault`
          }
        ]
      },
      {
        id: 'cs-software-engineering',
        title: 'Software engineering: building programs that work',
        summary: 'Break a problem into small functions behind clear abstractions, test them with asserts and well-chosen test data, debug methodically (including by binary search), keep a history of snapshots and diffs as version control does, and write code that other people can read.',
        blocks: [
          { t: 'p', text: 'The T8 programs in the hardware unit were 15 lines long, and you could hold all of them in your head. The software in a phone is tens of millions of lines, written by thousands of people over many years, and it must keep working while it is changed every day. **Software engineering** is the set of habits and tools for building programs like that: programs that work, that keep working, and that people can understand and change safely.' },
          { t: 'p', text: 'Small mistakes in big systems can have huge consequences. In 1996 the first flight of the Ariane 5 rocket failed about 40 seconds after launch: code reused from the smaller Ariane 4 converted a 64-bit floating-point value into a 16-bit signed integer, the value was too big to fit (overflow, as in the lesson on binary arithmetic), the system that measured the rocket\'s motion shut down, and the rocket veered off course and broke up. In 1999 the Mars Climate Orbiter was lost because one team\'s software gave its results in imperial units while the navigation software expected metric ones. Neither was a hard problem. Both were ordinary bugs that testing and clear interfaces between parts of a program are designed to catch.' },
          { t: 'box', kind: 'definition', title: 'Abstraction and decomposition', text: [
            '**Abstraction** means hiding detail behind a simple interface, so that you can use something by knowing **what** it does without knowing **how**.',
            '**Decomposition** means breaking a big problem into smaller sub-problems, each small enough to solve, test and understand on its own, and then combining the solutions.',
            'In code both meet in the **function**: a name, the inputs it takes, the output it gives back, and a promise about how they are related. Its body is hidden detail.'
          ] },
          { t: 'p', text: 'This whole course is a tower of abstractions. Transistors are hidden inside gates, gates inside adders, adders inside the ALU, the ALU inside the CPU. Machine code hides the circuits, assembly hides the numbers, a compiler hides the assembly, and the operating system hides the hardware behind processes and files. When you write `print(total)` in Python you rely on every layer at once and think about none of them. Each layer can be improved, or swapped for a different one, without changing the layers above, as long as it keeps its promises.' },
          { t: 'example', title: 'Decomposing a task', question: 'A club wants a program that reads its newsletter and reports how many words it has, how many different words, and the most common ones. Break the task into functions, giving each one\'s input and output.', steps: [
            'Ask what has to happen, in order: tidy the text, split it into words, count each word, pick the most common, and print a report.',
            '`clean(text) → text`: make everything lower case and turn punctuation into spaces, so that "Club", "club" and "club!" count as the same word.',
            '`count_words(words) → dictionary`: from a list of words to a table of word → number of times seen.',
            '`top(counts, n) → list`: the n most common words with their counts, ties broken alphabetically so the output is always the same.',
            '`report(text)` calls the others in turn and prints. Each function is a few lines, can be tested on its own, and could be reused: `count_words` would work just as well for counting photos by date.'
          ], answer: 'Four small functions, clean, count_words, top and report, each with one job and a clear input and output.' },
          {
            t: 'code',
            title: 'Decomposition: a newsletter word counter',
            code: `import string

def clean(text):
    """Lower-case the text and turn punctuation into spaces."""
    spaces = ' ' * len(string.punctuation)
    return text.lower().translate(str.maketrans(string.punctuation, spaces))

def count_words(words):
    """Return a dictionary: word -> how many times it appears."""
    counts = {}
    for word in words:
        counts[word] = counts.get(word, 0) + 1
    return counts

def top(counts, n):
    """The n most common words, ties in alphabetical order."""
    return sorted(counts.items(), key=lambda item: (-item[1], item[0]))[:n]

def report(text, n=3):
    words = clean(text).split()
    counts = count_words(words)
    print(f'{len(words)} words, {len(counts)} different')
    for word, k in top(counts, n):
        print(f'  {word:8s} {k}')

newsletter = """The chess club meets on Monday. The club welcomes new
players: bring a friend! The first meeting is a club quiz."""
report(newsletter)`,
            output: `21 words, 16 different
  club     3
  the      3
  a        2`,
            explain: [
              'Each function has a **docstring** saying what it promises. `report` reads almost like the plan in the worked example, because the details are hidden one level down.',
              '`str.maketrans` builds a table that swaps every punctuation character for a space, so "Monday." and "players:" become plain words.',
              'The sort key `(-count, word)` puts the biggest counts first and breaks ties alphabetically. Without it, words with equal counts could come out in any order, and the output would not be **repeatable**, which makes testing much harder.'
            ]
          },
          { t: 'p', text: '**Testing.** A test runs a piece of code on an input whose correct answer you already know, and checks that it gives that answer. The simplest tool in Python is `assert condition, message`: if the condition is true nothing happens; if it is false, the program stops with an `AssertionError` and your message. A **unit test** checks one small unit, usually one function, on its own. Good tests are quick, so you can run all of them after every change.' },
          { t: 'box', kind: 'rule', title: 'Choosing test data', text: [
            '**Normal** data: typical values that should work (a mark of 57).',
            '**Boundary** data: values at the edges, and just either side of them (marks 0, 1, 99, 100, and the edges of each grade). Bugs love boundaries: `<` written instead of `<=` is wrong only at the boundary.',
            '**Erroneous** (invalid) data: values that should be rejected (a mark of −5 or 101, or the text "fifty").',
            'Write down the expected answer **before** running the code, from the specification, never by copying what the code prints.'
          ] },
          {
            t: 'code',
            title: 'Unit tests catch a bug at a boundary',
            code: `def is_leap_v1(year):
    return year % 4 == 0                 # the rule everyone remembers

def is_leap(year):
    """Leap years: divisible by 4, except centuries not divisible by 400."""
    if year % 400 == 0:
        return True
    if year % 100 == 0:
        return False
    return year % 4 == 0

tests = [(2024, True), (2023, False), (2000, True), (1900, False),
         (2100, False)]

def run_tests(fn):
    passed = 0
    for year, expected in tests:
        try:
            assert fn(year) == expected, f'{year} should give {expected}'
            passed += 1
        except AssertionError as err:
            print(f'  FAIL {fn.__name__}: {err}')
    print(f'{fn.__name__}: {passed} of {len(tests)} tests passed')

run_tests(is_leap_v1)
run_tests(is_leap)`,
            output: `  FAIL is_leap_v1: 1900 should give False
  FAIL is_leap_v1: 2100 should give False
is_leap_v1: 3 of 5 tests passed
is_leap: 5 of 5 tests passed`,
            explain: [
              'The first version passes the "normal" tests 2024 and 2023 and also 2000, so a quick try would suggest it works. Only the century years 1900 and 2100, the boundary cases of the rule, reveal the bug.',
              'Each `assert` states one fact about the function. Catching the `AssertionError` lets the little test runner report every failure instead of stopping at the first, which is what real test tools do.',
              'Once the tests exist, they protect the function for ever: anyone who later "simplifies" `is_leap` back to the one-line version will see two failing tests at once.'
            ]
          },
          { t: 'example', title: 'Test data for an age check', question: 'A youth club accepts members aged 11 to 18 inclusive. Choose test data for `can_join(age)`, with the expected result for each.', steps: [
            'Normal: 14 → True, 16 → True.',
            'Boundary: 10 → False and 11 → True at the lower edge; 18 → True and 19 → False at the upper edge. These four tests catch every mix-up between < and ≤.',
            'Erroneous: −3 and 150 should be rejected as impossible ages; the text "twelve" should be rejected or raise a clear error, not crash somewhere deep inside the program.',
            'Notice that nine well-chosen tests say more than a thousand random ages between 12 and 17 would, because every one of those random tests checks the same thing.'
          ], answer: 'Normal 14 and 16; boundary 10, 11, 18, 19; erroneous −3, 150 and "twelve".' },
          { t: 'check', q: 'All of your tests pass. Does that prove the program is correct?', a: 'No. Tests check only the inputs you thought of, so passing tests shows that those cases work, not that every case does. As the computer scientist Edsger Dijkstra put it, testing can show the presence of bugs, but never their absence. Good test data (especially boundaries) makes it much more likely that a bug will be caught, and for small critical pieces of code people also write mathematical proofs of correctness.' },
          { t: 'p', text: '**Debugging.** When a test fails, or a program crashes, the job is to find the cause, not just to make the symptom go away. Python helps by printing a **traceback** when a program crashes: the last line says **what** went wrong (for example `ZeroDivisionError: division by zero`) and the lines above say **where**, as a chain of function calls from the start of the program down to the failing line.' },
          { t: 'box', kind: 'method', title: 'Debugging, step by step', text: [
            '**Reproduce** the bug: find an input that makes it happen every time, and make it as small as you can.',
            '**Read** the error message and traceback carefully: which line, which values?',
            '**Locate** the bug by narrowing down: print or assert the values in the middle of the calculation, and check which half of the code is already wrong. Explaining the code line by line to someone (even a rubber duck) often reveals it.',
            '**Fix** the cause, then **add a test** for that input so the bug can never come back unnoticed, and run all the other tests too.'
          ] },
          { t: 'p', text: 'Narrowing down is a search, and the fastest search is **binary search** (see the lesson on searching and sorting). Suppose the club\'s program worked a hundred versions ago and fails today. Test the version halfway between: if it works, the bug arrived in the later half; if not, in the earlier half. Each test halves the range, so 100 versions need only about log₂ 100 ≈ 7 tests, not up to 99 (logarithms undo powers: see Exponentials and logarithms in the Learn tab). Version control tools have this built in.' },
          {
            t: 'code',
            title: 'Finding the version that broke the program, by bisection',
            code: `import math

def first_bad(n_versions, works):
    """Version 0 works and the last one does not: find the first bad one."""
    good, bad = 0, n_versions - 1
    tests = 0
    while bad - good > 1:
        middle = (good + bad) // 2
        tests += 1
        ok = works(middle)
        print(f'  test {tests}: version {middle:3d}',
              'works' if ok else 'fails')
        if ok:
            good = middle              # the bug came later
        else:
            bad = middle               # the bug is here or earlier
    return bad, tests

def works(version):                    # pretend the bug arrived in 73
    return version < 73

found, tests = first_bad(100, works)
print(f'first bad version: {found}, found with {tests} tests')
print(f'log2(99) = {math.log2(99):.2f}')`,
            output: `  test 1: version  49 works
  test 2: version  74 fails
  test 3: version  61 works
  test 4: version  67 works
  test 5: version  70 works
  test 6: version  72 works
  test 7: version  73 fails
first bad version: 73, found with 7 tests
log2(99) = 6.63`,
            explain: [
              'The loop keeps one version known to work (`good`) and one known to fail (`bad`) and always tests halfway between them. The bug must have arrived somewhere after `good` and at or before `bad`.',
              'In real life `works` would mean "check out that version and run the tests". Here it is a stand-in so that we can count the tests: 7 instead of the 73 a version-by-version search would need.',
              'Each test halves the gap, so the number of tests is about log₂ of the number of versions: 10 tests for 1000 versions, 20 for a million. The same halving trick finds the smallest input that breaks a program, or the line where a value first goes wrong.'
            ]
          },
          { t: 'p', text: '**Version control.** Every serious project keeps a full history of its files. A version control system records **commits**: each commit is a **snapshot** of all the files at one moment, with a message saying what changed and why, the author, and a link to the commit before it (its **parent**). You can go back to any snapshot, see exactly what changed between any two, and find out when and why a line was written. Teams work on separate **branches** and **merge** their changes, and the system points out **conflicts** where two people changed the same lines.' },
          { t: 'p', text: 'Storing what changed between two versions is called a **diff**: lines starting with − were removed and lines starting with + were added. A good diff keeps as many lines unchanged as possible, which means finding the **longest common subsequence (LCS)** of the two versions: the longest list of lines that appear in both, in the same order (not necessarily next to each other). Everything not in the LCS was removed (if it is in the old version) or added (if it is in the new one).' },
          { t: 'example', title: 'A diff by hand', question: 'Old version: "Club news", "Meeting on Monday", "Bring a pen", "See you there". New version: "Club news", "Meeting on Tuesday", "Bring a pen", "Bring a snack", "See you there". Find the LCS and write the diff.', steps: [
            'Lines in both versions, in the same order: "Club news", "Bring a pen", "See you there". No longer list works, because the Monday and Tuesday lines differ. So the LCS has length 3.',
            'Old lines not in the LCS were removed: − Meeting on Monday.',
            'New lines not in the LCS were added: + Meeting on Tuesday and + Bring a snack.',
            'Written in order, keeping the common lines as context: "Club news", − Meeting on Monday, + Meeting on Tuesday, "Bring a pen", + Bring a snack, "See you there". Three changed lines out of nine, instead of storing both versions in full.'
          ], answer: 'The LCS is Club news, Bring a pen, See you there; the diff removes one line and adds two.' },
          {
            t: 'code',
            title: 'A line diff from the longest common subsequence',
            code: `def diff(old, new):
    n, m = len(old), len(new)
    # L[i][j] = length of the LCS of old[i:] and new[j:]
    L = [[0] * (m + 1) for _ in range(n + 1)]
    for i in range(n - 1, -1, -1):
        for j in range(m - 1, -1, -1):
            if old[i] == new[j]:
                L[i][j] = L[i + 1][j + 1] + 1
            else:
                L[i][j] = max(L[i + 1][j], L[i][j + 1])
    out, i, j = [], 0, 0
    while i < n and j < m:             # walk through, using the table
        if old[i] == new[j]:
            out.append('  ' + old[i])
            i, j = i + 1, j + 1
        elif L[i + 1][j] >= L[i][j + 1]:
            out.append('- ' + old[i])
            i += 1
        else:
            out.append('+ ' + new[j])
            j += 1
    out += ['- ' + line for line in old[i:]]
    out += ['+ ' + line for line in new[j:]]
    return out, L[0][0]

old = ['Club news', 'Meeting on Monday', 'Bring a pen', 'See you there']
new = ['Club news', 'Meeting on Tuesday', 'Bring a pen',
       'Bring a snack', 'See you there']
lines, common = diff(old, new)
print('\\n'.join(lines))
print(f'{common} lines in common')`,
            output: `  Club news
- Meeting on Monday
+ Meeting on Tuesday
  Bring a pen
+ Bring a snack
  See you there
3 lines in common`,
            explain: [
              'The table `L` is filled from the ends of the two lists backwards. If the two current lines match, they extend the LCS of what follows; if not, the best is to skip a line from one list or the other, whichever keeps the longer LCS. This is **dynamic programming**: each answer is built from smaller answers already stored.',
              'The second loop walks through both lists using the table to decide, at each step, whether a line is common, removed or added. The result matches the hand-worked diff.',
              'For two files of n and m lines the table has about n × m entries, so real tools use cleverer methods for huge files, but the idea is the same.'
            ]
          },
          {
            t: 'code',
            title: 'Snapshots with fingerprints: a tiny version control system',
            code: `import hashlib
import json

history = []                           # every commit, oldest first

def commit(files, message):
    parent = history[-1]['id'] if history else None
    snapshot = json.dumps(files, sort_keys=True)
    data = f'{parent}\\n{message}\\n{snapshot}'
    commit_id = hashlib.sha256(data.encode()).hexdigest()[:8]
    history.append({'id': commit_id, 'parent': parent,
                    'message': message, 'files': dict(files)})
    return commit_id

files = {'news.txt': 'Meeting on Monday', 'rules.txt': 'Be kind'}
commit(files, 'First newsletter')
files['news.txt'] = 'Meeting on Tuesday'
commit(files, 'Move the meeting to Tuesday')
files['rules.txt'] = 'Be kind. Bring a snack.'
commit(files, 'Add a rule about snacks')

for c in reversed(history):            # newest first, like a log
    print(c['id'], 'parent', c['parent'], '|', c['message'])
print('news.txt two commits ago:', history[-3]['files']['news.txt'])`,
            output: `62bf095b parent 8225d92d | Add a rule about snacks
8225d92d parent 47ac261d | Move the meeting to Tuesday
47ac261d parent None | First newsletter
news.txt two commits ago: Meeting on Monday`,
            explain: [
              'Each commit stores a full **snapshot** of the files (a copy of the dictionary), so any old version can be brought back exactly, as the last line does.',
              'The commit ID is the first 8 hex digits of a SHA-256 **hash** of the parent, the message and the files (see the lesson on hashing). Change a single character anywhere and the ID changes completely, so an ID identifies its history: nobody can quietly alter an old commit.',
              'Because each commit names its parent, the history is a chain that can be followed back to the start. Real systems save space by storing each unchanged file only once, and they compute diffs between snapshots when you ask to see what changed.'
            ]
          },
          { t: 'p', text: '**Readable code.** Code is read far more often than it is written, by other people and by you in six months\' time. A few habits make a big difference, and style guides (for Python, the one called PEP 8) collect them so that a whole team writes the same way.' },
          { t: 'table', caption: 'Small habits that make code readable', head: ['Instead of', 'Write', 'Why'], rows: [
            ['`x = d * 0.621371`', '`MILES_PER_KM = 0.621371` then `miles = km * MILES_PER_KM`', 'a named constant says what the number means'],
            ['`def f(l):`', '`def average(scores):`', 'names tell the reader what things are'],
            ['`# add 1 to i`', '`# skip the header row`', 'comments should explain **why**, not repeat what'],
            ['one 200-line function', 'several short functions with docstrings', 'each piece can be understood and tested alone'],
            ['the same five lines pasted in three places', 'one function called three times', 'a fix is made once, not three times']
          ] },
          { t: 'note', text: 'Common slips: testing only "normal" values and never the boundaries; writing the expected answer by copying what the code printed; changing several things at once while debugging, so you cannot tell which change mattered; fixing a symptom (catching an error and ignoring it) instead of the cause; and committing a week of work at once with the message "changes", which makes the history useless.' }
        ],
        practice: [
          {
            q: 'A function `grade(mark)` gives "fail" for marks 0–39, "pass" for 40–69 and "distinction" for 70–100, and should reject anything else. List the test data you would use, with expected results.',
            a: 'Normal: 20 → fail, 55 → pass, 85 → distinction. Boundary: 0 → fail, 39 → fail, 40 → pass, 69 → pass, 70 → distinction, 100 → distinction. Erroneous: −1, 101 and "forty" should all be rejected with a clear error. The boundary tests on both sides of 40 and of 70 are the ones most likely to catch a slip such as `mark > 40` written instead of `mark >= 40`.'
          },
          {
            q: 'This function should return the average of the last n scores in a list, but `last_average([4, 8, 6, 10], 2)` returns 7.0 instead of 8.0. Find and fix the bug: `def last_average(scores, n): recent = scores[len(scores) - n - 1:-1]; return sum(recent) / n`.',
            a: 'Trace it: len(scores) − n − 1 = 4 − 2 − 1 = 1, so the slice is scores[1:-1] = [8, 6], whose average is 7.0. The slice is shifted one place to the left (an **off-by-one** error) and drops the last score. The fix is `recent = scores[-n:]`, giving [6, 10] and an average of 8.0. Then add the failing case as a test: `assert last_average([4, 8, 6, 10], 2) == 8.0`.'
          },
          {
            q: 'Write the diff from the old version ["a", "b", "c", "d"] to the new version ["a", "c", "d", "e"], and give the length of the LCS.',
            a: 'The longest common subsequence is a, c, d (length 3). So b was removed and e was added: "a", − b, "c", "d", + e.'
          },
          {
            q: 'A program worked in version 0 and fails in version 999. How many tests does bisection need, at most, to find the first bad version? How many might a version-by-version search need?',
            a: 'Each test halves the gap between the last good and first bad version. The gap starts at 999 and must shrink to 1; since 2⁹ = 512 < 999 ≤ 1024 = 2¹⁰, that takes at most 10 tests. Testing versions one at a time could need up to 998 tests.'
          }
        ],
        exercises: [
          {
            task: 'Write `median(values)` (the middle value, as in Mean, median and mode in the Learn tab): sort a copy of the list; for an odd length return the middle value, for an even length the average of the two middle values. The starter runs four assert tests and reports failures instead of stopping. When your function is right it prints exactly `4 of 4 tests passed` and nothing else.',
            starter: `def median(values):
    return values[len(values) // 2]     # not right yet: run the tests

tests = [([3, 1, 2], 2), ([4, 1, 3, 2], 2.5), ([5], 5), ([2, 2, 9], 2)]

def check(values, expected):
    try:
        got = median(values)
        assert got == expected, f'median({values}) = {got}, not {expected}'
        return 1
    except AssertionError as err:
        print('FAIL:', err)
        return 0

passed = sum(check(values, expected) for values, expected in tests)
print(f'{passed} of {len(tests)} tests passed')`,
            hint: 'Use `s = sorted(values)` and `n = len(s)`. If `n % 2 == 1` return `s[n // 2]`, otherwise return `(s[n // 2 - 1] + s[n // 2]) / 2`.',
            solution: `def median(values):
    s = sorted(values)
    n = len(s)
    if n % 2 == 1:
        return s[n // 2]
    return (s[n // 2 - 1] + s[n // 2]) / 2

tests = [([3, 1, 2], 2), ([4, 1, 3, 2], 2.5), ([5], 5), ([2, 2, 9], 2)]

def check(values, expected):
    try:
        got = median(values)
        assert got == expected, f'median({values}) = {got}, not {expected}'
        return 1
    except AssertionError as err:
        print('FAIL:', err)
        return 0

passed = sum(check(values, expected) for values, expected in tests)
print(f'{passed} of {len(tests)} tests passed')`,
            output: `4 of 4 tests passed`
          },
          {
            task: 'Write `first_bad(n, works)` by bisection: version 0 works and version n − 1 does not; keep a known good and a known bad version, test the one halfway between, and stop when they are next to each other. Return the first bad version and the number of tests. For the three cases in the starter print one line each in exactly the format `1000 versions: first bad 616 after 10 tests`.',
            starter: `def first_bad(n, works):
    good, bad, tests = 0, n - 1, 0
    # halve the gap until bad == good + 1
    return bad, tests

for n, broken_at in [(1000, 616), (100, 73), (16, 1)]:
    found, tests = first_bad(n, lambda v: v < broken_at)
    print(f'{n} versions: first bad {found} after {tests} tests')`,
            hint: 'While `bad - good > 1`: `middle = (good + bad) // 2`, add 1 to `tests`, and set `good = middle` if `works(middle)` else `bad = middle`.',
            solution: `def first_bad(n, works):
    good, bad, tests = 0, n - 1, 0
    while bad - good > 1:
        middle = (good + bad) // 2
        tests += 1
        if works(middle):
            good = middle
        else:
            bad = middle
    return bad, tests

for n, broken_at in [(1000, 616), (100, 73), (16, 1)]:
    found, tests = first_bad(n, lambda v: v < broken_at)
    print(f'{n} versions: first bad {found} after {tests} tests')`,
            output: `1000 versions: first bad 616 after 10 tests
100 versions: first bad 73 after 7 tests
16 versions: first bad 1 after 3 tests`
          },
          {
            task: 'Write `lcs_length(a, b)`, the length of the longest common subsequence of two lists, using a table L where L[i][j] is the answer for `a[i:]` and `b[j:]` (fill it from the ends backwards). Print the answers for the two pairs in the starter, one per line, in exactly the format `LCS = 3`.',
            starter: `def lcs_length(a, b):
    n, m = len(a), len(b)
    L = [[0] * (m + 1) for _ in range(n + 1)]
    # fill L from i = n - 1 down to 0 and j = m - 1 down to 0
    return L[0][0]

old = 'meet at the club on friday'.split()
new = 'meet on friday at the chess club'.split()
print(f"LCS = {lcs_length(list('abcd'), list('acde'))}")
print(f'LCS = {lcs_length(old, new)}')`,
            hint: 'Two nested loops: `for i in range(n - 1, -1, -1)` and `for j in range(m - 1, -1, -1)`. If `a[i] == b[j]` then `L[i][j] = L[i + 1][j + 1] + 1`, else `L[i][j] = max(L[i + 1][j], L[i][j + 1])`.',
            solution: `def lcs_length(a, b):
    n, m = len(a), len(b)
    L = [[0] * (m + 1) for _ in range(n + 1)]
    for i in range(n - 1, -1, -1):
        for j in range(m - 1, -1, -1):
            if a[i] == b[j]:
                L[i][j] = L[i + 1][j + 1] + 1
            else:
                L[i][j] = max(L[i + 1][j], L[i][j + 1])
    return L[0][0]

old = 'meet at the club on friday'.split()
new = 'meet on friday at the chess club'.split()
print(f"LCS = {lcs_length(list('abcd'), list('acde'))}")
print(f'LCS = {lcs_length(old, new)}')`,
            output: `LCS = 3
LCS = 4`
          }
        ]
      }
    ]
  }
];
