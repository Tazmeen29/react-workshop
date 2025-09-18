import React from 'react'

function Services() {
  return (
    <div className="container my-5">
      <div className="row align-items-center">
        <div className="col-md-6 mb-4 mb-md-0">
          <img
            src="imgs/services.png"
            alt="Our Services"
            className="img-fluid rounded shadow"
          />
        </div>

        <div className="col-md-6">
          <h2 className="mb-3">Our Services</h2>
          <p className="text-muted">
            At <strong>Elegant & Timeless</strong>, we provide more than just 
            jewellery — we create experiences. From custom designs to 
            after-sales care, our services are tailored to make every piece 
            as special as the person wearing it.
          </p>
          <p className="text-muted">
            Whether you’re celebrating a milestone, planning a wedding, or 
            simply treating yourself, our team is here to help you find or 
            design jewellery that reflects your story beautifully.
          </p>
          <button className="btn btn-success mt-3">Explore Collection</button>
        </div>
      </div>

      <div className="row mt-5">
        <div className="col-md-4 text-center mb-4">
          <img
            src="/imgs/custom.png"
            alt="Custom Jewellery"
            className="img-fluid mb-3"
          />
          <h4>Custom Jewellery</h4>
          <p className="text-muted">
            Create bespoke pieces designed to your taste — whether it’s an 
            engagement ring, necklace, or heirloom redesign.
          </p>
        </div>
        <div className="col-md-4 text-center mb-4">
          <img
            src="/imgs/bridal.png"
            alt="Bridal Collection"
            className="img-fluid mb-3"
          />
          <h4>Bridal Collection</h4>
          <p className="text-muted">
            Elegant wedding sets crafted with precision, perfect for making 
            your big day even more memorable.
          </p>
        </div>
        <div className="col-md-4 text-center mb-4">
          <img
            src="/imgs/repair.png"
            alt="Jewellery Repair"
            className="img-fluid mb-3"
          />
          <h4>Jewellery Repair</h4>
          <p className="text-muted">
            Professional cleaning, resizing, and repair services to restore 
            the sparkle of your precious jewellery.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Services
