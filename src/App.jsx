import Hero from './components/Hero.jsx';
import Marquee from './components/Marquee.jsx';
import Services from './components/Services.jsx';
import AiVideo from './components/AiVideo.jsx';
import Network from './components/Network.jsx';
import Process from './components/Process.jsx';
import Testimonials from './components/Testimonials.jsx';
import Faq from './components/Faq.jsx';
import Enquiry from './components/Enquiry.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <div id="top">
      <Hero />
      <Marquee />
      <Services />
      <AiVideo />
      <Network />
      <Process />
      {/* <Testimonials /> */}
      <Faq />
      <Enquiry />
      <Footer />
    </div>
  );
}