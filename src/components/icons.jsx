export function InstagramMark() {
  return (
    <div className="instagram-mark" aria-hidden="true">
      <div className="instagram-mark-lens" />
      <div className="instagram-mark-dot" />
    </div>
  );
}

export function MetaMark() {
  return (
    <svg className="meta-mark" viewBox="0 0 64 40" aria-hidden="true">
      <path
        d="M11.3 30.9c-4.8 0-7.6-3.7-7.6-8.8 0-5.4 3.3-12.8 9.1-12.8 3.9 0 7.3 3.8 10.5 8.5l2.2 3.2 2.2-3.2c3.2-4.7 6.7-8.5 10.8-8.5 5.8 0 9 7.3 9 12.8 0 5.1-2.8 8.8-7.6 8.8-4.1 0-7.2-3.2-11.4-9l-3-4.2-3 4.2c-4.1 5.8-7.2 9-11.2 9Z"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="4"
      />
    </svg>
  );
}

export function FacebookIcon() {
  return (
    <svg className="facebook-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}
