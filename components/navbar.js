class CustomNavbar extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        nav {
          background: rgba(0, 0, 0, 0.9);
          backdrop-filter: blur(10px);
          padding: 1.5rem 5%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          position: fixed;
          width: 100%;
          top: 0;
          z-index: 1000;
          border-bottom: 1px solid rgba(37, 99, 235, 0.2);
          box-sizing: border-box;
        }
.logo {
          color: #2563eb;
          font-weight: 700;
          font-size: 1.5rem;
          letter-spacing: 1px;
          text-transform: uppercase;
        }
        ul {
          display: flex;
          gap: 2rem;
          list-style: none;
          margin: 0;
          padding: 0;
          white-space: nowrap;
        }
a {
          color: white;
          text-decoration: none;
          font-weight: 500;
          letter-spacing: 0.5px;
          transition: all 0.3s ease;
          position: relative;
        }
        a:hover {
          color: #2563eb;
        }
        a::after {
          content: '';
          position: absolute;
          width: 0;
          height: 2px;
          bottom: -4px;
          left: 0;
          background-color: #2563eb;
          transition: width 0.3s ease;
        }
        a:hover::after {
          width: 100%;
        }
        .menu-btn {
          display: none;
          background: none;
          border: none;
          color: white;
          cursor: pointer;
        }
        .email-item {
          display: flex;
          align-items: center;
        }
        .email-link {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        @media (max-width: 768px) {
          ul {
display: none;
            flex-direction: column;
            position: absolute;
            top: 100%;
            left: 0;
            width: 100%;
            background: rgba(0, 0, 0, 0.95);
          padding: 1rem 5%;
          border-bottom: 1px solid rgba(37, 99, 235, 0.3);
          box-sizing: border-box;
        }
ul.active {
            display: flex;
          }
          li {
            padding: 0.75rem 0;
          }
          .email-text {
            display: inline;
            font-size: 0.9rem;
          }
          .email-link i {
            display: none !important;
          }
          nav {
            padding: 1rem 5%;
          }
          ul {
            gap: 1rem;
          }
.menu-btn {
            display: block;
          }
        }
      </style>
      <nav>
        <div class="logo">CatchFake</div>
        <button class="menu-btn" id="menuBtn">
          <i data-feather="menu"></i>
        </button>
        <ul id="navMenu">
          <li><a href="#mission">Mission</a></li>
          <li class="email-item">
            <a href="mailto:info@catchfake.com" class="email-link">
              <i data-feather="mail"></i>
              <span class="email-text">info@catchfake.com</span>
            </a>
          </li>
</ul>
</nav>
    `;
    this.shadowRoot.getElementById('menuBtn').addEventListener('click', () => {
      const menu = this.shadowRoot.getElementById('navMenu');
      menu.classList.toggle('active');
    });
  }
}
customElements.define('custom-navbar', CustomNavbar);