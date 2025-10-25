import React from "react";
import Navbar from "../Components/Navbar";
import { Outlet } from "react-router";
import Footer from "../Components/footer";
import Hero from "../Components/Hero";
import TopRated from "../Components/TopRated";
import CareTips from "../Components/CareTips";
import Experts from "../Components/Experts";
import ExtraSection from "../Components/ExtraSection";

const HomeLayout = () => {
  return (
    <div>
      <nav>
        <Navbar></Navbar>
      </nav>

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



        <section>
            <Outlet></Outlet>
        </section>
      </main>
      <footer>
        <Footer></Footer>
      </footer>
    </div>
  );
};

export default HomeLayout;
