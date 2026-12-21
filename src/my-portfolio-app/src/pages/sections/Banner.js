function Banner() {
  return (
    <section id="top" className="intro" aria-labelledby="site-title">
      <p className="intro-role">Software Engineer</p>
      <h1 id="site-title">Satoru Ogawa</h1>
      <p id="about-site" className="intro-copy">
        金融システムの開発を経て、医療系のWebサービス開発に携わってきました。
        ウェアラブルデバイスで記録した生体データの活用にも関心があります。
      </p>
      <div className="intro-links">
        <a className="text-link" href="https://github.com/sugar2456">GitHub</a>
        <p className="intro-note">掲載経歴：2024年10月まで</p>
      </div>
    </section>
  );
}

export default Banner;
