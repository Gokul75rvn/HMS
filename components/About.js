function About() {
  const [activeTestimonial, setActiveTestimonial] = React.useState(0);

  const testimonials = [
    {
      name: 'Dr. Sarah Johnson',
      role: 'Chief Medical Officer',
      image: '👩‍⚕️',
      quote: 'This system has revolutionized how we manage patient care. The efficiency gains are remarkable!',
      rating: 5
    },
    {
      name: 'Michael Chen',
      role: 'Hospital Administrator',
      image: '👨‍💼',
      quote: 'Best investment we\'ve made. ROI was visible within the first quarter of implementation.',
      rating: 5
    },
    {
      name: 'Emily Rodriguez',
      role: 'Head Nurse',
      image: '👩‍⚕️',
      quote: 'The intuitive interface makes daily operations smooth. Our staff adapted quickly and love it.',
      rating: 5
    }
  ];

  const stats = [
    { value: '99.9%', label: 'System Uptime', icon: 'shield-check' },
    { value: '24/7', label: 'Support Available', icon: 'headphones' },
    { value: '500+', label: 'Hospitals Trust Us', icon: 'building-2' },
    { value: '2M+', label: 'Patients Managed', icon: 'users' }
  ];

  React.useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  try {
    return (
      <section id="about" className="py-32 relative overflow-hidden" data-name="about" data-file="components/About.js">
        {/* Background */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          {/* Stats Section */}
          <div className="mb-32">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 glass-morphism px-6 py-3 rounded-full mb-6">
                <span className="icon-bar-chart text-green-400"></span>
                <span className="text-sm font-semibold text-[var(--text-secondary)]">Trusted by Thousands</span>
              </div>
              <h2 className="text-5xl md:text-6xl font-black mb-6">
                <span className="text-[var(--text-primary)]">Numbers That</span>
                <br />
                <span className="gradient-text">Speak For Themselves</span>
              </h2>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
              {stats.map((stat, index) => (
                <div 
                  key={index}
                  className="glass-morphism rounded-2xl p-8 text-center hover:scale-110 transition-all duration-500 group"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className={`w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center group-hover:rotate-12 transition-transform duration-500`}>
                    <span className={`icon-${stat.icon} text-2xl text-white`}></span>
                  </div>
                  <div className="text-4xl font-black gradient-text mb-2">{stat.value}</div>
                  <div className="text-sm text-[var(--text-secondary)]">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Testimonials Section */}
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 glass-morphism px-6 py-3 rounded-full mb-6">
                <span className="icon-message-circle text-blue-400"></span>
                <span className="text-sm font-semibold text-[var(--text-secondary)]">What Our Clients Say</span>
              </div>
              <h2 className="text-5xl md:text-6xl font-black mb-6">
                <span className="gradient-text">Loved By Healthcare</span>
                <br />
                <span className="text-[var(--text-primary)]">Professionals</span>
              </h2>
            </div>

            {/* Testimonial Carousel */}
            <div className="relative">
              <div className="card p-12">
                <div className="flex flex-col items-center text-center">
                  {/* Avatar */}
                  <div className="w-24 h-24 bg-gradient-to-br from-indigo-500 to-pink-500 rounded-full flex items-center justify-center text-5xl mb-6 animate-pulse-glow">
                    {testimonials[activeTestimonial].image}
                  </div>

                  {/* Stars */}
                  <div className="flex gap-2 mb-6">
                    {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
                      <span key={i} className="icon-star text-yellow-400 text-xl"></span>
                    ))}
                  </div>

                  {/* Quote */}
                  <blockquote className="text-2xl font-medium text-[var(--text-primary)] mb-6 leading-relaxed max-w-3xl">
                    "{testimonials[activeTestimonial].quote}"
                  </blockquote>

                  {/* Author */}
                  <div>
                    <div className="text-xl font-bold gradient-text mb-1">
                      {testimonials[activeTestimonial].name}
                    </div>
                    <div className="text-[var(--text-secondary)]">
                      {testimonials[activeTestimonial].role}
                    </div>
                  </div>
                </div>
              </div>

              {/* Navigation Dots */}
              <div className="flex justify-center gap-3 mt-8">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveTestimonial(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      activeTestimonial === index 
                        ? 'w-12 bg-gradient-to-r from-indigo-500 to-purple-500' 
                        : 'bg-[var(--border-color)] hover:bg-[var(--text-secondary)]'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="mt-32 text-center">
            <div className="glass-morphism rounded-3xl p-16 max-w-4xl mx-auto relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-pink-500/10"></div>
              <div className="relative z-10">
                <h2 className="text-4xl md:text-5xl font-black mb-6">
                  <span className="gradient-text">Ready to Transform</span>
                  <br />
                  <span className="text-[var(--text-primary)]">Your Healthcare Facility?</span>
                </h2>
                <p className="text-xl text-[var(--text-secondary)] mb-10 max-w-2xl mx-auto">
                  Join thousands of healthcare professionals who trust MediCare HMS
                </p>
                <div className="flex flex-wrap justify-center gap-6">
                  <a href="register.html" className="btn-primary group">
                    Start Free Trial
                    <span className="inline-block ml-2 group-hover:translate-x-2 transition-transform">→</span>
                  </a>
                  <a href="login.html" className="btn-secondary">
                    Schedule Demo
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('About component error:', error);
    return null;
  }
}
