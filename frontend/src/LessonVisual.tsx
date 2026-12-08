import { useId, useState, type ReactNode } from 'react';
import { lessonVisualTraces } from './lessonVisualTraces';
import './LessonVisual.css';

function Tiles({
  labels,
  values,
  active = [],
}: {
  labels: string[];
  values: ReactNode[];
  active?: number[];
}) {
  return (
    <dl className="visual-tiles">
      {labels.map((label, index) => (
        <div key={label} data-active={active.includes(index)}>
          <dt>{label}</dt>
          <dd>{values[index]}</dd>
        </div>
      ))}
    </dl>
  );
}

function Bit({ label, on, toggle }: { label: string; on: boolean; toggle: () => void }) {
  return (
    <button type="button" aria-label={label} aria-pressed={on} onClick={toggle}>
      <small>{label}</small>
      {Number(on)}
    </button>
  );
}

function Binary() {
  const [value, setValue] = useState(5);
  const weights = [128, 64, 32, 16, 8, 4, 2, 1];
  const signed = value >= 128 ? value - 256 : value;
  return (
    <>
      <p>Flip any bit and compare its unsigned and two’s-complement values.</p>
      <div className="visual-bits">
        {weights.map((weight, index) => (
          <Bit
            key={weight}
            label={`Bit ${7 - index}`}
            on={Boolean(value & weight)}
            toggle={() => setValue((current) => current ^ weight)}
          />
        ))}
      </div>
      <div aria-live="polite">
        <Tiles
          labels={['Unsigned', 'Two’s complement', 'Hex']}
          values={[value, signed, `0x${value.toString(16).toUpperCase().padStart(2, '0')}`]}
        />
        <p>
          In two’s complement, bit 7 contributes −128 when set. The other bits keep their positive
          weights.
        </p>
      </div>
    </>
  );
}

function Adder() {
  const [inputs, setInputs] = useState(3);
  const [a, b, carry] = [1, 2, 4].map((mask) => Number(Boolean(inputs & mask)));
  const total = a + b + carry;
  return (
    <>
      <p>Toggle the three inputs. The output represents their total as two binary digits.</p>
      <div className="visual-bits">
        {['A', 'B', 'Carry in'].map((label, index) => (
          <Bit
            key={label}
            label={label}
            on={Boolean(inputs & (1 << index))}
            toggle={() => setInputs((current) => current ^ (1 << index))}
          />
        ))}
      </div>
      <div aria-live="polite">
        <Tiles
          labels={['Carry out · 2s place', 'Sum · 1s place']}
          values={[total >> 1, total & 1]}
        />
        <p>
          {a} + {b} + {carry} = {total} in decimal.
        </p>
      </div>
    </>
  );
}

