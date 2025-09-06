import { FaMapMarkerAlt } from "react-icons/fa";
import { IoIosCall } from "react-icons/io";
import { FaEnvelope } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";
import { FaRedditAlien } from "react-icons/fa6";
import { Link } from "react-router-dom";
import '../Responsive/footer.css';

function Footer() {
  return (
    <div className="footer flex items-center bg-[#363636]">
      <div className="row footer-content my-[45px] container flex justify-between">
        <div className="col-lg-3 ft">
          <div>
            <h4>About Rentaly</h4>
            <p>
              Where quality meets affordability. We understand the importance of
              a smooth and enjoyable journey without the burden of excessive
              costs. That's why we have meticulously crafted our offerings to
              provide you with top-notch vehicles at minimum expense.
            </p>
          </div>
        </div>
        <div className="col-lg-3 ft">
          <div className="ft-icn">
            <h4>Contact Info</h4>
            <div className="ft-icon">
              <div>
                <span>
                  <FaMapMarkerAlt />
                </span>
                <p>08 W 36th St, New York, NY 10001</p>
              </div>
            </div>
            <div className="ft-icon">
              <div>
                <span>
                  <IoIosCall />
                </span>
                <p>+1 333 9296</p>
              </div>
            </div>
            <div className="ft-icon">
              <div>
                <span>
                  <FaEnvelope />
                </span>
                <p>example@gmail.com</p>
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-3 ft">
          <h4>Quick Links</h4>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/cars">Cars</Link>
            </li>
            <li>
              <Link to="/about">About</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </div>
        <div className="col-lg-3 ft">
          <h4>Social Links</h4>
          <div className="social-links">
            <span className="social-icons">
              <FaFacebookF />
            </span>
            <span className="social-icons">
              <FaInstagram />
            </span>
            <span className="social-icons">
              <FaRedditAlien />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Footer;
