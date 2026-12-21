function Header() {
  return (
    <header className="site-header">
      <nav className="page site-nav" aria-label="メインナビゲーション">
        <a className="wordmark" href="#top">Satoru Ogawa</a>
        <ul>
          <li><a href="#profile">経歴</a></li>
          <li><a href="#skill">スキル</a></li>
          <li><a href="#portfolio">個人開発</a></li>
          <li><a href="#thinkingForJob">仕事について</a></li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
