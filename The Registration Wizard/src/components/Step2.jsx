import { useState, useEffect } from "react";

function Step2({ formData, handleChange, nextStep, prevStep }) {
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    let newErrors = {};

    if (!formData.email.includes("@")) {
      newErrors.email = "Invalid email";
    }

    if (formData.password.length < 8) {
      newErrors.password = "Password must be 8 characters";
    }

    if (formData.confirmPassword !== formData.password) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
  }, [formData]);

  const isValid = Object.keys(errors).length === 0 &&
    formData.email &&
    formData.password &&
    formData.confirmPassword;

  return (
    <div>
      <h2>Account Details</h2>

      <input
        type="text"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange("email")}
      />
      {errors.email && <p className="error">{errors.email}</p>}

      <div className="password-box">
        <input
          type={showPassword ? "text" : "password"}
          placeholder="Password"
          value={formData.password}
          onChange={handleChange("password")}
        />
        <span onClick={() => setShowPassword(!showPassword)}>
          👁
        </span>
      </div>
      {errors.password && <p className="error">{errors.password}</p>}

      <input
        type={showPassword ? "text" : "password"}
        placeholder="Confirm Password"
        value={formData.confirmPassword}
        onChange={handleChange("confirmPassword")}
      />
      {errors.confirmPassword && (
        <p className="error">{errors.confirmPassword}</p>
      )}

      <button onClick={prevStep}>Back</button>
      <button disabled={!isValid} onClick={nextStep}>
        Next
      </button>
    </div>
  );
}

export default Step2;