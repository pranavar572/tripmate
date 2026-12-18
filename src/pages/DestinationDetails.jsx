
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import destinations from '../data/destinations';
import { addToWishlist, removeFromWishlist } from '../redux/wishlistSlice';

function DestinationDetails() {

  const { id } = useParams();
  const dispatch = useDispatch();

  const destination = destinations.find(
    item => item.id === Number(id)
  );

  const wishlistItems = useSelector(state => state.wishlist.items);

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

  const isSaved = wishlistItems.some(
    item => item.id === destination.id
  );

  return (
    <div className="destination-details-page">

      {/* Destination Hero */}

      <div className="destination-hero">
        <img src={destination.image} alt={destination.name} />

        <div className="destination-hero-overlay">
          <div className="container">
            <span className="badge bg-primary mb-3">
              {destination.category}
            </span>

            <h1>{destination.name}</h1>

            <p>
              <i className="bi bi-geo-alt-fill me-2"></i>
              {destination.state}, {destination.country}
            </p>
          </div>
        </div>
      </div>

      <div className="container py-5">

        {/* About Section */}

        <div className="row g-4 mb-5">

          <div className="col-lg-8">
            <h3 className="fw-bold mb-3">About {destination.name}</h3>
            <p className="text-muted destination-description">
              {destination.description}
            </p>
          </div>

          <div className="col-lg-4">
            <div className="wishlist-box p-4">
              <h5 className="fw-bold">Save This Destination</h5>

              <p className="text-muted">
                Keep your favourite places in one collection.
              </p>

              <button
                className={`btn w-100 ${
                  isSaved ? 'btn-danger' : 'btn-outline-danger'
                }`}
                onClick={() => {
                  if (isSaved) {
                    dispatch(removeFromWishlist(destination.id));
                  } else {
                    dispatch(addToWishlist(destination));
                  }
                }}
              >
                <i className="bi bi-heart me-2"></i>
                {isSaved ? 'Remove from Wishlist' : 'Add to Wishlist'}
              </button>
            </div>
          </div>

        </div>

        {/* Travel Information */}

        <h3 className="fw-bold mb-4">Travel Information</h3>

        <div className="row g-4 mb-5">

          <div className="col-md-4">
            <div className="info-card">
              <i className="bi bi-calendar-check"></i>
              <h5>Best Time to Visit</h5>
              <p>{destination.bestTime}</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="info-card">
              <i className="bi bi-cloud-sun"></i>
              <h5>Climate</h5>
              <p>{destination.climate}</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="info-card">
              <i className="bi bi-thermometer-half"></i>
              <h5>Temperature</h5>
              <p>{destination.temperature}</p>
            </div>
          </div>

        </div>

        {/* Attractions */}

        <div className="mb-5">
          <h3 className="fw-bold mb-4">Popular Attractions</h3>

          <div className="row g-3">

            {destination.attractions.map((attraction, index) => (
              <div className="col-md-4" key={index}>
                <div className="attraction-card">
                  <i className="bi bi-geo-alt-fill"></i>
                  <h6>{attraction}</h6>
                </div>
              </div>
            ))}

          </div>
        </div>

        {/* How to Reach */}

        <div className="reach-banner text-center p-5">
          <h3 className="fw-bold">Planning Your Journey?</h3>

          <p className="text-muted">
            Find out how to reach {destination.name} by train, flight or road.
          </p>

          <Link
            to={`/how-to-reach/${destination.id}`}
            className="btn btn-primary mt-2"
          >
            How to Reach
            <i className="bi bi-arrow-right ms-2"></i>
          </Link>
        </div>

      </div>
    </div>
  );
}

export default DestinationDetails;
