import React from 'react';
import IntroPreloader from '../components/IntroPreloader';
import Hero from '../components/Hero';
import Services from '../components/Services';
import Process from '../components/Process';
import Stats from '../components/Stats';
import Portfolio from '../components/Portfolio';
import Founder from '../components/Founder';
import About from '../components/About';
import Team from '../components/Team';
import BlogSection from '../components/BlogSection';

const Home = () => {
    return (
        <main>
            <IntroPreloader />
            <Hero />
            <Portfolio />
            <About />
            <Services />
            <Founder />
            <Team />
            <Process />
            <Stats />
            <BlogSection />
        </main>
    );
};
export default Home;
