import React from 'react'

function About() {
   return (
    <div className="container my-5">
      <div className="row align-items-center">
        <div className="col-md-6 mb-4 mb-md-0">
          <img
            src="imgs/a2.png"
            alt="About Us"
            className="img-fluid rounded shadow"
          />
        </div>

        <div className="col-md-6">
          <h2 className="mb-3">About Us</h2>
          <p className="text-muted">
            Welcome to <strong>Elegant & Timeless</strong>, your trusted destination 
            for exquisite jewellery. We craft ornaments that blend modern artistry 
            with traditional elegance, making every piece a symbol of love, beauty, 
            and sophistication.
          </p>
          <p className="text-muted">
            Since our inception, <strong>Elegant & Timeless</strong> has been dedicated 
            to curating fine collections of gold, diamond, and silver jewellery. 
            From everyday wear to bridal sets, our designs are created to celebrate 
            life’s most cherished moments.
          </p>
          <p className="text-muted">
            At Elegant & Timeless, we value authenticity, craftsmanship, and trust. 
            Every jewel we offer is a testament to timeless beauty and unmatched 
            quality — a piece to treasure for generations.
          </p>
          <button className="btn btn-primary mt-3">Explore Collection</button>
        </div>
      </div>

      <div className="row mt-5">
        <div className="col-md-4 text-center">
          <h4>Our Mission</h4>
          <p className="text-muted">
            To create jewellery that inspires elegance and timelessness, helping 
            our customers celebrate milestones with beauty and grace.
          </p>
        </div>
        <div className="col-md-4 text-center">
          <h4>Our Vision</h4>
          <p className="text-muted">
            To be recognized as a global jewellery brand that blends innovation 
            with heritage, offering designs that connect hearts and cultures.
          </p>
        </div>
        <div className="col-md-4 text-center">
          <h4>Our Values</h4>
          <p className="text-muted">
            We believe in trust, authenticity, and craftsmanship — ensuring every 
            piece of jewellery reflects our dedication to quality and our 
            customers’ stories.
          </p>
        </div>
      </div>
    </div>
  );
}

export default About
