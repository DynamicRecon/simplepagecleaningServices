import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import './css/Confirmationpage.css';

export default function ConfirmationPage() {
  const { bookingId } = useParams();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBooking = async () => {
      try {
        const response = await fetch(`http://localhost:8080/cleaning/bookings/${bookingId}`);
        if (!response.ok) {
          throw new Error(`HTTP Error: Booking details: ${response.status}`);
        }
        const result = await response.json();
        setBooking(result);
      } catch (err) {
        console.error(`Error fetching booking: ${err}`);
        setError(err);
      } finally {
        setLoading(false);
      }
    };
    fetchBooking();
  }, [bookingId]);

  if (loading) {
    return <div className="confirmation-status">Loading your confirmation…</div>;
  }

  if (error || !booking) {
    return (
      <div className="confirmation-status confirmation-status--error">
        We couldn't find that booking. <Link to="/">Start over</Link>
      </div>
    );
  }

  const { job, customerName, email, phone, location } = booking;

  return (
    <div className="confirmation-page">
      <div className="confirmation-page__badge">✓</div>
      <h1 className="confirmation-page__heading">
        You're booked, {customerName.split(' ')[0]}
      </h1>
      <p className="confirmation-page__subheading">
        A confirmation has been sent to {email}.
      </p>

      <div className="confirmation-card">
        <div className="confirmation-card__row">
          <span className="confirmation-card__label">Service</span>
          <span className="confirmation-card__value">{job?.title || 'N/A'}</span>
        </div>
        <div className="confirmation-card__row">
          <span className="confirmation-card__label">Contact</span>
          <span className="confirmation-card__value">{phone}</span>
        </div>
        <div className="confirmation-card__row">
          <span className="confirmation-card__label">Location</span>
          <span className="confirmation-card__value">
            {location.street}, {location.city}, {location.state} {location.zip}
          </span>
        </div>
        <div className="confirmation-card__row">
          <span className="confirmation-card__label">Confirmation #</span>
          <span className="confirmation-card__value">{booking._id}</span>
        </div>
      </div>

      <Link className="confirmation-page__link" to="/">
        Book another service
      </Link>
    </div>
  );
}
