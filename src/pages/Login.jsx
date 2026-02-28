import React, { useState } from 'react';
import { login } from "../features/AuthSlice";
import { useDispatch } from "react-redux";
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [formdata, setFormdata] = useState({
    username: "",
    job: "",
  });

  const handleInput = (e) => {
    const { name, value } = e.target;
    setFormdata((prev) => ({ ...prev, [name]: value }));
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(login(formdata));
    setFormdata({
      username: "",
      job: "",
    });
    navigate("/");
  }
  return (
    <div className='min-h-screen flex justify-center items-center'>
      <form onSubmit={handleSubmit} action="" className='flex flex-col p-3 shadow-xl gap-3'>
        <input onInput={handleInput} value={formdata.username}
          name="username"
          className='border outline-0 rounded border-gray-400' type="text" placeholder='UserName' />
        <input onInput={handleInput} value={formdata.job}
          name="job"
          className='border outline-0 rounded border-gray-400' type="text" placeholder='Job' />
        <button className='bg-orange-500 text-white text-xl rounded'>
          Login
        </button>

      </form>

    </div>
  )
}

export default Login