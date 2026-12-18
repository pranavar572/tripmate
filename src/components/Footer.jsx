
import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="footer-section">
      <div className="container py-5">

        <div className="row g-4">

          <div className="col-md-4">
            <h3 className="fw-bold">
              <span className="text-primary">Trip</span>Mate
            </h3>

            <p className="text-secondary mt-3">
              Discover beautiful destinations, explore new places
              and make every journey memorable.
            </p>
          </div>

          <div className="col-md-4">
            <h5 className="fw-bold mb-3">Quick Links</h5>

            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/explore">Explore</Link></li>
              <li><Link to="/wishlist">Wishlist</Link></li>
            </ul>
          </div>

          <div className="col-md-4">
            <h5 className="fw-bold mb-3">Explore More</h5>

            <p className="text-secondary">
              Find your next destination and start planning
              your travel experience with TripMate.
            </p>

            <Link to="/explore" className="btn btn-primary">
              Explore Now
            </Link>
          </div>

        </div>

        <hr className="my-4" />

        <div className="text-center text-secondary">
          <p className="mb-0">
            © 2026 TripMate. All Rights Reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
