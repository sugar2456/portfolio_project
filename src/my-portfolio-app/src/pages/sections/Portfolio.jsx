import PortfolioCard from './PortfolioCard';

function Portfolio() {
  return (
    <section id="portfolio" className="section" aria-labelledby="works-title">
      <h2 id="works-title" className="section-title">個人開発</h2>
      <div className="section-content">
        <PortfolioCard
          title="バイタルマーカー解析アプリ"
          image={import.meta.env.BASE_URL + 'images/vital_app_icon.png'}
          description="FitbitのWeb APIから生体データを取得し、グラフ化・解析するアプリです。"
          platform="macOS / Windows"
          repository="https://github.com/sugar2456/vital_data_viewer_app"
        />
      </div>
    </section>
  );
}

export default Portfolio;
