import React from 'react';

const About = () => {
  return (
    <div className="container py-5 mt-4">
      <div className="row align-items-center mb-5">
        <div className="col-lg-6 mb-4 mb-lg-0">
          <h1 className="display-4 fw-bold mb-4">About Our E-Store</h1>
          <p className="text-muted mb-4">
            We believe that fashion is a way to express yourself. Our mission is to provide high-quality, trendy, and affordable clothing that empowers you to look and feel your absolute best every single day.
          </p>
          <p className="text-muted">
            Founded with a passion for style and a commitment to customer satisfaction, we curate exclusive collections that cater to every occasion. From casual wear to elegant statement pieces, our carefully selected range ensures you're always ahead of the curve.
          </p>
        </div>
        <div className="col-lg-6">
          <img 
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
            alt="About our store" 
            className="img-fluid rounded shadow-lg"
          />
        </div>
      </div>

      <div className="row text-center pt-4">
        <div className="col-md-4 mb-4">
          <div className="p-4 border rounded shadow-sm h-100 bg-white">
            <h3 className="h5 fw-bold mb-3">Premium Quality</h3>
            <p className="text-muted mb-0">We source only the finest materials to ensure our products are comfortable, durable, and stylish.</p>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="p-4 border rounded shadow-sm h-100 bg-white">
            <h3 className="h5 fw-bold mb-3">Fast Shipping</h3>
            <p className="text-muted mb-0">Enjoy prompt and reliable delivery services to get your favorite items right to your doorstep quickly.</p>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="p-4 border rounded shadow-sm h-100 bg-white">
            <h3 className="h5 fw-bold mb-3">24/7 Support</h3>
            <p className="text-muted mb-0">Our dedicated customer service team is always here to help you with any questions or concerns.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
