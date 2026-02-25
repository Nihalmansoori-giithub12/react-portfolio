import React, { useState, useEffect } from 'react'
import Card from '../components/Card'

export default function OnlineDelivery() {
    const [data, setData] = useState([]);
    const fetchOnlineDelivery = async () => {
    const response = await fetch('http://localhost:5000/top-restaurant-chains')
      const apiData = await response.json();
      setData(apiData);
  
    }
    useEffect(
      () => {
        fetchOnlineDelivery();
      }, []
    )
  return (
    <div className='max-w-[1200px] mx-auto px-2 '> 
    <div className="flex my-3 items-center justify-between">
      <div className="text-[25px] font-bold"> Restaurant with online food delivery in Sikandrabad</div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
  {
    data.map((d, i) => (
      <Card key={i} {...d} />
    ))
  }
</div>
    </div>
  )
}
