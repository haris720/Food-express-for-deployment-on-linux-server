export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="brand-logo">🍔</span>
          <span className="brand-name">FoodExpress</span>
        </div>
        <p className="footer-text">Bringing your favorite restaurants right to your door.</p>
        <p className="footer-copy">© {new Date().getFullYear()} FoodExpress. All rights reserved.</p>
      </div>
    </footer>
  );
}
