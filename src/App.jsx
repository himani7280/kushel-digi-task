// App.jsx
import React from 'react';
// import Navbar from './components/Navbar';
import Hero from './component/Hero';
import AboutUs from './component/AboutUs';
import Services from './component/Services';
import Platforms from './component/Platforms';
import WorkingProcess from './component/WorkingProcess';
import FAQ from './component/FAQ';
import Consultation from './component/Consultation';
import Contact from './component/Contact';
import Footer from './component/Footer';
import Navbar from './component/Navbar';
import Portfolio from './component/Portfolio';
import Testimonials from './component/Testimonials';
import Client from './component/Client';

function App() {
  return (
    <div className="mx-auto overflow-hidden scroll-smooth">
      <Navbar />
      <Hero />
      <AboutUs />
      <Services />
      <Platforms />
      <WorkingProcess />
      <Portfolio/>
      <Testimonials/>
      <Client/>
      <FAQ />
      <Consultation />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;

// import React from 'react'
// import PlaceContex from './component/PlaceContex'
// import Home from './component/Home'
// import About from './component/About'

// const App = () => {
//   return (
//     <div>
//       <PlaceContex>
//         <Home/>
//         <About/>
//       </PlaceContex>
//     </div>
//   )
// }

// export default App