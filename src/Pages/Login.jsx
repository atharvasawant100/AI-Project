import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'


const Login = () => {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    let navigate = useNavigate()

    const handleLogin = (e) => {
        const user = JSON.parse(localStorage.getItem("user"));

        if (!user) {
            alert("User Not Found")
            return
        }

        if (user.email == email && user.password == password) {
            alert("Login Successfull")
            navigate("/dashboard")
        }
        else {
            alert("User Email & Password Not Matched")
        }
    }

    return (
        <>
            <div className='d-flex justify-content-center'>
                <div className='container d-flex m-5 justify-content-center'>
                    <div className="page1">
                        <div className="register-left">
                            <img
                                src="/images/Banner2.png"   // <-- put your uploaded image here
                                alt="Signup Banner"
                                className="illustration rounded img-fluid p-0 m-0"
                            />
                        </div>
                    </div>
                    <div className='ms-2 page2 p-4 mt-5'>
                        <h2>Welcome Back</h2>
                        <p>Sign In to continue generating AI-powered</p>
                        <p>interview  question</p>
                        <div className='input mt-5'>
                            <label htmlFor="" className='mt-3'>Email</label>
                            <div className="input-group mb-3">
                                <span className="input-group-text">
                                    <i className="bi bi-envelope"></i>
                                </span>
                                <input type="text" name='email' className="border p-2 rounded" style={{ width: 350 }} placeholder="Enter Your Email Address" onChange={(e) => setEmail(e.target.value)} />
                            </div>
                            <label htmlFor="" className='mt-3'>Password</label>
                            <div className="input-group mb-3">
                                <span className="input-group-text">
                                    <i className="bi bi-lock"></i>
                                </span>
                                <input type="text" name="password" className="border p-2 rounded" style={{ width: 350 }} placeholder="Enter Your Password" onChange={(e) => setPassword(e.target.value)} />
                            </div>
                        </div>
                        <div className="button mt-5" >
                            <button onClick={handleLogin} className="btn btn-primary py-2" style={{ width: 390 }}>
                                Log In
                            </button>
                        </div>
                        <p  className='m-5'>
                            Don't have an account?{" "}
                            <span
                                onClick={() => navigate('/registration')}
                                style={{ color: '#6C5CE7', cursor: 'pointer', fontWeight: '500' }}
                            >
                                Sign Up
                            </span>
                        </p>
                    </div>

                </div>
            </div>
        </>
    )
}

export default Login
