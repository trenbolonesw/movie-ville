
import { DUMMY_MOVIES } from "../../Dummy"
import './GenreMenu.css'
import { useState } from "react";
import { NavLink } from "react-router-dom"
export default function GenreMenu(props){

  const [DropDown,setDropDown] = useState(false)

 function open(){
    setDropDown(
        true
    )
 }
 function close(){
    setDropDown(false)
 }
 
 function getuniqueGenres(movies){
    const allGenres = movies.map(movie =>
        movie.genre.trim()
    )
    
    const uniqueGenres = [...new Set(allGenres)]
    return (uniqueGenres)
 }
 

    const genre = getuniqueGenres(DUMMY_MOVIES)
   
  
 

    return(
        <>
         <div>
           
           <h4 className=
          {`${"Menu-Links"} ${DropDown ? "dropdown": 'dropdownhidden'}`}>
           <NavLink to="/" exact='true'>All</NavLink>

          {genre.map((genre,index) => (
            <ul key={index}>
            <NavLink to={`/Genres/${genre}`}>
            {genre}
            </NavLink>
            </ul>
          ))}
           <button onClick={close}>close</button>
           </h4>
           {
               !DropDown &&
          <h2><button onClick={open} className="genrebutton">Genres</button></h2>
            }
        </div>
        </>
    )
}