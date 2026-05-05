import React from 'react'
import { useContext } from 'react'
import { BioContext } from './PlaceContex'

const Home = () => {

    const {myNmae,myAge}=useContext(BioContext)
  return (
    <div>
        <h1>my context</h1>
        <h2>{myNmae}</h2>
        <h3>{myAge}</h3>
    </div>
  )
}

export default Home