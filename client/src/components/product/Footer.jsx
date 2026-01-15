import { Link } from "react-router-dom";
import "./footer.css";

const Footer = () => {
  return (
    <>
      <hr />
      <div
        style={{
          height: "1px",
          backgroundColor: "black",
        }}
      ></div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#e5cb9a",
        }}
      >
        <h1 style={{ textAlign: "center", color: "red", fontSize: "2rem", }}>
          👨‍🍳BiteBox®️ &nbsp;
        </h1>
        <p
          className="mx-1 my-1"
          style={{
            color: "black",
          }}
        >
          all rights reserved
        </p>
      </div>

      <footer className="footer">
        <div className="container">
          <div className="footer-row">
            <div className="footer-col">
              <h4>Company</h4>
              <ul>
                <li>
                  <Link to={"/About_us/"}>About Us</Link>
                </li>
                <li>
                  <Link to={"/BiteBox/Services"}>Our Services</Link>
                </li>
                <li>
                  <Link to={"/BiteBox/Privacy_Policy"}>Privacy Policy</Link>
                </li>
                <li>
                  <Link to={"/BiteBox/Term_of_Service"}>Terms of Services</Link>
                </li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Get Help</h4>
              <ul>
                <li>
                  <a href="#">FAQ</a>
                </li>
                <li>
                  <Link to={"/track"}>Order Status</Link>
                </li>
                <li>
                  <Link href="#" to={"/timeline"}>How To Subscribe</Link>
                </li>
                <li>
                  <a href="https://razorpay.com/blog/different-types-of-payment-methods/">
                    Payment Options
                  </a>
                </li>
              </ul>
            </div>
            {/* <div className="footer-col">
              <h4>Online Shop For</h4>
              <ul>
                <li>Lunch</li>
                <li>Breakfast</li>
                <li>Snacks</li>
                <li>Dinner</li>
              </ul>
            </div> */}
            <div className="footer-col">
              <h4>Follow Us</h4>
              <div className="social-links">
                <a href="https://www.instagram.com/bitebox.site/?next=%2F">
                  <i className="fab fa-instagram"></i>
                </a>
                <a href="https://www.facebook.com/share/TK4VriFQM9Ynvb9y/">
                  <i className="fab fa-facebook-f"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
