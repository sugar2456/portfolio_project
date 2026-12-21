function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="page footer-content">
        <p>© {currentYear} Satoru Ogawa</p>
        <a className="text-link" href="https://github.com/sugar2456">GitHub</a>
      </div>
    </footer>
  );
}

export default Footer;
