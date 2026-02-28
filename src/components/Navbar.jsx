import React from 'react'
import { Link } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux';
import { logout } from "../features/AuthSlice"

const Navbar = () => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  return (
    <div className='flex justify-between p-2 bg-gray-300'>
      <div className='text-red-400 text-xl '>Brand</div>
      <div className='flex gap-3'>
        <Link to={"/"}>Home</Link>
        {
          user ? <button onClick={() => {
            dispatch(logout());
          }}>Logout</button> :

            <Link to={"/login"}>Login</Link>
        }
      </div>
    </div>
  )
}

export default Navbar