import React from 'react';
import Footer from '../Components/footer';
import ExtraSection from '../Components/ExtraSection';
import Experts from '../Components/Experts';
import CareTips from '../Components/CareTips';
import TopRated from '../Components/TopRated';
import Hero from '../Components/Hero';
import Navbar from '../Components/Navbar';


const Home = () => {
    return (
        <div>
      

      <main>
        <section>
          <Hero></Hero>
        </section>
        <section>
          <TopRated></TopRated>
        </section>
        <section>
            <CareTips></CareTips>
        </section>
        <section>
            <Experts></Experts>
        </section>
        <section>
            <ExtraSection></ExtraSection>
        </section>
  
      </main>
      
    </div>
    );
};

export default Home;