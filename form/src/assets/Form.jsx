import { useState } from 'react';

function Form() {
  return (
    <div className="container">  {/* Add this wrapper */}
      <form>
        // ...existing form content...
      </form>
    </div>
  )
}
function Form() {
  return (
    <div>
      <h1>Registration Form</h1>
      <form>
        <div className="form-section">
          <h4>Personal Information</h4>
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input type="text" id="name" placeholder="Enter your full name" />
          </div>

          <div className="form-group">
            <label htmlFor="date-of-birth">Date of Birth</label>
            <input type="date" id="date-of-birth" />
          </div>

          <div className="form-group">
            <label htmlFor="address">Address</label>
            <input type="text" id="address" placeholder="Enter your address" />
          </div>
        </div>

        <div className="form-section">
          <h4>Contact Details</h4>
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input type="email" id="email" placeholder="Enter your email" />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone Number</label>
            <input type="tel" id="phone" placeholder="Enter your phone number" />
          </div>
        </div>

        <div className="form-section">
          <h4>Family Information</h4>
          <div className="form-group">
            <label htmlFor="father-name">Father's Name</label>
            <input type="text" id="father-name" placeholder="Enter father's name" />
          </div>

          <div className="form-group">
            <label htmlFor="mother-name">Mother's Name</label>
            <input type="text" id="mother-name" placeholder="Enter mother's name" />
          </div>
        </div>

        <div className="form-section">
          <h4>Additional Information</h4>
          <div className="form-group">
            <label htmlFor="city">City</label>
            <select id="city" defaultValue="mumbai">
              <option value="noida">Noida</option>
              <option value="mumbai">Mumbai</option>
              <option value="uk">UK</option>
              <option value="london">London</option>
            </select>
          </div>

          <div className="form-group">
            <label>Gender</label>
            <div className="radio-group">
              <div>
                <input type="radio" name="gender" id="male" />
                <label htmlFor="male">Male</label>
              </div>
              <div>
                <input type="radio" name="gender" id="female" />
                <label htmlFor="female">Female</label>
              </div>
              <div>
                <input type="radio" name="gender" id="other" />
                <label htmlFor="other">Other</label>
              </div>
            </div>
          </div>
        </div>

        <button type="submit">Submit Registration</button>
      </form>
    </div>
  )
}

export default Form;