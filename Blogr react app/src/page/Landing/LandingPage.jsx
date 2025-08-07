import React from 'react';

import  Header from '../../components/Header'
import HeroHeader from '../../components/HeroHeader'
import HeroPage1 from '../../components/HeroPage1';
import HeroPage2 from '../../components/HeroPage2';
import HeroPage3 from '../../components/HeroPage3';
 import Footer from '../../components/Footer';
const LandingPage = () => {
  return (
    <>
          <Header/>
        <HeroHeader/>
        <HeroPage1/>
        <HeroPage2/>
        <HeroPage3/>
        < Footer/>

    </>
  );
};

export default LandingPage;