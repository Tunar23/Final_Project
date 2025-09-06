import { Link } from "react-router-dom";
import "../Css/Responsive/intro.css";
import VehicleFleet from "../components/VehicleFleet";
import QualityForClient from "../components/QualityForClient";
import FeaturesHighlight from "../components/FeaturesHighlight";
import { useEffect } from "react";
import Aos from "aos";
import Testimonials from "../components/Testimonials";
import StatsSection from "../components/StatsUp";
import CarBrandSlider from "../components/Carusel";

function Home() {
  useEffect(() => {
    Aos.init({
      duration: 1500,
      once: true,
    });
  }, []);
  return (
    <div>
      <section className="intro">
        <div className="text-area container col-lg-6">
          <div data-aos="fade-right">
            <h1>Explore the world with comfortable car</h1>
            <p>
              Embark on unforgettable adventures and discover the world in
              unparalleled comfort and style with our fleet of exceptionally
              comfortable cars.
            </p>
            <Link to="/book">
              <button className="ctn">Choose a Car</button>
            </Link>
          </div>
        </div>
      </section>
      <section>
        <VehicleFleet />
      </section>
      <section>
        <QualityForClient />
      </section>
      <section>
        <FeaturesHighlight />
      </section>
      <section>
        <Testimonials />
      </section>
      <section>
        <StatsSection />
      </section>
      <section>
      <CarBrandSlider />
      </section>
    </div>
  );
}

export default Home;
