import Banner from './sections/Banner';
import Profile from './sections/Profile';
import Skill from './sections/Skill';
import ThinkingForJob from './sections/ThinkingForJob';
import Portfolio from './sections/Portfolio';

function Content() {
  return (
    <main id="main-content" className="page">
      <Banner />
      <Profile />
      <Skill />
      <Portfolio />
      <ThinkingForJob />
    </main>
  );
}

export default Content;
