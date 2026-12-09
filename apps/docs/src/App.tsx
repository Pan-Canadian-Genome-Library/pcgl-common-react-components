import Footer from './components/Footer';
import heroImg from './assets/hero.png';
import reactLogo from './assets/react.svg';
import viteLogo from './assets/vite.svg';
import { AnnouncementBanner } from '@repo/announcements';
import './App.css';

function App() {
  return (
    <>
      <AnnouncementBanner
        locale="en"
        translator={(s: string) => s}
        repoUrl="https://api.github.com/repos/Pan-Canadian-Genome-Library/pcgl-common-react-components/issues"
      />
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Get started</h1>
          <p>
            Edit <code>src/App.tsx</code> and save to test <code>HMR</code>
          </p>
        </div>
      </section>

      <div className="ticks"></div>

      <section id="footer-example">
        <Footer />
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  );
}

export default App;
