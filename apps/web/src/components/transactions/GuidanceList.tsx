import { RichText } from '../ui/RichText';
import { guidanceFor } from '../../domain/rules';
import type { Transaction } from '../../domain/types';

export function GuidanceList({ tx }: { tx: Transaction }) {
  const steps = guidanceFor(tx);
  if (!steps.length) return null;
  return (
    <>
      <h2>Yang dapat Anda lakukan</h2>
      <div className="card">
        <ol className="steps">
          {steps.map((s, i) => (
            <li key={i}><span><RichText text={s} /></span></li>
          ))}
        </ol>
      </div>
    </>
  );
}
