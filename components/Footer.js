function Footer() {
  const currentYear = new Date().getFullYear();

  try {
    return (
      <footer className="relative bg-[var(--card-background)] border-t border-[var(--border-color)] overflow-hidden" data-name="footer" data-file="components/Footer.js">
        {/* Background Effect */}
        <div className="absolute inset-0 bg-gradient-to-t from-indigo-500/5 to-transparent"></div>

        <div className="container mx-auto px-6 py-16 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            {/* Brand Section */}
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[var(--gradient-1)] to-[var(--gradient-3)] rounded-2xl flex items-center justify-center">
                  <div className="icon-hospital text-2xl text-white"></div>
                </div>
                <span className="text-2xl font-bold gradient-text">MediCare HMS</span>
              </div>
              <p className="text-[var(--text-secondary)] mb-6 max-w-md leading-relaxed">
                Empowering healthcare facilities with cutting-edge technology for better patient care and streamlined operations.
              </p>
              {/* Social Links */}
              <div className="flex gap-4">
                {['facebook', 'twitter', 'linkedin', 'instagram'].map((social) => (
                  <a 
                    key={social}
                    href="#" 
                    className="w-10 h-10 glass-morphism rounded-xl flex items-center justify-center hover:bg-[var(--primary-color)] hover:scale-110 transition-all duration-300 group"
                  >
                    <span className={`icon-${social} text-[var(--text-secondary)] group-hover:text-white transition-colors`}></span>
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-bold mb-4 text-[var(--text-primary)]">Quick Links</h4>
              <ul className="space-y-3">
                {['Home', 'Features', 'About Us', 'Contact'].map((link) => (
                  <li key={link}>
                    <a 
                      href="#" 
                      className="text-[var(--text-secondary)] hover:text-[var(--primary-color)] hover:translate-x-2 inline-block transition-all duration-300"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h4 className="text-lg font-bold mb-4 text-[var(--text-primary)]">Resources</h4>
              <ul className="space-y-3">
                {['Documentation', 'API Reference', 'Support', 'Privacy Policy'].map((link) => (
                  <li key={link}>
                    <a 
                      href="#" 
                      className="text-[var(--text-secondary)] hover:text-[var(--primary-color)] hover:translate-x-2 inline-block transition-all duration-300"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Newsletter Section */}
          <div className="glass-morphism rounded-2xl p-8 mb-12">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="text-center md:text-left">
                <h3 className="text-2xl font-bold mb-2 gradient-text">Stay Updated</h3>
                <p className="text-[var(--text-secondary)]">Get the latest updates and healthcare insights</p>
              </div>
              <div className="flex gap-3 w-full md:w-auto">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="px-6 py-3 bg-[var(--background-color)] border border-[var(--border-color)] rounded-xl focus:outline-none focus:border-[var(--primary-color)] transition-colors w-full md:w-80 text-[var(--text-primary)]"
                />
                <button className="px-8 py-3 bg-gradient-to-r from-[var(--gradient-1)] to-[var(--gradient-2)] text-white rounded-xl font-semibold hover:scale-105 transition-all duration-300 whitespace-nowrap">
                  Subscribe
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-[var(--border-color)] pt-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-[var(--text-secondary)] text-sm">
                © {currentYear} MediCare HMS. All rights reserved. Made with ❤️ for better healthcare.
              </p>
              <div className="flex gap-6 text-sm">
                <a href="#" className="text-[var(--text-secondary)] hover:text-[var(--primary-color)] transition-colors">Terms</a>
                <a href="#" className="text-[var(--text-secondary)] hover:text-[var(--primary-color)] transition-colors">Privacy</a>
                <a href="#" className="text-[var(--text-secondary)] hover:text-[var(--primary-color)] transition-colors">Cookies</a>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-br from-indigo-500/10 to-transparent rounded-full blur-3xl -z-10"></div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-purple-500/10 to-transparent rounded-full blur-3xl -z-10"></div>
      </footer>
    );
  } catch (error) {
    console.error('Footer component error:', error);
    return null;
  }
}