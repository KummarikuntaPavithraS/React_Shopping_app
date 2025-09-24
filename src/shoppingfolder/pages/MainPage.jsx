import React ,{useState} from 'react';
import Header from '../components/Header'
import Footer from '../components/Footer'
import Banner from '../components/Banner'
import Collections from '../components/Collections'
import WomanCollection from '../components/WomanCollection'
import {Gents} from '../data'
import {Ladies} from '../data'

const MainPage=()=>{

    const [gentsFashion,setGentsFashion]=useState(Gents);
    const [LadiesFashion,setLadiesFashion]=useState(Ladies);
    return (
        <div>
            <Header/>
            <Banner/>
            <Collections gentsFashion={gentsFashion}/>
            <WomanCollection LadiesFashion={LadiesFashion}/>
            <Footer/>
        </div>
    )
}

export default MainPage;