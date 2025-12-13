// Navbar & Footer Components
function getNavbar() {
    return `
    <header class="header" id="header">
        <div class="container">
            <nav class="nav">
                <div class="logo">
                    <span class="logo-text">JCI</span>
                    <span class="logo-tagline">Aerial Innovation</span>
                </div>
                <ul class="nav-links">
                    <li><a href="home.html">Home</a></li>
                    <li><a href="products.html">Products</a></li>
                    <li><a href="forum.html">Forum</a></li>
                    <li><a href="contact.html">Contact</a></li>
                </ul>
            </nav>
        </div>
    </header>
    `;
}

function getFooter() {
    return `
    <footer class="footer" id="contact">
        <div class="container">
            <div class="footer-content">
                <div class="footer-section">
                    <div class="footer-logo">
                        <span class="logo-text">JCI</span>
                        <span class="logo-tagline">Aerial Innovation</span>
                    </div>
                    <p class="footer-description">
                        Revolutionizing the aerial imaging industry with cutting-edge drone technology. 
                        Pushing the boundaries of what's possible in the skies since 2020.
                    </p>
                    <div class="social-links">
                        <a href="#" class="social-link">LinkedIn</a>
                        <a href="#" class="social-link">Twitter</a>
                        <a href="#" class="social-link">YouTube</a>
                        <a href="#" class="social-link">Instagram</a>
                    </div>
                </div>

                <div class="footer-section">
                    <h4 class="footer-title">Products</h4>
                    <ul class="footer-links">
                        <li><a href="products.html">SkyVision X7</a></li>
                        <li><a href="products.html">AerialPro Series</a></li>
                        <li><a href="products.html">Rescue Drone R1</a></li>
                        <li><a href="store.html">Accessories</a></li>
                    </ul>
                </div>

                <div class="footer-section">
                    <h4 class="footer-title">Solutions</h4>
                    <ul class="footer-links">
                        <li><a href="forum.html">Cinematography</a></li>
                        <li><a href="forum.html">Search & Rescue</a></li>
                        <li><a href="forum.html">Industrial Inspection</a></li>
                        <li><a href="forum.html">Agriculture</a></li>
                    </ul>
                </div>

                <div class="footer-section">
                    <h4 class="footer-title">Support</h4>
                    <ul class="footer-links">
                        <li><a href="contact.html">Documentation</a></li>
                        <li><a href="contact.html">Training</a></li>
                        <li><a href="contact.html">Contact Support</a></li>
                        <li><a href="forum.html">Community</a></li>
                    </ul>
                </div>

                <div class="footer-section">
                    <h4 class="footer-title">Company</h4>
                    <ul class="footer-links">
                        <li><a href="home.html">About Us</a></li>
                        <li><a href="home.html">Careers</a></li>
                        <li><a href="home.html">Blog</a></li>
                        <li><a href="home.html">Press</a></li>
                    </ul>
                </div>
            </div>

            <div class="footer-bottom">
                <div class="footer-bottom-content">
                    <p class="copyright">&copy; 2025 JCI. All rights reserved.</p>
                    <div class="footer-bottom-links">
                        <a href="#">Privacy Policy</a>
                        <a href="#">Terms of Service</a>
                        <a href="#">Cookie Settings</a>
                    </div>
                </div>
            </div>
        </div>
    </footer>
    `;
}

function injectNavbar() {
    const navbar = getNavbar();
    document.body.insertAdjacentHTML('afterbegin', navbar);
    
    const header = document.getElementById('header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }
}

function injectFooter() {
    const footer = getFooter();
    document.body.insertAdjacentHTML('beforeend', footer);
}

document.addEventListener('DOMContentLoaded', () => {
    injectNavbar();
    injectFooter();
});
