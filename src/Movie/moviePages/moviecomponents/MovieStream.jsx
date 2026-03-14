import { useParams } from "react-router-dom"
import { DUMMY_MOVIES } from "../../../Dummy";

import './MovieStream.css'
export default function MovieStream(){

 const {id} = useParams()




 const url = DUMMY_MOVIES.find(u => u.id === id)
 const {title} = DUMMY_MOVIES.find(movie => movie.id === id)

if (!url) {
  return <p>Movie not found!</p>
}

    return(
        <div className="StreamPage">
        <div className="react-player">
        <h2 className="titlefont">{title}</h2>
      <iframe className="video" title="movie" src={url.MovieUrl}>  </iframe>
        </div>
       
        </div>
    )
}

//     <video controls className="video">
           // <source src={ url.MovieUrl} type="video/mp4"/>
         // </video> in the case of an actual movie file
  