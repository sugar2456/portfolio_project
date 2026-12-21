function SkillCard({ title, skills }) {
  return (
    <div className="skill-group">
      <h3>{title}</h3>
      <table className="skill-table" aria-label={title + 'の経験月数'}>
        <thead>
          <tr>
            <th scope="col">項目</th>
            <th scope="col">経験月数</th>
          </tr>
        </thead>
        <tbody>
          {skills.map(skill => (
            <tr key={skill.name}>
              <th scope="row">{skill.name}</th>
              <td>{skill.month}か月</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default SkillCard;
