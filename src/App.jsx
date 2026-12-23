export default function App() {
  return (
    <main>
      <section className="container" style={{ paddingBlock: '80px' }}>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', lineHeight: 1 }}>
          Learning. Accessible for all.
        </h1>
        <p style={{ marginTop: '24px', color: 'var(--ink-soft)', maxWidth: '34ch' }}>
          This is Inter on the warm off-white background. If you see a serif heading and a soft grey paragraph, the colours and fonts work.
        </p>
      </section>
    </main>
  );
}