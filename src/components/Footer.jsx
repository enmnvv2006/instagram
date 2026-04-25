const footerLinks = [
  'Meta',
  'Информация',
  'Блог',
  'Вакансии',
  'Помощь',
  'API',
  'Конфиденциальность',
  'Условия',
  'Места',
  'Popular',
  'Instagram Lite',
  'Meta AI',
  'Threads',
  'Загрузка контактов и лица, не являющиеся пользователями',
  'Meta Verified',
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-links">
        {footerLinks.map((link) => (
          <a href="#" key={link} onClick={(event) => event.preventDefault()}>
            {link}
          </a>
        ))}
      </div>
      <div className="footer-bottom">
        <select className="language-select" defaultValue="ru" aria-label="Язык">
          <option value="ru">Русский</option>
          <option value="en">English</option>
        </select>
        <span>© 2026 Instagram from Meta</span>
      </div>
    </footer>
  );
}
