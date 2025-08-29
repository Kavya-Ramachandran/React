import React, { useContext, useEffect, useState } from 'react';
import { UserContext } from './Usercontext';
import './userform.css';
import { useNavigate } from 'react-router-dom';

const UserForm = () => {
  const { state, dispatch } = useContext(UserContext);
  const { formData, errors, isEditing } = state;
  const navigate=useNavigate();

  const[submitted,setsubmitted]=useState(false);
  const handleChange = e => {
    const { name, value } = e.target;
    dispatch({ type: 'UPDATE_FIELD', field: name, value });
  };

  const canSubmit =
    Object.values(formData).every(v => v.trim()) &&
    Object.values(errors).every(err => !err);

  const handleSubmit = e => {
    e.preventDefault();
    if (!canSubmit) return alert('Please fill out all fields correctly.');
    dispatch({ type: isEditing ? 'UPDATE_USER' : 'SUBMIT_FORM' });

    setsubmitted(true);
  };
  useEffect(()=>{
    if(submitted){
      navigate('/users');
      setsubmitted(false);
    }
  })


  return (
    <form onSubmit={handleSubmit}>
      <h2>{isEditing ? 'Edit User' : 'Add User'}</h2>

      <div><input name="name" 
      placeholder="Name"
       value={formData.name} 
       onChange={handleChange}  />
      {errors.name && <span className="error">{errors.name}</span>}</div>

      <div><input name="email"
       placeholder="Email" 
       value={formData.email}
        onChange={handleChange} />
      {errors.email && <span className="error">{errors.email}</span>}</div>

      <div><input name="password" 
      type="password" 
      placeholder="Password" 
      value={formData.password}
        onChange={handleChange} 
        disabled={isEditing} />
        {errors.password && <span className="error">{errors.password}</span>}</div>

      <div><input name="confirmPassword" 
      type="password"
       placeholder="Confirm Password"
        value={formData.confirmPassword}
         onChange={handleChange} 
         disabled={isEditing} />
        {errors.confirmPassword && <span className="error">{errors.confirmPassword}</span>}</div>

      <div>
        <button type="submit" 
        disabled={!canSubmit}>
          {isEditing ? 'Update User' : 'Add User'}
        </button>
        {isEditing && <button type="button" onClick={() => dispatch({ type: 'CANCEL_EDIT' })}>Cancel</button>}
      </div>
    </form>
  );
};

export default UserForm;
