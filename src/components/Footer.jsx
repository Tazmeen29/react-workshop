import React, { useState, useEffect } from "react";

function Footer() {
  const [dateTime, setDateTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setDateTime(new Date());
    }, 1000);

    return () => clearInterval(timer); // cleanup
  }, []);

  return (
    <div>
      <div className="container-fluid my-5">
        <footer
          className="text-center text-lg-start text-black"
          style={{ backgroundColor: "#ffffffff" }}
        >
          <div className="container p-4 pb-0">
            <section>
              <div className="row">
                {/* ⏰ Current Date & Time */}
                <div className="col-lg-4 col-md-6 mb-4 mb-md-0 text-center">
                  <h5 className="text-uppercase">Current Time</h5>
                  <p>{dateTime.toLocaleString()}</p>
                </div>

                {/* Shop Links */}
                <div className="col-lg-2 col-md-6 mb-4 mb-md-0">
                  <h5 className="text-uppercase">Shop</h5>
                  <ul className="list-unstyled mb-0">
                    <li><a href="#!" className="text-black">Gold Jewellery</a></li>
                    <li><a href="#!" className="text-black">Diamond Collection</a></li>
                    <li><a href="#!" className="text-black">Silver Ornaments</a></li>
                    <li><a href="#!" className="text-black">Wedding Sets</a></li>
                  </ul>
                </div>

                {/* Customer Care */}
                <div className="col-lg-2 col-md-6 mb-4 mb-md-0">
                  <h5 className="text-uppercase">Customer Care</h5>
                  <ul className="list-unstyled mb-0">
                    <li><a href="#!" className="text-black">Track Order</a></li>
                    <li><a href="#!" className="text-black">Returns & Exchanges</a></li>
                    <li><a href="#!" className="text-black">Jewellery Care</a></li>
                    <li><a href="#!" className="text-black">FAQs</a></li>
                  </ul>
                </div>

                {/* Company */}
                <div className="col-lg-2 col-md-6 mb-4 mb-md-0">
                  <h5 className="text-uppercase">Company</h5>
                  <ul className="list-unstyled mb-0">
                    <li><a href="#!" className="text-black">Our Stores</a></li>
                    <li><a href="#!" className="text-black">Careers</a></li>
                    <li><a href="#!" className="text-black">Contact Us</a></li>
                  </ul>
                </div>

                {/* Policies */}
                <div className="col-lg-2 col-md-6 mb-4 mb-md-0">
                  <h5 className="text-uppercase">Policies</h5>
                  <ul className="list-unstyled mb-0">
                    <li><a href="#!" className="text-black">Privacy Policy</a></li>
                    <li><a href="#!" className="text-black">Shipping Policy</a></li>
                    <li><a href="#!" className="text-black">Return Policy</a></li>
                    <li><a href="#!" className="text-black">Terms & Conditions</a></li>
                  </ul>
                </div>
              </div>
            </section>

            <hr className="mb-4" />
            {/* Social Media */}
            <section className="mb-4 text-center">
              <a className="btn btn-outline-dark btn-floating m-1" href="#!" role="button"><i className="fab fa-facebook-f" /></a>
              <a className="btn btn-outline-dark btn-floating m-1" href="#!" role="button"><i className="fab fa-twitter" /></a>
              <a className="btn btn-outline-dark btn-floating m-1" href="#!" role="button"><i className="fab fa-instagram" /></a>
              <a className="btn btn-outline-dark btn-floating m-1" href="#!" role="button"><i className="fab fa-pinterest" /></a>
              <a className="btn btn-outline-dark btn-floating m-1" href="#!" role="button"><i className="fab fa-linkedin-in" /></a>
            </section>
          </div>

          <div
            className="text-center p-3"
            style={{ backgroundColor: "#f5f1e9" }}
          >
            © 2025 Elegant & Timeless | All Rights Reserved
          </div>
        </footer>
      </div>
    </div>
  );
}

export default Footer;

