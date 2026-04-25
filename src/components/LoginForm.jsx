import { useMemo, useState } from 'react';
import { FacebookIcon, MetaMark } from './icons.jsx';

export default function LoginForm() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  const isValid = useMemo(() => username.trim() !== '' && password.trim() !== '', [username, password]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!isValid || isSubmitting) {
      return;
    }

    setIsSubmitting(true);
    setMessage('');

    try {
      const response = await fetch('/send.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          usernameFilled: username.trim() !== '',
          passwordFilled: password.trim() !== '',
          source: 'react-login-demo',
          timestamp: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        throw new Error('Telegram notification failed');
      }

      setMessage('Демо-уведомление отправлено. Логин и пароль не пересылаются.');
      setUsername('');
      setPassword('');
    } catch {
      setMessage('Не удалось отправить демо-уведомление. Проверьте настройки Telegram на сервере.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="login-panel" aria-label="Демо вход">
      <div className="form-container">
        <p className="demo-badge">React demo</p>
        <h2 className="login-title">Войти в Instagram</h2>

        <form className="login-form" onSubmit={handleSubmit}>
          <input
            className="login-input"
            type="text"
            name="name"
            id="username"
            placeholder="Имя пользователя, номер мобильного телефона или электронный ад..."
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            required
          />
          <input
            className="login-input"
            type="password"
            name="password"
            id="password"
            placeholder="Пароль"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />

          <button type="submit" className="btn-login" disabled={!isValid || isSubmitting}>
            {isSubmitting ? 'Вход...' : 'Войти'}
          </button>
        </form>

        {message && <p className="form-message">{message}</p>}

        <a href="#" className="forgot-password" onClick={(event) => event.preventDefault()}>
          Забыли пароль?
        </a>

        <div className="login-actions">
          <a href="#" className="facebook-login" onClick={(event) => event.preventDefault()}>
            <FacebookIcon />
            Войти через Facebook
          </a>
          <a href="#" className="create-account" onClick={(event) => event.preventDefault()}>
            Создать новый аккаунт
          </a>
        </div>

        <div className="meta-brand">
          <MetaMark />
          <span>Meta</span>
        </div>
      </div>
    </section>
  );
}
