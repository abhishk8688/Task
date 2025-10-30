import React, { useState } from 'react';
import styles from './FeedbackForm.module.css';

const initialFormData = {
  firstName: '',
  lastName: '',
  address: '',
  country: '',
  email: '',
  phone: '',
};

const FeedbackForm = ({ onFormClose }) => {
  const [formData, setFormData] = useState(initialFormData);
  const [status, setStatus] = useState('idle'); 
  const [errors, setErrors] = useState({});

  const validate = () => {
    let newErrors = {};
    if (!formData.firstName) newErrors.firstName = 'First Name is required';
    if (!formData.lastName) newErrors.lastName = 'Last Name is required';
    if (!formData.address) newErrors.address = 'Address is required';
    if (!formData.country) newErrors.country = 'Country is required';
    if (!formData.email || !/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Please enter a valid e-mail';
    if (!formData.phone || !/^\d{10,15}$/.test(formData.phone)) newErrors.phone = 'Please enter a valid number (10-15 digits)';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prevErrors) => ({ ...prevErrors, [name]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setStatus('submitting');
      setTimeout(() => {
        setStatus('succeeded');
        setFormData(initialFormData); 
        console.log('Feedback submitted:', formData);
        console.log('Feedback submitted successfully!');
        setTimeout(() => onFormClose(), 1500);
      }, 1500);
    } else {
      setStatus('failed');
    }
  };

  if (status === 'succeeded') {
    return (
      <div className={` ${styles.feedbackFormContainer}`}>
        <div className="text-center">
          <h2 className="text-success h4">Thank you so much for taking the time!</h2>
          <p className="text-muted">Your feedback has been submitted successfully.</p>
          <button onClick={onFormClose} className="btn btn-primary mt-3">Close</button>
        </div>
      </div>
    );
  }

  return (
    <div>

   
    <div>

   
    <div className={` ${styles.feedbackFormContainer}`}>
      <h2 className="h4 text-dark mb-1">Thank you so much for taking the time!</h2>
      <p className="text-muted mb-4">Please provide the below details!</p>
       </div>
      
      <form onSubmit={handleSubmit}>
        
        <div className="row"> 
            
           
            <div className="col-md-6 mb-3">
              <label htmlFor="firstName" className="form-label text-dark">First Name:</label>
              <input type="text" id="firstName" name="firstName" value={formData.firstName} onChange={handleChange} className={`form-control ${errors.firstName ? 'is-invalid' : ''}`} placeholder="John" />
              {errors.firstName && <div className="invalid-feedback">{errors.firstName}</div>}
            </div>

            <div className="col-md-6 mb-3">
              <label htmlFor="lastName" className="form-label text-dark">Last Name:</label>
              <input type="text" id="lastName" name="lastName" value={formData.lastName} onChange={handleChange} className={`form-control ${errors.lastName ? 'is-invalid' : ''}`} placeholder="Doe" />
              {errors.lastName && <div className="invalid-feedback">{errors.lastName}</div>}
            </div>
        </div>

      
        <div className="mb-3">
          <label htmlFor="address" className="form-label text-dark">Address:</label>
          <textarea id="address" name="address" value={formData.address} onChange={handleChange} className={`form-control ${errors.address ? 'is-invalid' : ''}`} placeholder="Enter your full Postal Address"></textarea>
          {errors.address &&
           <div className="invalid-feedback">{errors.address}
            
            </div>}
            </div>
       

        <div className="row">
          
            <div className="col-md-6 mb-3">
              <label htmlFor="country" className="form-label text-dark">Country:</label>
              <select id="country" name="country" value={formData.country} onChange={handleChange} className={`form-select ${errors.country ? 'is-invalid' : ''}`}>
                <option value="">Select Country</option>
                <option value="India">India</option>
                <option value="USA">USA</option>
                <option value="UK">UK</option>
              </select>
              {errors.country && <div className="invalid-feedback">{errors.country}</div>}
            </div>

          
            <div className="col-md-6 mb-3">
              <label htmlFor="email" className="form-label text-dark">Email ID:</label>
              <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} className={`form-control ${errors.email ? 'is-invalid' : ''}`} placeholder="example@sample.com"/>
              {errors.email && <div className="invalid-feedback">{errors.email}</div>}
            </div>
        </div>

   
        <div className="mb-4">
          <label htmlFor="phone" className="form-label text-dark">Phone Number:</label>
          
         
          <div className="input-group"> 
            <span className="input-group-text">+91</span>
            <input 
                type="tel" 
                id="phone" 
                name="phone" 
                value={formData.phone} 
                onChange={handleChange} 
               
                className={`form-control ${errors.phone ? 'is-invalid' : ''}`} 
                placeholder="1234567890"
            />
           
          </div>
         
          {errors.phone && <div className="invalid-feedback d-block">{errors.phone}</div>}
        </div>

        <button 
          type="submit" 
          className="btn btn-success btn-lg w-100" 
          disabled={status === 'submitting'}
        >
          {status === 'submitting' ? 'Submitting...' : 'Submit Feedback'}
        </button>
      </form>
     
    </div>
     </div>
    
      
  );
}

export default FeedbackForm;