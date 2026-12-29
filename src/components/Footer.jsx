import { Link } from 'react-router-dom'

const currentYear = new Date().getFullYear()

export default function Footer() {
  return <footer className="site-footer"><div className="footer-inner page-shell"><Link className="brand footer-brand" to="/"><span>forma<span className="brand-period">.</span></span></Link><span>Find a little good in every day.</span><span>© {currentYear} Forma Goods</span></div></footer>
}
