import Header from './Header';
import Content from './Content';
import Footer from './Footer';

function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">本文へ移動</a>
      <Header />
      <Content />
      <Footer />
    </>
  );
}

export default Home;
