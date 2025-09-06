import { FaMapMarkerAlt } from "react-icons/fa";
import { IoMdCall } from "react-icons/io";
import { FaEnvelope } from "react-icons/fa";
import '../Css/Responsive/contact.css';

function Contact() {
  return (
    <div>
      <div className="banner flex justify-center items-center">
        <h2>Contact Us</h2>
      </div>
      <div className="contact container my-[55px]">
        <div className="row flex justify-between gap-[35px]">
          <div className="col-lg-8">
            <h3 className="field-head">Do you have a question?</h3>
            <form action="">
              <div className="row flex gap-[10px]">
                <div className="col-md-4 mb-[10px]">
                  <div className="field-set">
                    <input type="text" required  className="form-control" placeholder="Your Name" />
                  </div>
                </div>
                <div className="col-md-4 mb-[10px]">
                  <div className="field-set">
                    <input type="email" required  className="form-control" placeholder="Your Email" />
                  </div>
                </div>
                <div className="col-md-4 mb-[10px]">
                  <div className="field-set">
                    <input type="phone" required  className="form-control" placeholder="Your Phone" />
                  </div>
                </div>
              </div>
              <div className="field-set">
                <textarea name="" id="" className="form-control" placeholder="Your message"></textarea>
              </div>
              <div className="botom mt-[25px]">
                <input type="Submit" id="Send_Message" value={"Send Message"} className="btn-main"/>
              </div>
            </form>
          </div>
          <div className="col-lg-4">
            <div className="box">
              <h4>Us Office</h4>
              <address className="s1">
                <span>
                  <i>
                    <FaMapMarkerAlt />
                  </i>
                  08 W 36th St, New York, NY 10001
                </span>
                <span>
                  <i>
                    <IoMdCall />
                  </i>
                  +1 333 9296
                </span>
                <span>
                  <i>
                    <FaEnvelope />
                  </i>
                  example@gmail.com
                </span>
              </address>
            </div>
            <div className="box">
              <h4>EU Office</h4>
              <address className="s1">
                <span>
                  <i>
                    <FaMapMarkerAlt />
                  </i>
                  100 Mainstreet Center, Sydney
                </span>
                <span>
                  <i>
                    <IoMdCall />
                  </i>
                  +61 333 9296
                </span>
                <span>
                  <i>
                    <FaEnvelope />
                  </i>
                  example@gmail.com
                </span>
              </address>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
