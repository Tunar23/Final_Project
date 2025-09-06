import Aos from "aos";
import "../Css/Responsive/quality.css";
import { useEffect } from "react";

function QualityForClient() {
  useEffect(() => {
    Aos.init({
      duration: 1500,
      once: true,
    });
  }, []);

  return (
    <div className="quality container mt-[10%]" data-aos="flip-left">
      <div className="row">
        <h2>Only Quality For Clients</h2>
      </div>
      <div className="row col-quality-a flex jusitfy-between items-center gap-[20px] text-center">
        <div className="col-quality">
          <h4>Luxury</h4>
          <p>
            We offer a meticulously curated collection of the most sought-after
            luxury vehicles on the market. Whether you prefer the sporty allure
            of a high-performance sports car, the sophistication of a sleek and
            luxurious sedan, or the versatility of a premium SUV, we have the
            perfect car.
          </p>
        </div>
        <div className="col-quality">
          <h4>Comfort</h4>
          <p>
            We prioritize your comfort and convenience throughout your journey.
            We understand that a comfortable ride can make a world of
            difference, whether you're embarking on a business trip or enjoying
            a leisurely vacation. That's why we offer a wide range.
          </p>
        </div>
        <div className="col-quality">
          <h4>Prestige</h4>
          <p>
            We understand that prestige goes beyond luxury. It's about making a
            statement, embracing sophistication, and indulging in the finer
            things in life. That's why we offer an exclusive selection of
            prestigious cars that exude elegance, style, and status. Each
            vehicle in our collection.
          </p>
        </div>
      </div>
    </div>
  );
}

export default QualityForClient;
