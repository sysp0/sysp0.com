type Turn = { when?: string; ask: string; reply: string };

/** What Sara says and what comes back, in a dark frame. The last answer stands on the orange block. */
export function Chat({ turns, you, brain, label, className = "" }: { turns: Turn[]; you: string; brain: string; label: string; className?: string }) {
  return (
    <div className={`chat ${className}`} role="group" aria-label={label}>
      {turns.map((turn, i) => (
        <div key={turn.ask} className="chat-turn" style={{ "--turn": i } as React.CSSProperties}>
          {turn.when && <p className="chat-when">{turn.when}</p>}
          <p className="chat-you"><span className="sr-only">{you}: </span>{turn.ask}</p>
          <p className="chat-brain"><span className="sr-only">{brain}: </span>{turn.reply}</p>
        </div>
      ))}
    </div>
  );
}
