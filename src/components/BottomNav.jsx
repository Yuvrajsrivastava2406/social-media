import React, { use } from 'react'
import { RiHome5Line } from 'react-icons/ri';
import { FiSearch } from 'react-icons/fi';
import { FaRegPlusSquare } from "react-icons/fa";
import { FaRegUser } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';

const BottomNav = () => {
    const navigate = useNavigate();
  return (
    <>
    <div className="bottomNav flex items-center justify-between px-[10px] fixed bottom-0 right-0 left-0 w-screen h-[50px] bg-[#121212]">
        <i className='text-[23px] cursor-pointer ' onClick={() => navigate('/')}><RiHome5Line /></i>
        <i className='text-[23px] cursor-pointer '><FiSearch /></i>
        <i className='text-[23px] cursor-pointer 'onClick={() => navigate('/create')}><FaRegPlusSquare /></i>
          <i className='text-[23px] cursor-pointer '><FaRegHeart /></i>
        <i className='text-[23px] cursor-pointer 'onClick={() => navigate('/profile/'+localStorage.getItem("userId"))}><FaRegUser /></i>
      
    </div>
    </>
  )
}

export default BottomNav
