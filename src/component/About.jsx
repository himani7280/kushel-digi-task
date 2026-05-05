import React, { useContext } from 'react'
import { BioContext } from './PlaceContex'

const About = () => {
    const {data,setData} =useContext(BioContext)


     const updateData=()=>{
        setData({
            ...data,
            name:"himani",
            age:23,
            city:"noida"
        })
     }
  return (
    <div>
       <h1>my all data</h1>

<h1 className='text-red bg-blue-100 mx-10'>{data.name}</h1>
<h1>{data.age}</h1>
<h1>{data.city}</h1>
      <button  className="bg-green-400" onClick={updateData}>update data</button>

    </div>
  )
}

export default About