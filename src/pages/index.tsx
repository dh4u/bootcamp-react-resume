import dynamic from 'next/dynamic';
import {FC, memo} from 'react';

import Page from '../components/Layout/Page';
import About from '../components/Sections/About';
import Contact from '../components/Sections/Contact';
import Footer from '../components/Sections/Footer';
import Hero from '../components/Sections/Hero';
import Resume from '../components/Sections/Resume';
// import Testimonials from '../components/Sections/Testimonials';
import TypedPortfolio from '../components/Sections/TypedPortfolio';
import {homePageMeta} from '../data/data';

// eslint-disable-next-line react-memo/require-memo
const Header = dynamic(() => import('../components/Sections/Header'), {
  ssr: false,
});

const Home: FC = memo(() => {
  const {title, description} = homePageMeta;
  return (
    <Page description={description} title={title}>
      <a
        className="fixed left-3 top-3 z-[70] -translate-y-24 rounded bg-white px-4 py-3 font-semibold text-neutral-900 shadow-lg focus:translate-y-0"
        href="#main">
        Skip to main content
      </a>
      <Header />
      <main className="focus:outline-none" id="main" tabIndex={-1}>
        <Hero />
        <About />
        <TypedPortfolio />
        <Resume />
        {/* <Testimonials /> */}
        <Contact />
      </main>
      <Footer />
    </Page>
  );
});

export default Home;
