import React, { useState } from 'react'

const Signup = () => {
    const [formData,setFormData]=useState({
        name:"",
        email:"",
        password:"",
        confirmpassword:""
    });

    const[error,setErrors]=useState();
    const[success,setSuccess]=useState();

    const handleChange=(e)=>{
        const {name,value}=e.target;
        setFormData({...formData,[name]:value});
    };

    const handleSubmit=(e)=>{
        e.preventDefault();
        validateForm();
    }

    const validateForm=()=>{
        let newErrors={};

        if(!formData.name.trim()){
            newErrors.name="Name is required";
        }
        else if(formData.name.trim().length<3){
            newErrors.name="Atleast 3 characters"
        }
        if(!formData.email.trim()){
            newErrors.email="email is required";
        }
        else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.formData.email){
            newErrors.email="Enter the correct email "
        }

        if(!formData.password.trim()){
            newErrors.password="password is required";
        }
        else if(formData.password.trim().length<6){
            newErrors.password="Atleast 6 characters"
        }

        if(formData.confirmpassword!==formData.password){
            newErrors.confirmpassword="Password doesn't match";
        }

        setErrors(" ")
        if(objeck.keys(newErrors).length==0){
            setSuccess("Form submitted successfully")
            
        }else{
            setSuccess('');
        }
    };
  return (
    <div>
        <h2>Signup form</h2>
        <form onSubmit={handleSubmit}>
        
         <div>
          <label>Name:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />
          {error?.name && <p style={{ color: "red" }}>{error.name}</p>}
        </div>
        <div>
            <label>Email</label>
            <input
            type="text"
            name='Email'
            value={formData.email}
            onChange={handleChange}
            />
            {error?.email && <p style={{color:"red"}}>{error.email}</p>} 
        </div>
            <div>
                <label>
                    Password
                </label>
                <input
                type="text"
                name="Password"
                value={formData.password}
                onChange={handleChange}
                />
                {error?.password && <p style={{color:"red"}}>{error.password}</p>}
            </div>

            <div>
                <label>Confirm Password</label>
                <input
                type="text"
                name='Confirm password'
                value={formData.confirmpassword}
                onChange={handleChange}
                />
                {error?.confirmpassword && <p style={{color:"red"}}>{error.confirmpassword}</p>}

            </div>

        </form>
        {success && <p style={{color:"green"}}>{success}</p>}
      
    </div>
  )
}

export default Signup
