
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import destinations from '../data/destinations';

function Explore() {

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const categories = ['All', 'Hill Station', 'Mountain', 'Beach', 'City'];

  const filteredDestinations = destinations.filter(destination => {
    const matchesSearch =
      destination.name.toLowerCase().includes(search.toLowerCase()) ||
      destination.country.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === 'All' || destination.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="container py-5">

      <div className="text-center mb-4">
        <h2 className="fw-bold">Explore Destinations</h2>
        <p className="text-muted">
          Find the perfect destination for your next journey.
        </p>
      </div>

      <div className="row justify-content-center mb-4">
        <div className="col-md-7">
          <input
            type="text"
            className="form-control form-control-lg"
            placeholder="Search destinations..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="d-flex justify-content-center flex-wrap gap-2 mb-5">
        {categories.map(item => (
          <button
            key={item}
            className={`btn ${
              category === item ? 'btn-primary' : 'btn-outline-primary'
            }`}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="row g-4">

        {filteredDestinations.length > 0 ? (
          filteredDestinations.map(destination => (
            <div className="col-md-4 col-lg-3" key={destination.id}>
              <div className="card destination-card h-100">

                <img
                  src={destination.image}
                  className="card-img-top"
                  alt={destination.name}
                />

                <div className="card-body">
                  <h5 className="fw-bold">{destination.name}</h5>

                  <p className="text-muted">
                    {destination.state}, {destination.country}
                  </p>

                  <Link
                    to={`/destination/${destination.id}`}
                    className="btn btn-outline-primary"
                  >
                    View Details
                  </Link>
                </div>

              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-5">
            <h5>No destinations found!</h5>
            <p className="text-muted">Try another search or category.</p>
          </div>
        )}

      </div>
    </div>
  );
}

export default Explore;
