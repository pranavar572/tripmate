
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import destinations from '../data/destinations';

function Home() {

    const [currentIndex, setCurrentIndex] = useState(0);
    const [transitionEnabled, setTransitionEnabled] = useState(true);

    // Automatically move every 2 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex(prevIndex => prevIndex + 1);
        }, 2000);

        return () => clearInterval(interval);
    }, []);

    // Reset to the first slide without showing a backward jump
    useEffect(() => {
        if (!transitionEnabled) {
            const timeout = setTimeout(() => {
                setTransitionEnabled(true);
            }, 50);

            return () => clearTimeout(timeout);
        }
    }, [transitionEnabled]);

    const handleTransitionEnd = () => {
        if (currentIndex === destinations.length) {
            setTransitionEnabled(false);
            setCurrentIndex(0);
        }
    };

    const previousSlide = () => {
        if (currentIndex === 0) {
            setTransitionEnabled(false);
            setCurrentIndex(destinations.length - 1);
        } else {
            setCurrentIndex(prevIndex => prevIndex - 1);
        }
    };

    const nextSlide = () => {
        setCurrentIndex(prevIndex => prevIndex + 1);
    };

    // Add the first destination again at the end
    const carouselDestinations = [
        ...destinations,
        destinations[0]
    ];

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

            {/* Popular Destinations Carousel */}

            <section className="container py-5">
                <div className="text-center mb-4">
                    <h2 className="fw-bold">Popular Destinations</h2>
                    <p className="text-muted">
                        Discover some of the most beautiful places around the world.
                    </p>
                </div>

                <div className="destination-carousel">

                    <div
                        className="destination-carousel-track"
                        onTransitionEnd={handleTransitionEnd}
                        style={{
                            transform: `translateX(-${currentIndex * 100}%)`,
                            transition: transitionEnabled
                                ? 'transform 0.7s ease-in-out'
                                : 'none'
                        }}
                    >
                        {carouselDestinations.map((destination, index) => (
                            <div
                                className="destination-slide"
                                key={`${destination.id}-${index}`}
                            >
                                <Link
                                    to={`/destination/${destination.id}`}
                                    className="destination-slide-link"
                                >
                                    <img
                                        src={destination.image}
                                        alt={destination.name}
                                    />

                                    <div className="destination-slide-overlay">
                                        <h2>{destination.name}</h2>
                                        <p>
                                            {destination.state}, {destination.country}
                                        </p>
                                    </div>
                                </Link>
                            </div>
                        ))}
                    </div>

                    <button
                        className="carousel-arrow carousel-prev"
                        onClick={previousSlide}
                        aria-label="Previous destination"
                    >
                        <i className="bi bi-chevron-left"></i>
                    </button>

                    <button
                        className="carousel-arrow carousel-next"
                        onClick={nextSlide}
                        aria-label="Next destination"
                    >
                        <i className="bi bi-chevron-right"></i>
                    </button>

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
                </div>
            </section>

        </>
    );
}

export default Home;
