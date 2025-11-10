'use client';

import { useState, FormEvent } from 'react';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    eventType: '',
    eventDate: '',
    guestCount: '',
    budget: '',
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Add your form submission logic here
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section className="contact-section">
      <div className="content-section">
        <div className="main-heading">
          <h1>Let Us Know About Your Event</h1>
          <h3>
            We would love to speak with you. <br />
            Feel free to reach out using the below details.
          </h3>
        </div>
        <div className="inner-text">
          <div className="first-inner-content">
            <h6>Get in Touch</h6>
            <p>123-456-7890</p>
            <p>contact@blingsquare.in</p>
          </div>
          <div className="second-inner-content">
            <h6>Address</h6>
            <p>near Nimoniya bridge,</p>
            <p>Govandi, Mumbai</p>
          </div>
          <div className="third-inner-content">
            <h6>Hours</h6>
            <p>Mon-Fri 9:00AM - 5:00PM</p>
            <p>Sat-Sun 10:00AM - 6:00PM</p>
          </div>
        </div>
        <div className="hihglighting-content">
          <h6>Follow Us On: </h6>
          <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer">
            <i className="fab fa-instagram" style={{ fontSize: '40px', color: '#E4405F' }}></i>
          </a>

          <a href="https://www.pinterest.com/" target="_blank" rel="noopener noreferrer">
            <i className="fab fa-pinterest" style={{ fontSize: '40px', color: '#E60023' }}></i>
          </a>

          <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer">
            <i className="fab fa-linkedin" style={{ fontSize: '40px', color: '#0077B5' }}></i>
          </a>

          <a href="https://www.twitter.com/" target="_blank" rel="noopener noreferrer">
            <i className="fab fa-twitter" style={{ fontSize: '40px', color: '#1DA1F2' }}></i>
          </a>

          <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer">
            <i className="fab fa-facebook" style={{ fontSize: '40px', color: '#1877F2' }}></i>
          </a>
        </div>
      </div>
      <div className="form-section">
        <form onSubmit={handleSubmit}>
          <div className="row">
            <div className="form-group">
              <label htmlFor="name">Name:</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Enter your name"
                required
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone Number:</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                placeholder="Enter your phone number"
                required
                value={formData.phone}
                onChange={handleChange}
              />
            </div>
          </div>
          <div className="row">
            <div className="form-group">
              <label htmlFor="event-type">Event Type:</label>
              <select
                id="event-type"
                name="eventType"
                required
                value={formData.eventType}
                onChange={handleChange}
              >
                <option value="">Select event type</option>
                <option value="wedding">Wedding</option>
                <option value="corporate">Corporate Event</option>
                <option value="birthday">Birthday Party</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>
          <div className="row">
            <div className="form-group">
              <label htmlFor="event-date">Date of Event:</label>
              <input
                type="date"
                id="event-date"
                name="eventDate"
                required
                value={formData.eventDate}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="guest-count">Estimated Guest Count:</label>
              <input
                type="number"
                id="guest-count"
                name="guestCount"
                placeholder="Enter estimated guests"
                required
                value={formData.guestCount}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="budget">Budget Range:</label>
            <select
              id="budget"
              name="budget"
              required
              value={formData.budget}
              onChange={handleChange}
            >
              <option value="">Select budget range</option>
              <option value="low">Below ₹50,000</option>
              <option value="mid">₹50,000 - ₹2,00,000</option>
              <option value="high">₹2,00,000 - ₹5,00,000</option>
              <option value="premium">Above ₹5,00,000</option>
            </select>
          </div>

          <button type="submit">Submit</button>
        </form>
      </div>
    </section>
  );
}
