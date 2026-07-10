import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import './css/Bookingformpage.css';


function BookingFormPage() {
    const [job, setJob] = useState(null);
    const [loadingJob, setLoadingJob] = useState(true);
    const navigate = useNavigate();

    const[formData, setFormData] = useState ({
        customerName: '',
        email: '',
        phone: '',
        location: { street:'', city:'', state:'', zip:'' },
    });

    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState(null);

    const { jobId } = useParams();

    const handleChange = (e) => {
        const { name, value } = e.target;

        if(name in formData) {
            setFormData((prev) => ({...prev, [name]: value }));
            return;
        }

        setFormData((prev) => ({
            ...prev,
            location: { ...prev.location, [name]: value},
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault(); //stops browser's default full page reload onSubmit.
        setSubmitting(true);
        setError(null);

        try {
            const response = await fetch('http://localhost:8080/cleaning/bookings', {
                method:'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ job: jobId, ...formData}),
            });

            if(!response.ok) {
                const errBody = await response.json();
                throw new Error(errBody.message || 'Booking Failed!');
            }

            const booking = await response.json();
            navigate(`/confirmation/${booking._id}`);
        } catch (err) {
            console.error(`Error Submitting booking: ${err}`);
            setError(err.message);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="booking-page">
            <p className="booking-page__eyebrow">Step 2 of 2</p>
            <h1 className="booking-page__heading">Your details</h1>
            {!loadingJob && job && (
                <p className="booking-page__subheading">Booking: {job.title}</p>
            )}
            <form className="booking-form" onSubmit={handleSubmit}>
                <label className="booking-form__label" htmlfor="customerName">Full Name</label>
                <input className="booking-form__input" id="customerName" name="customerName" type="text" value={formData.customerName} onChange={handleChange} required/>
                <label className="booking-form__label" htmlfor="phone">Phone</label>
                <input className="booking-form__input" id="phone" name="phone" type="text" value={formData.phone} onChange={handleChange} required/>
                <label className="booking-form__label" htmlfor="email">Email Address</label>
                <input className="booking-form__input" id="email" name="email" type="text" value={formData.email} onChange={handleChange} required/>
                <label className="booking-form__label" htmlfor="street">Street</label>
                <input className="booking-form__input" id="street" name="street" type="text" value={formData.location.street} onChange={handleChange} required/>
                <label className="booking-form__label" htmlfor="city">City</label>
                <input className="booking-form__input" id="city" name="city" type="text" value={formData.location.city} onChange={handleChange} required/>
                <label className="booking-form__label" htmlfor="state">State</label>
                <input className="booking-form__input" id="state" name="state" type="text" value={formData.location.state} onChange={handleChange} required/>
                <label className="booking-form__label" htmlfor="zip">Zip</label>
                <input className="booking-form__input" id="zip" name="zip" type="text" value={formData.location.zip} onChange={handleChange} required/>

                {error && <p className="booking-form__error">{error}</p>}
                <button className="booking-form__submit" type="submit" disabled={submitting}>
                    {submitting ? 'Booking_': 'Confirm Booking'}
                </button>
            </form>
        </div>
    )

}

export default BookingFormPage;