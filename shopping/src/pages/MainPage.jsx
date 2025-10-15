import React from 'react'
import Header from '../shoppingfolder/components/Header'
import Banner from '../shoppingfolder/components/Banner'
import Collection from '../shoppingfolder/components/Collection'
import Footer from '../shoppingfolder/components/Footer'
import {Gents,Ladies} from '../Data'
import { useState } from 'react'
import WomanCollection from '../shoppingfolder/components/WomanCollection'


const MainPage = () => {
  
  const[gentsFashion,setGentsFashion]=useState(Gents)
  const[ladiesFashion,setLadiesFashion]=useState(Ladies)
  console.log(Ladies)
  return ( 
    
    <div>
        <Header/>
        <Banner/>
        <Collection gentsFashion={gentsFashion} />
        <WomanCollection ladiesFashion={ladiesFashion}/>
        <Footer/>
    </div>
  )
}

export default MainPage