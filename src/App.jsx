import Calculator from './Calculator';

export default function App() {
  return (
    <div className="app-shell">
      <div>
        <header className="app-header">
          <p className="app-eyebrow">Ex.04 · React</p>
          <h1 className="app-title">Simple Calculator</h1>
        </header>

        <main>
          <Calculator />
        </main>
      </div>

      <footer className="app-footer">Anand K 212224040022</footer>
    </div>
  );
}
