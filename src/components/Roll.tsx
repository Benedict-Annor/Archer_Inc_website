const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

/** An amount whose digits roll to their new value, like the counter on a pump. */
export function Roll({ value }: { value: string }) {
  const chars = [...value];
  return (
    <span className="roll">
      <span className="sr-only">{value}</span>
      <span aria-hidden="true" className="roll-row">
        {chars.map((c, i) => {
          // Keyed from the right, so the pesewas stay put when the amount gains a digit.
          const key = chars.length - i;
          if (!/\d/.test(c)) return <span key={key}>{c}</span>;
          return (
            <span key={key} className="roll-digit">
              <span className="roll-size">{c}</span>
              <span className="roll-strip" style={{ transform: `translateY(-${Number(c) * 10}%)` }}>{DIGITS.map((d) => <span key={d}>{d}</span>)}</span>
            </span>
          );
        })}
      </span>
    </span>
  );
}
