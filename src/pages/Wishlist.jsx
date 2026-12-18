
import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { removeFromWishlist } from '../redux/wishlistSlice';

function Wishlist() {

  const dispatch = useDispatch();

  const wishlistItems = useSelector(
    state => state.wishlist.items
  );

  return (
    <div className="container py-5">

      <div className="text-center mb-5">
        <h2 className="fw-bold">My Wishlist</h2>
        <p className="text-muted">
          Your favourite destinations, all in one place.
        </p>
      </div>

      {wishlistItems.length === 0 ? (

        <div className="text-center py-5">
          <i className="bi bi-heart display-1 text-secondary"></i>

          <h4 className="mt-3">Your wishlist is empty!</h4>

          <p className="text-muted">
            Start exploring and save your favourite destinations.
          </p>

          <Link to="/explore" className="btn btn-primary mt-2">
            Explore Destinations
          </Link>
        </div>

      ) : (

        <div className="row g-4">

          {wishlistItems.map(destination => (

            <div className="col-md-4 col-lg-3" key={destination.id}>

              <div className="card destination-card h-100">

                <img
                  src={destination.image}
                  className="card-img-top"
                  alt={destination.name}
                />

                <div className="card-body">

                  <h5 className="fw-bold">
                    {destination.name}
                  </h5>

                  <p className="text-muted">
                    {destination.state}, {destination.country}
                  </p>

                  <div className="d-flex gap-2">

                    <Link
                      to={`/destination/${destination.id}`}
                      className="btn btn-outline-primary"
                    >
                      View Details
                    </Link>

                    <button
                      className="btn btn-outline-danger"
                      onClick={() => dispatch(removeFromWishlist(destination.id))}
                      title="Remove from Wishlist"
                    >
                      <i className="bi bi-trash"></i>
                    </button>

                  </div>

                </div>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default Wishlist;
