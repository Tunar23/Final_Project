import { TfiCup } from "react-icons/tfi";
import { FaRoad } from "react-icons/fa6";
import { BsFillTagFill } from "react-icons/bs";
import { FaMapPin } from "react-icons/fa6";
import Aos from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import "../Css/Responsive/feature.css";

function FeaturesHighlight() {
  useEffect(() => {
    Aos.init({
      duration: 1500,
      once: true,
    });
  }, []);

  return (
    <div className="feature container" data-aos="flip-left">
      <div className="row">
        <div className="col-12">
          <h2>Features Highlight</h2>
        </div>
      </div>
      <div className="row feature-content gap-[15px]">
        <div className="col-lg-4">
          <div className="ft-ctn mb-5">
            <div className="sp-hd">
              <span>
                <TfiCup />
              </span>
            </div>
            <div>
              <h4>First class services</h4>
              <p>
                Where luxury meets exceptional care, creating unforgettable
                moments and exceeding your every expectation.
              </p>
            </div>
          </div>
          <div className="ft-ctn">
            <div className="sp-hd">
              <span>
                <FaRoad />
              </span>
            </div>
            <div>
              <h4>24/7 road assistance</h4>
              <p>
                Reliable support when you need it most, keeping you on the move
                with confidence and peace of mind.
              </p>
            </div>
          </div>
        </div>
        <div className="col-lg-6 flex justify-center items-center">
          <div className="col-img">
            <img src="./features.jpg" alt="car" />
          </div>
        </div>
        <div className="col-lg-4">
          <div className="ft-ctn f-ctn mb-5">
            <div className="sp-hd">
              <span>
                <BsFillTagFill />
              </span>
            </div>
            <div>
              <h4>Quality at Minimum Expense</h4>
              <p>
                Unlocking affordable brilliance with elevating quality while
                minimizing costs for maximum value.
              </p>
            </div>
          </div>
          <div className="ft-ctn f-ctn">
            <div className="sp-hd">
              <span>
                <FaMapPin />
              </span>
            </div>
            <div>
              <h4>Free Pick-Up & Drop-Off</h4>
              <p>
                Enjoy free pickup and drop-off services, adding an extra layer
                of ease to your car.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FeaturesHighlight;
