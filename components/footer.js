
class CustomFooter extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        footer {
          background: #111;
          padding: 3rem 1.5rem;
          text-align: center;
          border-top: 1px solid rgba(37, 99, 235, 0.2);
        }
        .footer-content {
          max-width: 1200px;
          margin: 0 auto;
        }
        .copyright {
          color: #6b7280;
          margin-top: 2rem;
          font-size: 0.875rem;
        }
      </style>
      <footer>
        <div class="footer-content">
          <p class="copyright">© ${new Date().getFullYear()} CatchFake. All rights reserved.</p>
        </div>
      </footer>
    `;
  }
}
customElements.define('custom-footer', CustomFooter);
