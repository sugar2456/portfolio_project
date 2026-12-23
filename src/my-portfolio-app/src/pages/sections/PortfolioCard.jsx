function PortfolioCard({ title, image, description, platform, repository }) {
  return (
    <article className="project">
      <div>
        <h3>{title}</h3>
        <p>{description}</p>
        <p className="project-platform">{platform}</p>
        <div className="project-links">
          <a className="text-link" href={repository}>ソースコード</a>
          <a className="text-link" href={repository + '/wiki'}>使い方・ダウンロード</a>
        </div>
      </div>
      <img src={image} alt="" className="project-icon" width="256" height="256" loading="lazy" />
    </article>
  );
}

export default PortfolioCard;
