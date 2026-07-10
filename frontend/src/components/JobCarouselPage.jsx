import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './css/JobCarouselPage.css';

export default function JobCarouselPage() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [slideIndex, setSlideIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await fetch('http://localhost:8080/cleaning/services');
        if (!response.ok) {
          throw new Error(`HTTP Error: Cleaning services: ${response.status}`);
        }
        const result = await response.json();
        setServices(result);
      } catch (err) {
        console.error(`Error fetching cleaning services: ${err}`);
        setError(err);
      } finally {
        setLoading(false);
      }
    };
    fetchServices();
  }, []);

  // Wraps forward: last slide -> first slide
  const nextSlide = () => {
    setSlideIndex((prev) => (prev + 1) % services.length);
  };

  // Wraps backward: first slide -> last slide
  const prevSlide = () => {
    setSlideIndex((prev) => (prev - 1 + services.length) % services.length);
  };

  const selectJob = () => {
    const job = services[slideIndex];
    navigate(`/book/${job._id}`);
  };

  if (loading) {
    return <div className="carousel-status">Loading cleaning services…</div>;
  }

  if (error) {
    return (
      <div className="carousel-status carousel-status--error">
        We couldn't load the services. Please try again.
      </div>
    );
  }

  if (services.length === 0) {
    return <div className="carousel-status">No cleaning services are available right now.</div>;
  }

  const currentService = services[slideIndex];

  return (
    <div className="job-select-page">
      <p className="job-select-page__eyebrow">Step 1 of 2</p>
      <h1 className="job-select-page__heading">Pick a job</h1>
      <p className="job-select-page__subheading">
        Browse the services below and choose the one that fits.
      </p>

      <div className="carousel">
        <button
          className="carousel__arrow carousel__arrow--prev"
          onClick={prevSlide}
          aria-label="Previous service"
        >
          &#10094;
        </button>

        <div className="carousel__slide" key={currentService._id}>
          <span className="carousel__counter">
            {slideIndex + 1} / {services.length}
          </span>
          <div className="carousel__image-frame">
            <img
              src={currentService.img_url}
              alt={currentService.title}
              className="carousel__image"
            />
          </div>
          <h2 className="carousel__title">{currentService.title}</h2>
          {currentService.description && (
            <p className="carousel__description">{currentService.description}</p>
          )}
        </div>

        <button
          className="carousel__arrow carousel__arrow--next"
          onClick={nextSlide}
          aria-label="Next service"
        >
          &#10095;
        </button>
      </div>

      <div className="carousel__dots">
        {services.map((service, index) => (
          <button
            key={service._id}
            className={`carousel__dot ${index === slideIndex ? 'carousel__dot--active' : ''}`}
            onClick={() => setSlideIndex(index)}
            aria-label={`Go to ${service.title}`}
          />
        ))}
      </div>

      <button className="job-select-page__cta" onClick={selectJob}>
        Book "{currentService.title}"
      </button>
    </div>
  );
}
