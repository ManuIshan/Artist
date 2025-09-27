import React, { useState } from "react";
import "./Contactus.css";

const Contactus = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    let tempErrors = {};
    if (!formData.firstName.trim()) tempErrors.firstName = "First name is required";
    if (!formData.lastName.trim()) tempErrors.lastName = "Last name is required";
    if (!formData.email) {
      tempErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Enter a valid email";
    }
    if (!formData.phone.trim()) tempErrors.phone = "Phone number is required";
    if (!formData.message.trim()) tempErrors.message = "Message is required";
    return tempErrors;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setSubmitting(true);
      setTimeout(() => {
        setSubmitting(false);
        setSubmitted(true);
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          message: "",
        });
      }, 2000); 
    }
  };

  return (
    <div className="contact-wrapper">
      <img src="/contact.webp" alt="background" className="bg-image" />

    
      <div className="form-box">
        <h1>Let’s Connect</h1>
        <p>
          Have questions, ideas, or collaborations in mind? Reach out to us—we’d
          love to hear from you.
        </p>

        {!submitted ? (
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>
                  First Name<span>*</span>
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="First Name"
                />
                {errors.firstName && <small>{errors.firstName}</small>}
              </div>

              <div className="form-group">
                <label>
                  Last Name<span>*</span>
                </label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Last Name"
                />
                {errors.lastName && <small>{errors.lastName}</small>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>
                  Email Address<span>*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email Address"
                />
                {errors.email && <small>{errors.email}</small>}
              </div>

              <div className="form-group">
                <label>
                  Phone Number<span>*</span>
                </label>
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone Number"
                />
                {errors.phone && <small>{errors.phone}</small>}
              </div>
            </div>

            <div className="form-group">
              <label>
                Message<span>*</span>
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Leave us a message..."
              />
              {errors.message && <small>{errors.message}</small>}
            </div>

            <button type="submit"className="" disabled={submitting}>
              {submitting ? "Please wait..." : "Submit"}
            </button>
          </form>
        ) : (
          <div className="thank-you">Thank you! We’ll be in touch shortly!</div>
        )}
      </div>
    </div>
  );
};

export default Contactus;
