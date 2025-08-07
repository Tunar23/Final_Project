import { Link } from "react-router-dom";
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from "react";
import VehicleFleet from "../components/VehicleFleet";


function Home() {

  useEffect (() =>{
   AOS.init({
   duration: 1000,
   once: true,
   });
  }, []);
  return (
    <div>
      <section className="intro relative">
        <div className="text-area container mt-[20px]">
          <div className="heading mb-[20px]" data-aos="fade-left">
            <h1 className="text-[52px] text-white tracking-[-2px] leading-[52px] font-medium w-[500px]">
              Explore the world with comfortable car
            </h1>
          </div>
          <div className="desc mb-[20px]" data-aos="fade-left">
            <p className="text-[18px] tracking-[0.1px] mt-[0px] font-normal w-[500px] text-[#ffffffbf]">
              Embark on unforgettable adventures and discover the world in
              unparalleled comfort and style with our fleet of exceptionally
              comfortable cars.
            </p>
          </div>
          <div>
            <button className="btn text-white font-medium" data-aos="fade-left">
              <Link to="/book">Choose a Car</Link>
            </button>
          </div>
        </div>
      </section>
      <section className="vehicle h-[1000px]">
        <VehicleFleet />
      </section>
    </div>
  );
}

export default Home;
