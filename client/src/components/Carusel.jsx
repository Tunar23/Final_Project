import Marquee from "react-fast-marquee";
import toyota from "../assets/toyota_logo.png";
import bmw from "../assets/bmw_logo.png";
import mercedes from "../assets/mercedes_logo.png";
import audi from "../assets/audi_logo.png";
import ford from "../assets/ford_logo.png";
import vw from "../assets/vw_logo.png";
import honda from "../assets/honda_logo.png";
import lexus from "../assets/lexus_logo.png";

export function CarBrandSlider() {
  const brands = [toyota, bmw, mercedes, audi, ford, vw, honda, lexus];

  return (
    <div className="bg-[#181818] py-8 overflow-hidden">
      <Marquee
        gradient={false}
        speed={40}
        pauseOnHover={true}
        direction="right"
        loop={0}
        className="flex items-center"
      >
        {brands.map((logo, index) => (
          <div key={index} className="flex items-center">
            <img
              src={logo}
              alt="Car brand logo"
              className="
            object-contain mx-4
            h-12 w-auto
            sm:h-14 md:h-16 lg:h-20
          "
              style={{
                maxWidth: "100px",
                filter:
                  "invert(60%) sepia(95%) saturate(6000%) hue-rotate(90deg)",
              }}
              loading="lazy"
            />
            <div
              className="
            bg-[#00ff00]
            h-[2px]
            w-8 sm:w-12 md:w-16 lg:w-20
          "
            ></div>
          </div>
        ))}
      </Marquee>
    </div>
  );
}

export default CarBrandSlider;
