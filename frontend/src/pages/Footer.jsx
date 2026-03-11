import React from "react";
import { useNavigate } from "react-router-dom";
const brandLogo = "/Modern tech logo on blue background.png";

export default function Footer() {
  const navigate = useNavigate();

  return (
    <footer className="footer-container-refined">
      <div className="footer-divider-refined"></div>
      <div className="footer-content">
        <div className="footer-top">
          <div className="footer-brand-refined">
            <div className="logo-container" onClick={() => navigate("/")}>
              <img 
                src={brandLogo} 
                alt="Colvo" 
                className="h-12 w-12 object-cover rounded-full shadow-md transition-all hover:scale-105" 
              />
            </div>
            <p className="brand-desc">
              The ultimate WhatsApp marketing engine for modern businesses.
              Build, automate, and grow with speed.
            </p>
            <div className="social-links">
              <SocialBtn icon="ri:facebook-fill" href="https://www.facebook.com/reel/936798708699430/?app=fbl" />
              <SocialBtn icon="ri:instagram-fill" href="https://www.instagram.com/hatbaliya?igsh=MXZ5Z203YXdqeWJhMQ==" />
              <SocialBtn icon="ri:youtube-fill" href="https://youtube.com/@hatbaliya?si=iZpFuImYSmA3Vcoz" />
              <SocialBtn icon="ri:linkedin-fill" href="https://www.linkedin.com/in/hatbaliya?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" />
            </div>
          </div>

          <div className="footer-col">
            <h3>Platform</h3>
            <ul>
              <li onClick={() => navigate("/dashboard")}>Dashboard</li>
              <li onClick={() => navigate("/campaigns")}>Campaigns</li>
              <li onClick={() => navigate("/analytics")}>Analytics</li>
              <li onClick={() => navigate("/contacts")}>Contacts</li>
              <li>Integrations</li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>Resources</h3>
            <ul>
              <li>Documentation</li>
              <li>API Reference</li>
              <li>Blog</li>
              <li>System Status</li>
              <li>Trust & Safety</li>
            </ul>
          </div>

          <div className="footer-col spacer-col">
            <h3>Stay Updated</h3>
            <p className="newsletter-desc">
              Get the latest news and updates directly in your inbox. No
              spam, we promise.
            </p>
            <div className="newsletter-group-refined">
              <input 
                type="email" 
                placeholder="Enter your email address" 
                className="newsletter-input-refined"
              />
              <div className="newsletter-btn-refined">
                Subscribe
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="copyright">
            © 2026 Hatbaliya Technologies. Crafted with precision for the
            modern web.
          </p>
          <div className="legal-links">
            <span>Terms of Service</span>
            <span>Privacy Policy</span>
            <span>Cookie Settings</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

const SocialBtn = ({ icon, href }) => (
  <a 
    href={href} 
    target="_blank" 
    rel="noopener noreferrer" 
    className="social-btn transition-transform hover:scale-110"
  >
    <iconify-icon
      icon={icon}
      style={{ fontSize: "20px", color: "currentColor" }}
    ></iconify-icon>
  </a>
);
