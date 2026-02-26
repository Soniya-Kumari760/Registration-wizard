import { useState, useEffect } from "react";

function Step1({ formData, handleChange, nextStep }) {
  const [isValid, setIsValid] = useState(false);

  useEffect(() => {
    if (
      formData.firstName.trim() &&
      formData.lastName.trim() &&
      formData.dob
    ) {
      setIsValid(true);
    } else {
      setIsValid(false);
    }
  }, [formData]);

  return (
    <div>
      <h2>Personal Information</h2>

      <input
        type="text"
        placeholder="First Name"
        value={formData.firstName}
        onChange={handleChange("firstName")}
      />

      <input
        type="text"
        placeholder="Last Name"
        value={formData.lastName}
        onChange={handleChange("lastName")}
      />

      <input
        type="date"
        value={formData.dob}
        onChange={handleChange("dob")}
      />

      <button disabled={!isValid} onClick={nextStep}>
        Next
      </button>
    </div>
  );
}

export default Step1;