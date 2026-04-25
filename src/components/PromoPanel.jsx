import { InstagramMark } from './icons.jsx';

const storyCards = [
  {
    className: 'story-card story-card-left',
    src: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=420&h=620&fit=crop',
  },
  {
    className: 'story-card story-card-main',
    src: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=520&h=720&fit=crop',
  },
  {
    className: 'story-card story-card-right',
    src: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=420&h=620&fit=crop',
  },
];

export default function PromoPanel() {
  return (
    <section className="promo-panel" aria-label="Промо">
      <div className="promo-content">
        <InstagramMark />
        <h1 className="promo-title">
          Посмотрите, какими моментами из жизни поделились ваши{' '}
          <span className="accent-hot">близкие</span> <span className="accent-pink">друзья</span>.
        </h1>

        <div className="stories-stage" aria-hidden="true">
          {storyCards.map((card) => (
            <div className={card.className} key={card.className}>
              <img src={card.src} alt="" />
              <div className="story-line story-line-top" />
              <div className="story-line story-line-bottom" />
              <div className="story-heart">♡</div>
            </div>
          ))}
          <div className="emoji-pill">🔮👀🥳</div>
          <div className="green-pill">★⌄</div>
          <div className="gradient-heart" />
          <div className="profile-ring">
            <img
              src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=180&h=180&fit=crop"
              alt=""
            />
          </div>
        </div>
      </div>
    </section>
  );
}
