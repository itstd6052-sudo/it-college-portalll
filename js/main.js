function loadHeader() {
    const header = document.getElementById('header');
    if (!header) return;

    header.innerHTML = `
        <div class="container header-container">
            <div class="logo" onclick="window.location='index.html'">
                <img src="images/logo.jpg" alt="IT College Logo">
                <span>IT College</span>
            </div>

            <div class="menu-toggle" id="mobileMenuToggle">
                <span></span>
                <span></span>
                <span></span>
            </div>

            <nav id="mainNav">
                <ul>
                    <li><a href="index.html">Home</a></li>
                    <li><a href="activities.html">Activities</a></li>
                    <li><a href="departments.html">Departments</a></li>
                    <li><a href="about.html">About Us</a></li>
                    <li><a href="contact.html">Contact Us</a></li>
                    <li><a href="register.html">Register</a></li>
                    <li><a href="login.html" id="authBtn">Login</a></li>
                    <li><button id="themeToggle">🌙</button></li>
                </ul>
            </nav>
        </div>
    `;

    const toggle = document.getElementById('mobileMenuToggle');
    const nav = document.getElementById('mainNav');

    if (toggle && nav) {
        toggle.addEventListener('click', () => {
            nav.classList.toggle('active');
            toggle.classList.toggle('active');
        });
    }

    updateAuthButton();
}

function loadFooter() {
    const footer = document.getElementById('footer');
    if (!footer) return;

    const year = new Date().getFullYear();
    footer.innerHTML = `
        <div class="container">
            <p>&copy; ${year} IT College. All rights reserved.</p>
            <div class="links">
                <a href="index.html">Home</a> |
                <a href="about.html">About</a> |
                <a href="contact.html">Contact</a>
            </div>
        </div>
    `;
}

function updateAuthButton() {
    const btn = document.getElementById('authBtn');
    if (!btn) return;

    const user = localStorage.getItem('currentUser');
    if (user) {
        btn.textContent = 'Logout';
        btn.onclick = () => {
            localStorage.removeItem('currentUser');
            window.location = 'index.html';
        };
    } else {
        btn.textContent = 'Login';
        btn.onclick = () => {
            window.location = 'login.html';
        };
    }
}