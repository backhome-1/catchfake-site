class CustomNavbar extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        nav {
          background: rgba(0, 0, 0, 0.9);
          backdrop-filter: blur(10px);
          padding: 1.5rem 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          position: fixed;
          width: 100%;
          top: 0;
          z-index: 1000;
          border-bottom: 1px solid rgba(37, 99, 235, 0.2);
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
        @media (max-width: 768px) {
          ul {
            display: none;
            flex-direction: column;
            position: absolute;
            top: 100%;
            left: 0;
            width: 100%;
            background: rgba(0, 0, 0, 0.95);
            padding: 1rem 0;
            border-bottom: 1px solid rgba(37, 99, 235, 0.3);
          }
          ul.active {
            display: flex;
          }
          li {
            padding: 0.75rem 2rem;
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
          <li><a href="mailto:info@catchfake.com">Contact</a></li>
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