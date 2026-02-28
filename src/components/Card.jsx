import React from 'react'

export const Card = ({ x }) => {
    return (
        <div className='shadow-xl flex flex-col justify-center items-center'>
            <img src={x.image} width={'150'} alt="" />
            <h1 className='font-bold text-gray-500'>{x.title}</h1>
            <p className='font-bold text-gray-600 text-xl'>₹ {x.price}</p>
        </div>
    )
}
