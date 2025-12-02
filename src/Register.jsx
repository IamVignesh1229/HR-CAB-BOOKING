import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Regi.css";
import Animation from "./animations/run.json";
import Lottie from 'lottie-react';

function Register() 
{
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        role: 'admin'   // default role
    }); 
    const handleChange = (e) => {
        setFormData({
            ...formData,        // spread operator to copy existing formData
            [e.target.name]: e.target.value // update the specific field
        });
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:8080/register', formData);
            console.log(res);   // shows the message from backend in console
            alert(res.data);    // shows the message from backend in alert box
            navigate('/log');   // navigate to login page after successful registration
        } catch (err) 
        {
            console.log(err); // log the error for debugging
            alert(err.response?.data || "An error occurred");   // show error message from backend 
        }
    };

  return (
 
  <>
    <div className="container">
    <Lottie 
      animationData={Animation}
      loop={true}
      className="snail"
    />
  </div>
  <div className="background-blur"></div>

<div className="register-container">
    <h2 className="rt"> Welcome to Register </h2>

    <form onSubmit={handleSubmit}>
        <label>Username:</label><br/>
        <input type="text" name="username" value={formData.username} onChange={handleChange} required /><br/><br/>

        <label>Email:</label><br/>
        <input type="email" name="email" value={formData.email} onChange={handleChange} required /><br/><br/>

        <label>Password:</label><br/>
        <input type="password" name="password" value={formData.password} onChange={handleChange} required /><br/><br/>

        <label>Role:</label><br/>
        <select name="role" value={formData.role} onChange={handleChange}>
            <option value="admin">Admin</option>
            <option value="HR">HR</option>
            <option value="user">User</option>
            <option value="it">IT</option>
            <option value="driver">Driver</option>
        </select><br/><br/>

        <button type="submit">Register</button>
    </form>
</div>
  </>


                     
  );
}export default Register;






