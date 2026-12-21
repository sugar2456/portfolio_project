function Profile() {
  return (
    <section id="profile" className="section" aria-labelledby="career-title">
      <h2 id="career-title" className="section-title">職務経歴</h2>
      <div className="section-content career-list">
        <article className="career-item">
          <p className="career-date">2018年〜</p>
          <div>
            <h3>SIer / 金融システム開発</h3>
            <p>
              薬科大学の生命科学部を卒業後、SIerに入社。金融業界のシステム開発を通じて、設計、コーディング、テスト、リリースまで一連の開発工程を経験しました。
            </p>
          </div>
        </article>
        <article className="career-item">
          <p className="career-date">その後</p>
          <div>
            <h3>医療系Webサービス開発</h3>
            <p>
              大学で学んだ製薬・医療の知識を活かしたいと思い、医療系のWebサービスを提供する会社へ転職しました。
              Web開発やインフラ構築に携わり、システムをゼロから立ち上げる経験を積みました。
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}

export default Profile;
