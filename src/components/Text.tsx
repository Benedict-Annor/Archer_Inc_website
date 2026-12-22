/** Text whose words rise into place one after another. Screen readers get the plain sentence. */
export function Rise({ text }: { text: string }) {
  return text.split(" ").map((word, i) => (
    <span key={i}>
      {i > 0 && " "}
      <span className="rise"><span style={{ "--i": i } as React.CSSProperties}>{word}</span></span>
    </span>
  ));
}

/** A section heading that rises when it is reached. */
export function Heading({ children, className = "" }: { children: string; className?: string }) {
  return <h2 className={`h2 ${className}`} data-reveal=""><Rise text={children} /></h2>;
}

/** Words that light up as the paragraph moves up the screen. */
export function ScrollWords({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <p className="statement" data-words="" style={{ "--n": words.length } as React.CSSProperties}>
      {words.map((word, i) => <span key={i} style={{ "--i": i } as React.CSSProperties}>{word}{i < words.length - 1 && " "}</span>)}
    </p>
  );
}

export function Facts({ items, className = "" }: { items: [title: string, text: string][]; className?: string }) {
  return (
    <div className={`facts ${className}`} data-reveal="">
      {items.map(([title, text], i) => (
        <div key={title} className="fact" style={{ "--i": i } as React.CSSProperties}><h3>{title}</h3><p>{text}</p></div>
      ))}
    </div>
  );
}
