
import { Github, Linkedin, Mail } from 'lucide-react'

function Sidebar() {
  const navigation = [
    { name: 'Start', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Work', href: '#projects' },
    { name: 'Journal', href: '#journal' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <aside className="sidebar">

      {/* Logo */}
      <a href="#home" className="sidebar-logo">
        VM.
      </a>

      {/* Navigation */}
      <nav className="sidebar-nav">
        {navigation.map((item) => (
          <a
            key={item.name}
            href={item.href}
            className="nav-link"
          >
            {item.name}
          </a>
        ))}
      </nav>

      {/* Social Links */}
      <div className="sidebar-socials">
        <a href="https://github.com/" target="_blank" rel="noreferrer"
          aria-label="GitHub">
          <Github size={19} />
        </a>

        <a href="https://linkedin.com/" target="_blank" rel="noreferrer"
          aria-label="LinkedIn">
          <Linkedin size={19} />
        </a>

        <a href="mailto:vishalmahour3878@gmail.com"
          aria-label="Email">
          <Mail size={19} />
        </a>
      </div>

    </aside>
  )
}

export default Sidebar
