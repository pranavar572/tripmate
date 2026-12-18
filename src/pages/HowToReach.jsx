
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import destinations from '../data/destinations';

function HowToReach() {

  const { id } = useParams();

  const destination = destinations.find(
    item => item.id === Number(id)
  );

  if (!destination) {
    return (
      <div className="container text-center py-5">
        <h3>Destination not found!</h3>
        <Link to="/explore" className="btn btn-primary mt-3">
          Explore Destinations
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-5">

      <div className="text-center mb-5">
        <span className="badge bg-primary mb-3">
          Travel Guide
        </span>

        <h2 className="fw-bold">How to Reach {destination.name}</h2>

        <p className="text-muted">
          Explore different ways to reach your destination.
        </p>
      </div>

      <div className="row g-4">

        {/* Train */}

        <div className="col-md-4">
          <div className="travel-option-card h-100">

            <div className="travel-option-icon">
              <i className="bi bi-train-front-fill"></i>
            </div>

            <h4>By Train</h4>

            <p className="text-muted">
              Railway Station
            </p>

            <h6>{destination.railway}</h6>

            <p className="text-muted mt-3">
              Check train availability, timings and connections
              before planning your journey.
            </p>

          </div>
        </div>

        {/* Flight */}

        <div className="col-md-4">
          <div className="travel-option-card h-100">

            <div className="travel-option-icon">
              <i className="bi bi-airplane-fill"></i>
            </div>

            <h4>By Flight</h4>

            <p className="text-muted">
              Airport
            </p>

            <h6>{destination.airport}</h6>

            <p className="text-muted mt-3">
              Check available flights and onward transport
              from the airport to your destination.
            </p>

          </div>
        </div>

        {/* Road */}

        <div className="col-md-4">
          <div className="travel-option-card h-100">

            <div className="travel-option-icon">
              <i className="bi bi-car-front-fill"></i>
            </div>

            <h4>By Road</h4>

            <p className="text-muted">
              Road Travel
            </p>

            <h6>Bus, Taxi or Private Vehicle</h6>

            <p className="text-muted mt-3">
              You can explore road routes from nearby cities
              using buses, taxis or private vehicles.
              Check road conditions before travelling.
            </p>

          </div>
        </div>

      </div>

      {/* Travel Tip */}

      <div className="travel-tip mt-5 p-4">
        <h5 className="fw-bold">
          <i className="bi bi-lightbulb-fill text-warning me-2"></i>
          Travel Tip
        </h5>

        <p className="text-muted mb-0">
          Plan your transportation in advance. Always check
          current schedules, availability and travel conditions
          before starting your journey.
        </p>
      </div>

      <div className="text-center mt-5">
        <Link
          to={`/destination/${destination.id}`}
          className="btn btn-outline-primary"
        >
          <i className="bi bi-arrow-left me-2"></i>
          Back to Destination
        </Link>
      </div>

    </div>
  );
}

export default HowToReach;
