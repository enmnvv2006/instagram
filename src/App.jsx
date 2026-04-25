import Footer from './components/Footer.jsx';
import LoginForm from './components/LoginForm.jsx';
import PromoPanel from './components/PromoPanel.jsx';

export default function App() {
  return (
    <>
      <main className="page-shell">
        <PromoPanel />
        <LoginForm />
      </main>
      <Footer />
    </>
  );
}
