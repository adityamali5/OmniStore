const currentYear = new Date().getFullYear()
function Footer() {
  return (
    <footer className="footer">
      <h2 className="footer-logo">
        Omni<span>Store</span>
      </h2>

      <p>Everyday essentials, thoughtfully curated.</p>

      <div className="footer-bottom">
        © {currentYear} OmniStore.
        All rights reserved.
      </div>
    </footer>
  )
}

export default Footer