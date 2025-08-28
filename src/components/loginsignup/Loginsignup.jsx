import React, { useState } from 'react'
import "./Loginsignup.css"
function Loginsignup() {
    const [action, setaction] = useState("Login");
    return (
        <div>
            <div className='container'>
                <div className='header'>
                    <div className="text">{action}</div>

                </div>

                <div className="inputs">
                    {action === "Login" ? <div></div> : <div className="input">
                        <img src="" alt="" />
                        <input type="text" placeholder='Name' />
                    </div>}

                    <div className="input">
                        <img src="" alt="" />
                        <input type="email" placeholder='Email Id' />
                    </div>
                    <div className="input">
                        <img src="" alt="" />
                        <input type="password" placeholder='password' />
                    </div>
                </div>
                {action === "Signup" ? <div></div> : <div className="forget-password">Lost password?<span>click here!</span></div>}

                <div className="submit-con">
                    <div
                        className={action === "Signup" ? "submit gray" : "submit"}
                        onClick={() => { setaction("Signup") }}
                    >
                        Signup
                    </div>

                    <div
                        className={action === "Login" ? "submit gray" : "submit"}
                        onClick={() => { setaction("Login") }}
                    >
                        Login
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Loginsignup
