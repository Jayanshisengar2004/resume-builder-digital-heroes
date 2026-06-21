export default function Footer() {
  return (
    <footer className="app-footer glass" role="contentinfo">
      <div className="footer-inner">
        <div className="footer-credit">
          <span>Crafted by</span>
          <strong>Jayanshi Sengar</strong>
          <a href="mailto:jayanshisengar@gmail.com" className="footer-email" aria-label="Email Jayanshi Sengar">
            jayanshisengar@gmail.com
          </a>
        </div>

        <a
          href="https://digitalheroesco.com"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-hero"
          id="btn-digital-heroes"
          aria-label="Visit Digital Heroes Co"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
          </svg>
          Built for Digital Heroes
        </a>
      </div>
    </footer>
  );
}
