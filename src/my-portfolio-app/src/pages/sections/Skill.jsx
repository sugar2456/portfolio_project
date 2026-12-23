import SkillCard from './SkillCard';

const groups = [
  {
    title: '言語',
    skills: [
      { name: 'C#', month: 43 },
      { name: 'PHP', month: 19 },
      { name: 'Java', month: 10 },
      { name: 'JavaScript', month: 7 },
    ],
  },
  {
    title: 'フレームワーク',
    skills: [
      { name: 'ASP.NET', month: 36 },
      { name: 'Laravel', month: 18 },
      { name: 'Unity', month: 6 },
      { name: 'Vue.js', month: 4 },
      { name: 'Spring Boot', month: 4 },
    ],
  },
  {
    title: '開発フェーズ',
    skills: [
      { name: 'テスト', month: 29 },
      { name: 'コーディング', month: 28 },
      { name: 'バグ対応', month: 12 },
      { name: '設計', month: 10 },
    ],
  },
  {
    title: 'プラットフォーム',
    skills: [
      { name: 'フロントエンド', month: 50 },
      { name: 'バックエンド', month: 18 },
      { name: 'モバイル', month: 12 },
      { name: 'インフラ', month: 2 },
    ],
  },
];

function Skill() {
  return (
    <section id="skill" className="section" aria-labelledby="skills-title">
      <h2 id="skills-title" className="section-title">経験スキル</h2>
      <div className="section-content skills-grid">
        {groups.map(group => (
          <SkillCard key={group.title} title={group.title} skills={group.skills} />
        ))}
      </div>
    </section>
  );
}

export default Skill;
