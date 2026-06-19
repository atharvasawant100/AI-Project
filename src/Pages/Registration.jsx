import React, { useState } from 'react'
import "./style.css"
import { useNavigate } from 'react-router-dom'

const Registration = () => {
    const navigate = useNavigate()
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        mobile: "",
    })
    function handleChange(el) {
        setFormData({
            ...formData,
            [el.target.name]: el.target.value
        })
    }
    function handleOnSubmit(e) {
        e.preventDefault();
        localStorage.setItem("user", JSON.stringify(formData));
        alert("User Registered Successfully");
        setFormData(
            {
                name: "",
                email: "",
                password: "",
                mobile: "",
            }
        )
        navigate("/login")
    }
    return (
        <div className='d-flex justify-content-center'>
            <div className='container d-flex m-5 justify-content-center'>
                <div className="page1">
                    <div className="register-left">
                        <img
                            src="/images/Banner.png"   // <-- put your uploaded image here
                            alt="Signup Banner"
                            className="illustration rounded img-fluid p-0 m-0"
                        />
                    </div>
                </div>
                <div className='ms-2 page2 p-4 mt-4'>
                    <h2>Create an Account</h2>
                    <p>Please fill in the details below to Register</p>
                    <div className='input mt-5'>
                        <label htmlFor="" className=''>Full Name</label>
                        <div className="input-group mb-3">
                            <span className="input-group-text">
                                <i className="bi bi-person"></i>
                            </span>
                            <input type="text" name="name" className="border p-2 rounded" style={{ width: 350 }} placeholder="Enter Your Full Name" onChange={handleChange} />
                        </div>
                        <label htmlFor="" className='mt-3'>Email</label>
                        <div className="input-group mb-3">
                            <span className="input-group-text">
                                <i className="bi bi-envelope"></i>
                            </span>
                            <input type="text" name='email' className="border p-2 rounded" style={{ width: 350 }} placeholder="Enter Your Email Address" onChange={handleChange} />
                        </div>
                        <label htmlFor="" className='mt-3'>Create Password</label>
                        <div className="input-group mb-3">
                            <span className="input-group-text">
                                <i className="bi bi-lock"></i>
                            </span>
                            <input type="text" name="password" className="border p-2 rounded" style={{ width: 350 }} placeholder="Enter Your Password" onChange={handleChange} />
                        </div>
                        <label htmlFor="" className='mt-3'>Mobile</label>
                        <div className="input-group mb-3">
                            <span className="input-group-text">
                                <i className="bi bi-telephone"></i>
                            </span>
                            <input type="text" name="mobile" className="border p-2 rounded" style={{ width: 350 }} placeholder="Enter Your Phone Number" onChange={handleChange} />
                        </div>
                        <label htmlFor="" className='mt-3'>Address</label>
                        <div className="input-group mb-3">
                            <span className="input-group-text">
                                <i className="bi bi-person"></i>
                            </span>
                            <input type="text" className="border p-2 rounded" style={{ width: 350 }} placeholder="Enter Your Full Name" />
                        </div>
                    </div>
                    <div className="button mt-5" >
                        <button onClick={handleOnSubmit} className="btn btn-primary py-2" style={{ width: 390 }}>
                            Create Account
                        </button>
                    </div>
                    <p className='m-5'>
                        Already have an account?{" "}
                        <span
                            onClick={() => navigate('/')}
                            style={{ color: '#6C5CE7', cursor: 'pointer', fontWeight: '500' }}
                        >
                            Sign In
                        </span>
                    </p>
                </div>

            </div>
        </div>
    )
}

export default Registration
