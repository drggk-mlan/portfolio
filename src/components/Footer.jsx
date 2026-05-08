import './Footer.css'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <p className="footer-text">&copy; {year} Alex Chen</p>
      </div>
    </footer>
  )
}
