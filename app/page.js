export default function Page() {
  const [activeTab, setActiveTab] = useState('all');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const projects = [
    { title: 'E-Commerce Platform', category: 'web', description: 'Modern shopping experience with React and Node.js' },
    { title: 'Mobile Banking App', category: 'mobile', description: 'Secure and intuitive financial management app' },
    { title: 'AI Dashboard', category: 'web', description: 'Data visualization and analytics platform' },
    { title: 'Social Media App', category: 'mobile', description: 'Connect and share with friends worldwide' },
    { title: 'Portfolio CMS', category: 'web', description: 'Dynamic content management system' },
    { title: 'Fitness Tracker', category: 'mobile', description: 'Track workouts and achieve goals' }
  ];

  const skills = [
    { name: 'React', level: 90 },
    { name: 'Next.js', level: 85 },
    { name: 'TypeScript', level: 80 },
    { name: 'Node.js', level: 75 },
    { name: 'Python', level: 70 },
    { name: 'UI/UX Design', level: 85 }
  ];

  const filteredProjects = activeTab === 'all' 
    ? projects 
    : projects.filter(p => p.category === activeTab);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! I\'ll get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId).scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <div style={styles.container}>
      {/* Navigation */}
      <nav style={styles.nav}>
        <div style={styles.navContainer}>
          <div style={styles.logo}>Generated App</div>
          <div style={styles.navLinks}>
            {['home', 'about', 'skills', 'projects', 'contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                style={styles.navLink}
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </button>
            ))}
          </div>
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            style={styles.menuToggle}
          >
            <span style={styles.menuIcon}>☰</span>
          </button>
        </div>
        {isMenuOpen && (
          <div style={styles.mobileMenu}>
            {['home', 'about', 'skills', 'projects', 'contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                style={styles.mobileNavLink}
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" style={styles.hero}>
        <div style={styles.heroContent}>
          <h1 style={styles.heroTitle}>Welcome to Generated App</h1>
          <p style={styles.heroSubtitle}>Crafting Digital Experiences with Passion</p>
          <div style={styles.heroButtons}>
            <button onClick={() => scrollToSection('projects')} style={styles.primaryButton}>
              View Projects
            </button>
            <button onClick={() => scrollToSection('contact')} style={styles.secondaryButton}>
              Get In Touch
            </button>
          </div>
        </div>
        <div style={styles.heroAnimation}>
          <div style={styles.floatingElement}></div>
          <div style={styles.floatingElement2}></div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" style={styles.section}>
        <div style={styles.container}>
          <h2 style={styles.sectionTitle}>About Me</h2>
          <div style={styles.aboutContent}>
            <div style={styles.aboutText}>
              <p style={styles.paragraph}>
                Welcome to Generated App! I'm a passionate full-stack developer with a keen eye for design and a love for creating seamless digital experiences. With expertise in modern web technologies, I transform ideas into powerful, user-friendly applications.
              </p>
              <p style={styles.paragraph}>
                My journey in tech began with a curiosity about how things work on the web, and has evolved into a career dedicated to building innovative solutions. I believe in writing clean, maintainable code and creating interfaces that delight users.
              </p>
              <div style={styles.stats}>
                <div style={styles.stat}>
                  <div style={styles.statNumber}>50+</div>
                  <div style={styles.statLabel}>Projects Completed</div>
                </div>
                <div style={styles.stat}>
                  <div style={styles.statNumber}>5+</div>
                  <div style={styles.statLabel}>Years Experience</div>
                </div>
                <div style={styles.stat}>
                  <div style={styles.statNumber}>100%</div>
                  <div style={styles.statLabel}>Client Satisfaction</div>
                </div>
              </div>
            </div>
            <div style={styles.aboutImage}>
              <div style={styles.imagePlaceholder}>
                <span style={styles.imageIcon}>👨‍💻</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" style={styles.sectionAlt}>
        <div style={styles.container}>
          <h2 style={styles.sectionTitle}>Skills & Expertise</h2>
          <div style={styles.skillsGrid}>
            {skills.map((skill, index) => (
              <div key={index} style={styles.skillCard}>
                <div style={styles.skillHeader}>
                  <span style={styles.skillName}>{skill.name}</span>
                  <span style={styles.skillPercent}>{skill.level}%</span>
                </div>
                <div style={styles.skillBar}>
                  <div 
                    style={{
                      ...styles.skillProgress,
                      width: `${skill.level}%`
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" style={styles.section}>
        <div style={styles.container}>
          <h2 style={styles.sectionTitle}>Featured Projects</h2>
          <div style={styles.tabContainer}>
            {['all', 'web', 'mobile'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  ...styles.tab,
                  ...(activeTab === tab ? styles.activeTab : {})
                }}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
          <div style={styles.projectsGrid}>
            {filteredProjects.map((project, index) => (
              <div key={index} style={styles.projectCard}>
                <div style={styles.projectImage}>
                  <span style={styles.projectIcon}>
                    {project.category === 'web' ? '🌐' : '📱'}
                  </span>
                </div>
                <div style={styles.projectContent}>
                  <h3 style={styles.projectTitle}>{project.title}</h3>
                  <p style={styles.projectDescription}>{project.description}</p>
                  <button style={styles.projectButton}>View Details →</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" style={styles.sectionAlt}>
        <div style={styles.container}>
          <h2 style={styles.sectionTitle}>Get In Touch</h2>
          <div style={styles.contactContent}>
            <div style={styles.contactInfo}>
              <h3 style={styles.contactTitle}>Let's Work Together</h3>
              <p style={styles.contactText}>
                Have a project in mind? I'd love to hear about it. Send me a message and let's create something amazing together.
              </p>
              <div style={styles.contactDetails}>
                <div style={styles.contactItem}>
                  <span style={styles.contactIcon}>📧</span>
                  <span>hello@generatedapp.com</span>
                </div>
                <div style={styles.contactItem}>
                  <span style={styles.contactIcon}>📱</span>
                  <span>+1 (555) 123-4567</span>
                </div>
                <div style={styles.contactItem}>
                  <span style={styles.contactIcon}>📍</span>
                  <span>San Francisco, CA</span>
                </div>
              </div>
            </div>
            <form onSubmit={handleSubmit} style={styles.contactForm}>
              <input
                type="text"
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                style={styles.input}
                required
              />
              <input
                type="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                style={styles.input}
                required
              />
              <textarea
                placeholder="Your Message"
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                style={styles.textarea}
                rows={5}
                required
              ></textarea>
              <button type="submit" style={styles.submitButton}>
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={styles.footer}>
        <div style={styles.container}>
          <div style={styles.footerContent}>
            <div style={styles.footerLogo}>Generated App</div>
            <p style={styles.footerText}>
              © 2024 Generated App. All rights reserved.
            </p>
            <div style={styles.socialLinks}>
              {['GitHub', 'LinkedIn', 'Twitter'].map((social) => (
                <button key={social} style={styles.socialLink}>
                  {social}
                </button>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

const styles = {
  container: {
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    lineHeight: 1.6,
    color: '#333',
    backgroundColor: '#fff',
  },
  nav: {
    position: 'fixed',
    top: 0,
    width: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    backdropFilter: 'blur(10px)',
    boxShadow: '0 2px 20px rgba(0,0,0,0.1)',
    zIndex: 1000,
  },
  navContainer: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '1rem 2rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  },
  navLinks: {
    display: 'flex',
    gap: '2rem',
    '@media (max-width: 768px)': {
      display: 'none',
    },
  },
  navLink: {
    background: 'none',
    border: 'none',
    fontSize: '1rem',
    cursor: 'pointer',
    color: '#555',
    transition: 'color 0.3s ease',
    '&:hover': {
      color: '#667eea',
    },
  },
  menuToggle: {
    display: 'none',
    background: 'none',
    border: 'none',
    fontSize: '1.5rem',
    cursor: 'pointer',
    '@media (max-width: 768px)': {
      display: 'block',
    },
  },
  menuIcon: {
    fontSize: '1.5rem',
  },
  mobileMenu: {
    display: 'none',
    '@media (max-width: 768px)': {
      display: 'block',
      backgroundColor: 'white',
      padding: '1rem',
      boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
    },
  },
  mobileNavLink: {
    display: 'block',
    width: '100%',
    textAlign: 'left',
    padding: '0.75rem',
    background: 'none',
    border: 'none',
    fontSize: '1rem',
    cursor: 'pointer',
    color: '#555',
    transition: 'background 0.3s ease',
    '&:hover': {
      backgroundColor: '#f5f5f5',
    },
  },
  hero: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    position: 'relative',
    overflow: 'hidden',
    paddingTop: '80px',
  },
  heroContent: {
    textAlign: 'center',
    color: 'white',
    zIndex: 2,
    padding: '2rem',
  },
  heroTitle: {
    fontSize: '3.5rem',
    fontWeight: 'bold',
    marginBottom: '1rem',
    animation: 'fadeInUp 1s ease',
  },
  heroSubtitle: {
    fontSize: '1.5rem',
    marginBottom: '2rem',
    opacity: 0.9,
    animation: 'fadeInUp 1s ease 0.2s',
    animationFillMode: 'both',
  },
  heroButtons: {
    display: 'flex',
    gap: '1rem',
    justifyContent: 'center',
    flexWrap: 'wrap',
    animation: 'fadeInUp 1s ease 0.4s',
    animationFillMode: 'both',
  },
  primaryButton: {
    padding: '1rem 2rem',
    fontSize: '1.1rem',
    backgroundColor: 'white',
    color: '#667eea',
    border: 'none',
    borderRadius: '50px',
    cursor: 'pointer',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    fontWeight: '600',
    '&:hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
    },
  },
  secondaryButton: {
    padding: '1rem 2rem',
    fontSize: '1.1rem',
    backgroundColor: 'transparent',
    color: 'white',
    border: '2px solid white',
    borderRadius: '50px',
    cursor: 'pointer',
    transition: 'background 0.3s ease, transform 0.3s ease',
    fontWeight: '600',
    '&:hover': {
      backgroundColor: 'white',
      color: '#667eea',
      transform: 'translateY(-2px)',
    },
  },
  heroAnimation: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    top: 0,
    left: 0,
    zIndex: 1,
  },
  floatingElement: {
    position: 'absolute',
    width: '100px',
    height: '100px',
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: '50%',
    top: '20%',
    left: '10%',
    animation: 'float 6s ease-in-out infinite',
  },
  floatingElement2: {
    position: 'absolute',
    width: '150px',
    height: '150px',
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: '50%',
    bottom: '20%',
    right: '10%',
    animation: 'float 8s ease-in-out infinite reverse',
  },
  section: {
    padding: '5rem 2rem',
    backgroundColor: '#f8f9fa',
  },
  sectionAlt: {
    padding: '5rem 2rem',
    backgroundColor: 'white',
  },
  sectionTitle: {
    fontSize: '2.5rem',
    textAlign: 'center',
    marginBottom: '3rem',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  },
  aboutContent: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: '2fr 1fr',
    gap: '3rem',
    alignItems: 'center',
    '@media (max-width: 768px)': {
      gridTemplateColumns: '1fr',
      textAlign: 'center',
    },
  },
  aboutText: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  paragraph: {
    fontSize: '1.1rem',
    lineHeight: 1.8,
    color: '#555',
  },
  stats: {
    display: 'flex',
    gap: '2rem',
    justifyContent: 'center',
    '@media (max-width: 768px)': {
      flexDirection: 'column',
      alignItems: 'center',
    },
  },
  stat: {
    textAlign: 'center',
  },
  statNumber: {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  },
  statLabel: {
    fontSize: '0.9rem',
    color: '#777',
    marginTop: '0.5rem',
  },
  aboutImage: {
    display: 'flex',
    justifyContent: 'center',
  },
  imagePlaceholder: {
    width: '250px',
    height: '250px',
    borderRadius: '20px',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 20px 40px rgba(102, 126, 234, 0.3)',
  },
  imageIcon: {
    fontSize: '5rem',
  },
  skillsGrid: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '2rem',
  },
  skillCard: {
    backgroundColor: '#f8f9fa',
    padding: '1.5rem',
    borderRadius: '15px',
    boxShadow: '0 5px 20px rgba(0,0,0,0.1)',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    '&:hover': {
      transform: 'translateY(-5px)',
      boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
    },
  },
  skillHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '1rem',
  },
  skillName: {
    fontSize: '1.1rem',
    fontWeight: '600',
    color: '#333',
  },
  skillPercent: {
    fontSize: '0.9rem',
    color: '#667eea',
    fontWeight: '600',
  },
  skillBar: {
    width: '100%',
    height: '8px',
    backgroundColor: '#e0e0e0',
    borderRadius: '10px',
    overflow: 'hidden',
  },
  skillProgress: {
    height: '100%',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    borderRadius: '10px',
    transition: 'width 1s ease',
  },
  tabContainer: {
    display: 'flex',
    justifyContent: 'center',
    gap: '1rem',
    marginBottom: '3rem',
  },
  tab: {
    padding: '0.75rem 2rem',
    background: 'none',
    border: '2px solid #e0e0e0',
    borderRadius: '50px',
    cursor: 'pointer',
    fontSize: '1rem',
    transition: 'all 0.3s ease',
    color: '#666',
  },
  activeTab: {
    backgroundColor: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    borderColor: 'transparent',
  },
  projectsGrid: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
    gap: '2rem',
  },
  projectCard: {
    backgroundColor: 'white',
    borderRadius: '15px',
    overflow: 'hidden',
    boxShadow: '0 5px 20px rgba(0,0,0,0.1)',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    '&:hover': {
      transform: 'translateY(-5px)',
      boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
    },
  },
  projectImage: {
    height: '200px',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  projectIcon: {
    fontSize: '3rem',
  },
  projectContent: {
    padding: '1.5rem',
  },
  projectTitle: {
    fontSize: '1.3rem',
    marginBottom: '0.5rem',
    color: '#333',
  },
  projectDescription: {
    color: '#666',
    marginBottom: '1rem',
    lineHeight: 1.6,
  },
  projectButton: {
    background: 'none',
    border: 'none',
    color: '#667eea',
    fontSize: '1rem',
    cursor: 'pointer',
    fontWeight: '600',
    transition: 'color 0.3s ease',
    '&:hover': {
      color: '#764ba2',
    },
  },
  contactContent: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '3rem',
    '@media (max-width: 768px)': {
      gridTemplateColumns: '1fr',
    },
  },
  contactInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  contactTitle: {
    fontSize: '2rem',
    color: '#333',
  },
  contactText: {
    fontSize: '1.1rem',
    color: '#666',
    lineHeight: 1.6,
  },
  contactDetails: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  contactItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    fontSize: '1rem',
    color: '#555',
  },
  contactIcon: {
    fontSize: '1.2rem',
  },
  contactForm: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  input: {
    padding: '1rem',
    border: '2px solid #e0e0e0',
    borderRadius: '10px',
    fontSize: '1rem',
    transition: 'border-color 0.3s ease',
    '&:focus': {
      outline: 'none',
      borderColor: '#667eea',
    },
  },
  textarea: {
    padding: '1rem',
    border: '2px solid #e0e0e0',
    borderRadius: '10px',
    fontSize: '1rem',
    resize: 'vertical',
    transition: 'border-color 0.3s ease',
    '&:focus': {
      outline: 'none',
      borderColor: '#667eea',
    },
  },
  submitButton: {
    padding: '1rem',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    border: 'none',
    borderRadius: '10px',
    fontSize: '1.1rem',
    cursor: 'pointer',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    fontWeight: '600',
    '&:hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 10px 30px rgba(102, 126, 234, 0.3)',
    },
  },
  footer: {
    backgroundColor: '#1a1a1a',
    color: 'white',
    padding: '3rem 2rem',
  },
  footerContent: {
    maxWidth: '1200px',
    margin: '0 auto',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  footerLogo: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  },
  footerText: {
    color: '#999',
  },
  socialLinks: {
    display: 'flex',
    gap: '1rem',
    justifyContent: 'center',
  },
  socialLink: {
    padding: '0.5rem 1rem',
    backgroundColor: 'rgba(255,255,255,0.1)',
    border: 'none',
    borderRadius: '20px',
    color: 'white',
    cursor: 'pointer',
    transition: 'background 0.3s ease',
    '&:hover': {
      backgroundColor: 'rgba(255,255,255,0.2)',
    },
  },
};