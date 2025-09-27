import React, { useState } from 'react';
import Avatar from '@mui/material/Avatar';
import './Subs.css';

const Subs = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !email.includes('@')) {
      alert('Please enter a valid email address.');
      return;
    }

    setStatus('waiting');
    setTimeout(() => {
      setStatus('done');
      setSubmitted(true);
    }, 1500);
  };

  return (
    <div className="background-wrapper">
      <img
        src="/subs.webp"
        alt="Background"
        className="background-img"
      />
      <div className="card">
        <div className="left">
          <h2>Stay Inspired</h2>
          <p>Join for exclusive insights, curated stories, and creative inspiration.</p>
          <form onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" disabled={status === 'waiting'}>SUBMIT</button>
            {status === 'waiting' && <p className="status">Please wait...</p>}
            {submitted && <p className="confirmation">Thank you! Your submission has been received!</p>}
          </form>
        </div>
        <div className="right">
          <div className="testimonial">
            <p>
              "The newsletter is a constant source of inspiration—every edition feels like a curated gallery of ideas and creativity."
            </p>
            <div className="author">
              <Avatar 
                src="/boy with hat.png" 
                alt="Alex M." 
                sx={{ width: 50, height: 50, marginRight: '10px', border: '2px solid #7b5fff' }} 
              />
              <span>ALEX M., CREATIVE DIRECTOR</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Subs;
