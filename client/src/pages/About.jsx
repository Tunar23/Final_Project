import Aos from "aos";
import CarBrandSlider from "../components/Carusel";
import FeaturesHighlight from "../components/FeaturesHighlight";
import QualityForClient from "../components/QualityForClient";
import StatsSection from "../components/StatsUp";
import "../Css/Responsive/about.css";

function About() {
  Aos.init({
    duration: 1500,
    once: true,
  });
  return (
    <div>
      <div className="banner flex justify-center items-center">
        <h2>About Us</h2>
      </div>
      <div className="about container my-[55px]">
        <div className="row flex gap-[25px]">
          <div className="col-lg-6 about-ctn" data-aos="fade-right">
            <h2>
              We offer customers a wide range of{" "}
              <span className="text-green-500 font-semibold">
                commercial cars
              </span>{" "}
              and{" "}
              <span className="text-green-500 font-semibold">luxury cars</span>{" "}
              for any occasion.
            </h2>
          </div>
          <div className="col-lg-6 about-ctn" data-aos="fade-left">
            <p>
              At Rentaly, we are dedicated to providing exceptional car rental
              services to our valued customers. With a commitment to quality,
              convenience, and customer satisfaction, we strive to make every
              rental experience a seamless and enjoyable one. We understand that
              every customer has unique needs and preferences when it comes to
              renting a car. That's why we maintain a diverse fleet of
              well-maintained vehicles to cater to various requirements. From
              compact cars for solo travelers to spacious SUVs for families, we
              have a wide range of options to choose from.
            </p>
          </div>
        </div>
      </div>
      <div className="mt-[10%]">
        <FeaturesHighlight />
      </div>
      <div>
        <QualityForClient />
      </div>
      <div className="mt-[7%]">
        <StatsSection />
      </div>
      <div>
        <CarBrandSlider />
      </div>
    </div>
  );
}

export default About;
