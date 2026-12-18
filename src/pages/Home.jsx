
import React from 'react';
import { Link } from 'react-router-dom';
import destinations from '../data/destinations';

function Home() {
    return (
        <>
            <section className="hero-section">
                <div className="container text-center text-white">
                    <h1>Discover the World</h1>
                    <p>Explore beautiful destinations and plan your next adventure.</p>

                    <Link to="/explore" className="btn btn-primary btn-lg mt-3">
                        Explore Destinations
                    </Link>
                </div>
            </section>

            <section className="container py-5">
                <div className="text-center mb-4">
                    <h2 className="fw-bold">Popular Destinations</h2>
                    <p className="text-muted">
                        Discover some of the most beautiful places around the world.
                    </p>
                </div>

                <div className="row g-4">
                    {destinations.map(destination => (
                        <div className="col-md-4 col-lg-3" key={destination.id}>
                            <div className="card destination-card h-100">
                                <img
                                    src={destination.image}
                                    className="card-img-top"
                                    alt={destination.name}
                                />

                                <div className="card-body text-center">
                                    <h5 className="fw-bold mb-1">{destination.name}</h5>
                                    <p className="text-muted mb-0">
                                        {destination.state}, {destination.country}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Why Choose TripMate */}

            <section className="features-section py-5">
                <div className="container">

                    <div className="text-center mb-5">
                        <h2 className="fw-bold">Why Travel With TripMate?</h2>
                        <p className="text-muted">
                            Everything you need to explore the world with confidence.
                        </p>
                    </div>

                    <div className="row g-4">

                        <div className="col-md-4">
                            <div className="feature-card text-center p-4 h-100">
                                <i className="bi bi-globe-americas"></i>
                                <h5 className="fw-bold mt-3">Discover Places</h5>
                                <p className="text-muted mb-0">
                                    Explore beautiful destinations and discover new places.
                                </p>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="feature-card text-center p-4 h-100">
                                <i className="bi bi-info-circle"></i>
                                <h5 className="fw-bold mt-3">Travel Information</h5>
                                <p className="text-muted mb-0">
                                    Find attractions, climate details and the best time to visit.
                                </p>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="feature-card text-center p-4 h-100">
                                <i className="bi bi-heart"></i>
                                <h5 className="fw-bold mt-3">Save Favourites</h5>
                                <p className="text-muted mb-0">
                                    Save your favourite destinations in your personal wishlist.
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* Travel Banner */}

            <section className="travel-banner">
                <div className="container text-center text-white">
                    <h2 className="fw-bold">Travel More, Live Better</h2>
                    <p className="mt-3">
                        Every destination has a story. Start discovering yours today.
                    </p>
                    <Link to="/explore" className="btn btn-light mt-3">
                        Start Exploring
                    </Link>
                </div>
            </section>

        </>
    );
}

export default Home;