function Cache() {
  const [cache, setCache] = useState<{
    lines: (number | null)[];
    hits: number;
    reads: number;
    detail: string;
    line: number;
  }>({
    lines: [null, null],
    hits: 0,
    reads: 0,
    detail: 'Choose a memory block to begin.',
    line: -1,
  });

  function read(block: number) {
    setCache((current) => {
      const line = block % current.lines.length;
      const previous = current.lines[line];
      const hit = previous === block;
      const lines = [...current.lines];
      lines[line] = block;
      const effect = previous === null ? 'fills the empty line' : `evicts block ${previous}`;
      return {
        lines,
        line,
        hits: current.hits + Number(hit),
        reads: current.reads + 1,
        detail: hit
          ? `Hit. Line ${line} already holds block ${block}.`
          : `Miss. Block ${block} maps to line ${line} and ${effect}.`,
      };
    });
  }

  return (
    <>
      <p>
        Read blocks in any order. Even blocks map to line 0 and odd blocks map to line 1. Try 0 → 2
        → 0.
      </p>
      <div className="visual-controls">
        {[0, 1, 2, 3].map((block) => (
          <button key={block} type="button" onClick={() => read(block)}>
            Read {block}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <Tiles
          labels={['Line 0', 'Line 1']}
          values={cache.lines.map((block) => (block === null ? 'Empty' : `Block ${block}`))}
          active={[cache.line]}
        />
        <p>
          {cache.detail} · Cache hits: {cache.hits} / {cache.reads} reads
        </p>
      </div>
    </>
  );
}

function Pointer() {
  const [index, setIndex] = useState(0);
  const addresses = [0, 1, 2, 3].map(
    (offset) => `0x${(0x1000 + 4 * offset).toString(16).toUpperCase()}`,
  );
  return (
    <>
      <p>Select an element in an int array where each int occupies four bytes.</p>
      <div className="visual-controls">
        {addresses.map((address, offset) => (
          <button
            type="button"
            key={address}
            aria-pressed={index === offset}
            onClick={() => setIndex(offset)}
          >
            p + {offset}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <Tiles
          labels={addresses}
          values={addresses.map((_, offset) => `a[${offset}]`)}
          active={[index]}
        />
        <p>
          p + {index} points to a[{index}] at {addresses[index]} ({index * 4} bytes past p).
        </p>
      </div>
    </>
  );
}

function Speedup() {
  const [workers, setWorkers] = useState(4);
  const [parallel, setParallel] = useState(80);
  const serialTime = 100 - parallel;
  const parallelTime = parallel / workers;
  const total = serialTime + parallelTime;
  return (
    <>
      <p>Change the share of work that can run in parallel and the number of processors.</p>
      <label>
        Parallel work · {parallel}%
        <input
          type="range"
          min="0"
          max="100"
          step="5"
          value={parallel}
          onChange={(event) => setParallel(event.target.valueAsNumber)}
        />
      </label>
      <label>
        Processors · {workers}
        <input
          type="range"
          min="1"
          max="16"
          value={workers}
          onChange={(event) => setWorkers(event.target.valueAsNumber)}
        />
      </label>
      <div className="visual-time" aria-hidden="true">
        <span style={{ width: `${serialTime}%` }} />
        <span style={{ width: `${parallelTime}%` }} />
      </div>
      <p>
        Of the original runtime, {serialTime}% is serial and {parallelTime.toFixed(1)}% is parallel
        runtime after dividing the work.
      </p>
      <p aria-live="polite">Ideal speedup: {(100 / total).toFixed(2)}×</p>
    </>
  );
}

function Trace({ trace }: { trace: (typeof lessonVisualTraces)[string] }) {
  const [step, setStep] = useState(0);
  const [detail, ...values] = trace.frames[step];
  const previous = trace.frames[step - 1];
  const active = values.flatMap((value, index) =>
    value !== (previous?.[index + 1] ?? '—') ? [index] : [],
  );
  return (
    <>
      <div className="visual-controls">
        <button type="button" disabled={step === 0} onClick={() => setStep(step - 1)}>
          Previous step
        </button>
        <button
          type="button"
          disabled={step === trace.frames.length - 1}
          onClick={() => setStep(step + 1)}
        >
          Next step
        </button>
        <button type="button" disabled={step === 0} onClick={() => setStep(0)}>
          Restart
        </button>
      </div>
      <div aria-live="polite" aria-atomic="true">
        <Tiles labels={trace.lanes} values={values} active={active} />
        <p>
          <strong>
            Step {step + 1} of {trace.frames.length}.
          </strong>{' '}
          {detail}
        </p>
      </div>
    </>
  );
}

const activities = {
  numbers: { title: 'Flip bits in an 8-bit number', Component: Binary },
  logic: { title: 'Try a full adder', Component: Adder },
  cache: { title: 'Explore cache hits and misses', Component: Cache },
  c: { title: 'Move a pointer through an array', Component: Pointer },
  parallel: { title: 'Explore Amdahl’s law', Component: Speedup },
};

export default function LessonVisual({ lessonId }: { lessonId: string }) {
  const heading = useId();
  const activity = activities[lessonId as keyof typeof activities];
  const trace = lessonVisualTraces[lessonId];
  if (!activity && !trace) return null;
  return (
    <section className="lesson-visual" aria-labelledby={heading}>
      <h3 id={heading}>{activity?.title ?? trace.title}</h3>
      {activity ? <activity.Component /> : <Trace trace={trace} />}
    </section>
  );
}
