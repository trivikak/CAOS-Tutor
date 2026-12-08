type Frame = [detail: string, ...cells: string[]];
type Trace = { title: string; lanes: string[]; frames: Frame[] };

export const lessonVisualTraces: Record<string, Trace> = {
  control: {
    title: 'Follow a load through the processor',
    lanes: ['Fetch', 'Decode', 'Execute', 'Memory', 'Write back'],
    frames: [
      ['The program counter points to the load instruction.', 'lw t0, 8(sp)', '—', '—', '—', '—'],
      [
        'Decode identifies sp as the base register and 8 as the byte offset.',
        'lw t0, 8(sp)',
        'sp = 0x1000',
        '—',
        '—',
        '—',
      ],
      [
        'The processor adds the offset to the base address.',
        'lw t0, 8(sp)',
        'sp = 0x1000',
        '0x1008',
        '—',
        '—',
      ],
      [
        'Memory supplies the word stored at the effective address.',
        'lw t0, 8(sp)',
        'sp = 0x1000',
        '0x1008',
        '42',
        '—',
      ],
      [
        'The processor writes the loaded value to the destination register.',
        'lw t0, 8(sp)',
        'sp = 0x1000',
        '0x1008',
        '42',
        't0 = 42',
      ],
    ],
  },
  'c-basics': {
    title: 'Trace the running total',
    lanes: ['Loop variable', 'Running total'],
    frames: [
      ['sum_to(4) initializes total and prepares to enter the loop.', 'i = 1', '0'],
      ['The first iteration adds 1 to total.', 'i = 1', '1'],
      ['The second iteration adds 2 to total.', 'i = 2', '3'],
      ['The third iteration adds 3 to total.', 'i = 3', '6'],
      ['The fourth iteration adds 4 to total.', 'i = 4', '10'],
      ['The condition i <= 4 is false. The function returns 10.', 'i = 5', '10'],
    ],
  },
  assembly: {
    title: 'Follow data from registers to memory',
    lanes: ['t0', 't1', 't2', 'Memory at sp + 8'],
    frames: [
      ['addi t0, zero, 7 puts the immediate value 7 in t0.', '7', '—', '—', '—'],
      ['addi t1, zero, 5 puts the immediate value 5 in t1.', '7', '5', '—', '—'],
      ['add t2, t0, t1 reads two registers and writes their sum to t2.', '7', '5', '12', '—'],
      [
        'sw t2, 8(sp) stores 12 at the address computed from sp and the byte offset 8.',
        '7',
        '5',
        '12',
        '12',
      ],
    ],
  },
  instructions: {
    title: 'Follow a conditional branch',
    lanes: ['Next instruction', 't0', 't2'],
    frames: [
      [
        'Start at the loop body just before it adds the current value, 3.',
        'add t2, t2, t0',
        '3',
        '3',
      ],
      ['The sum is now 6. The next instruction increments t0.', 'addi t0, t0, 1', '3', '6'],
      ['The branch tests whether the new t0 is less than 5.', 'blt t0, t1, loop', '4', '6'],
      [
        'Since 4 < 5, the branch sets the program counter back to the loop body.',
        'add t2, t2, t0',
        '4',
        '6',
      ],
      ['The body adds 4 to the total.', 'addi t0, t0, 1', '4', '10'],
      ['The branch tests the incremented value again.', 'blt t0, t1, loop', '5', '10'],
      ['Since 5 < 5 is false, execution continues after the loop.', 'After the loop', '5', '10'],
    ],
  },
  processes: {
    title: 'Follow fork, exit, and wait',
    lanes: ['Parent · PID 120', 'Child · PID 121'],
    frames: [
      ['Only the parent is running before the successful fork.', 'Calls fork()', '—'],
      [
        'Both processes resume after fork with different return values.',
        'Receives 121',
        'Receives 0',
      ],
      [
        'In this schedule the parent reaches waitpid first and blocks until its child exits.',
        'Waits for PID 121',
        'Runs child path',
      ],
      [
        'The child exits with status 0. The parent collects the status and the OS reaps the child.',
        'waitpid returns 121',
        'Reaped',
      ],
    ],
  },
  virtual: {
    title: 'Translate a virtual address',
    lanes: ['Virtual address', 'Page number', 'Byte offset', 'Physical frame', 'Physical address'],
    frames: [
      [
        'The program accesses address 0x5ABC. This system uses 4 KiB pages.',
        '0x5ABC',
        '—',
        '—',
        '—',
        '—',
      ],
      [
        'The low 12 bits give the offset within the page. The remaining bits identify page 5.',
        '0x5ABC',
        '5',
        '0xABC',
        '—',
        '—',
      ],
      [
        'Look up page 5. Its page table entry maps it to physical frame 9.',
        '0x5ABC',
        '5',
        '0xABC',
        '9',
        '—',
      ],
      [
        'Combine frame 9 with the same offset to form the physical address.',
        '0x5ABC',
        '5',
        '0xABC',
        '9',
        '0x9ABC',
      ],
    ],
  },
  ipc: {
    title: 'Move bytes through a pipe',
    lanes: ['Writer', 'Pipe buffer', 'Reader'],
    frames: [
      [
        'The writer holds the only open write descriptor. The pipe starts empty.',
        'Open',
        'Empty',
        'Ready',
      ],
      [
        'The writer sends two bytes. The kernel buffers them in order.',
        'write("HI", 2)',
        'H I',
        'Ready',
      ],
      ['The reader requests one byte and consumes H.', 'Open', 'I', 'Received H'],
      [
        'The writer closes the last write descriptor. The buffered byte remains available.',
        'Closed',
        'I',
        'Ready',
      ],
      ['The reader consumes I. This read returns 1.', 'Closed', 'Empty', 'Received I'],
      [
        'With an empty buffer and every writer closed, the next read returns 0 (EOF).',
        'Closed',
        'Empty',
        'EOF',
      ],
    ],
  },
  sync: {
    title: 'Trace a lost update',
    lanes: ['Thread A’s local value', 'Shared counter', 'Thread B’s local value'],
    frames: [
      ['This model splits each increment into a read, an addition, and a write.', '—', '0', '—'],
      ['Thread A reads the shared counter before either thread writes.', '0', '0', '—'],
      ['Thread B reads the same value.', '0', '0', '0'],
      ['Both threads compute 0 + 1 locally.', '1', '0', '1'],
      ['Thread A writes its result to the shared counter.', '1', '1', '1'],
      [
        'Thread B writes its own result over A’s. Two increments leave the counter at 1. A mutex around each complete increment would serialize the updates.',
        '1',
        '1',
        '1',
      ],
    ],
  },
  network: {
    title: 'Reassemble messages from a TCP stream',
    lanes: ['Received chunk', 'Parser buffer', 'Messages emitted'],
    frames: [
      [
        'The sender writes HI followed by a newline, then OK followed by a newline. Each newline marks one message boundary.',
        '—',
        'Empty',
        '—',
      ],
      ['The first recv delivers only H. The parser waits for a newline.', 'H', 'H', '—'],
      [
        'This recv finishes the first message and starts the second. The parser emits HI and saves O.',
        'I\\nO',
        'O',
        'HI',
      ],
      [
        'The final chunk completes the next message. The parser emits OK and clears its buffer.',
        'K\\n',
        'Empty',
        'HI, OK',
      ],
    ],
  },
};
