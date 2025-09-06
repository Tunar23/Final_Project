import TestA from "../assets/testimonials-1.jpg";
import TestB from "../assets/testimonials-2.jpg";
import TestC from "../assets/testimonials-3.jpg";
import { FaStar } from "react-icons/fa";
import { FaStarHalf } from "react-icons/fa";
import "../Css/Responsive/test.css";
import { useEffect } from "react";
import Aos from "aos";

function Testimonials() {
  useEffect(() => {
    Aos.init({
      duration: 1500,
      once: true,
    });
  }, []);

  return (
    <div className="test container my-[5%]" data-aos="zoom-in">
      <div className="row test-content flex justify-around items-center gap-[15px]">
        <div className="col-lg-4 test-ctn">
          <div className="test-img">
            <img src={TestA} alt="User" />
          </div>
          <div className="test-txt">
            <h4>Excellent Service!</h4>
            <p>
              I have been using Rentaly for my Car Rental needs for over 5 years
              now. I have never had any problems with their service. Their
              customer support is always responsive and helpful. I would
              recommend Rentaly.
            </p>
          </div>
          <div className="icons flex items-center justify-center gap-[5px] text-[20px] m-2 text-yellow-500">
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStarHalf />
          </div>
          <div className="bottom">
            <p>Stepanie Hutchkiss</p>
          </div>
        </div>
        <div className="col-lg-4 test-ctn">
          <div className="test-img">
            <img src={TestB} alt="User" />
          </div>
          <div className="test-txt">
            <h4>Excellent Service!</h4>
            <p>
              We have been using Rentaly for our trips needs for several years
              now and have always been happy with their service. Their customer
              support is Excellent Service! and they are always available to
              help with any issues we have.
            </p>
          </div>
          <div className="icons flex items-center justify-center gap-[5px] text-[20px] m-2 text-yellow-500">
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStarHalf />
          </div>
          <div className="bottom">
            <p>Jovan Reels</p>
          </div>
        </div>
        <div className="col-lg-4 test-ctn">
          <div className="test-img">
            <img src={TestC} alt="User" />
          </div>
          <div className="test-txt">
            <h4>Excellent Service!</h4>
            <p>
              Endorsed by industry experts, Rentaly is the Car Rental solution
              you can trust. With years of experience in the field, we provide
              fast, reliable and secure Car Rental services.Endorsed by industry
              experts, Rentaly is the Car Rental.
            </p>
          </div>
          <div className="icons flex items-center justify-center gap-[5px] text-[20px] m-2 text-yellow-500">
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStarHalf />
          </div>
          <div className="bottom">
            <p>Kanesha Keyton</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Testimonials;
