import React from 'react'

export default function Card(props) {
  return (
    <div className={`${props.width} shrink-0 mb-3`}>
        <div className=' group h-[182px] rounded-[15px] overflow-hidden relative'>
            <img className='group-hover:scale-110 duration-150 object-cover w-full h-full' src={"http://localhost:5000/images/" +props.image} alt="" />
            <div className='image-overlay absolute w-full h-full top-0 flex items-end p-2 text-[16px] md:text-[25px] font-bold text-white tracking-tighter'>
              {props.offer}
            </div>
            
        </div>
        <div className='m-3 text-md md:text-x1 font-bold'>
          {props.title}
        </div>
        <div>
          <Start className='inline'/> {props.rating} 
          <span className='ml-2'>{props.minTime} - {props.maxTime} mins</span>
        </div>
        <div className='text-slate-700'>
          {props.name}
          <br/>
          {props.place}
        </div>
    </div>
  )
}

const Start = (props) =>{
  return(
    
    <svg className={props.className}  width="20" height="20" viewBox="0 0 20 20">
    <defs>
      <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#1ba672" />
        <stop offset="100%" stopColor="#0f8a5f" />
      </linearGradient>
    </defs>
  
    <circle cx="10" cy="10" r="9" fill="url(#grad1)" />
  
    <path
      d="M10 14.5L6.8 16.2L7.5 12.8L5 10.5L8.4 10L10 7L11.6 10L15 10.5L12.5 12.8L13.2 16.2Z"
      fill="white"
    />
  </svg>
  
  

  )
}