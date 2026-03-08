import React from 'react';
import Hero1 from '../components/Hero1';
import Hero2 from '../components/Hero';
import Services from '../components/Services';
import Process from '../components/Process';
import Stats from '../components/Stats';
import Portfolio from '../components/Portfolio';
import Founder from '../components/Founder';
import About from '../components/About';
import Team from '../components/Team';
import BlogSection from '../components/BlogSection';
import OngoingProjects from '../components/OngoingProjects';

const Home = () => {
    return (
        <main>
            <Hero1 />
            <Hero2 />
            <Portfolio />
            <OngoingProjects />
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
