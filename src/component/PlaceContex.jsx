import React, { useState } from 'react'
import { createContext } from 'react'
 export const BioContext =createContext();

const PlaceContex = ({children}) => {

    // const myNmae ="himani";
    // const myAge=21;
    const [data,setData]=useState({
        name:"suthar",
        age:23,
        city:"jaipur"
    })
  return (
    <div>
        <BioContext.Provider value={{data,setData}}>
            {children}
        </BioContext.Provider>
    </div>
  )
}

export default PlaceContex