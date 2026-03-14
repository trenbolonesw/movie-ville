import Header from "../components/header";
import image from '../../images/favicon1.png'
import Input from "../components/UiComponents/input";
import { Outlet } from "react-router-dom";
import { useState } from "react";
import './Layout.css'
import GenreMenu from "../../Movie/GenreComponents/GenreMenu";
export default function Layout(){

 

 const [DropDown,setDropDown] = useState(true)

 function open(){
    setDropDown(
        false
    )
 }
 function close(){
    setDropDown(true)
 }



    return (
        <>
        <div className="layout">
        <Header 
       
        image={image}
        height={70} 
        width={70}
        titleclass={`title`} 
        class={`HeaderLayout`} 
        classtwo={`header`}
         >  
         
         
  <div className="genreMenu">
            <GenreMenu Close={close} Drop={DropDown} open={open} DropDownClass='dropdown' Hide="dropdownhidden"/>
            </div>
            <div className="search">
               
           <Input/>
               </div>
               <div > <h1 className="account">account</h1></div>
        
     

            
       </Header>
         <Outlet/>
         </div>
        </>
    )
}