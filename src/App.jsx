import Navbar from "./components/Navbar";


export default function App() {
  const handleLogin = () => {
    window.alert('Login clicked. We will build the dialog later.');
  };
  return (
    <>
      <Navbar onLogin={handleLogin} />
      <main id="top">
        <section className="container" style={{ paddingBlock: '80px' }}>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', lineHeight: 1 }}>
            Learning. Accessible for all.
          </h1>
        </section>
      </main>
    </>
  );
}