
import MovieList from "./moviecomponents/MovieList";
import { DUMMY_MOVIES } from "../../Dummy";
import './allmovies.css'
export default function MoviePage(){



    return(
        <div>
           
           <MovieList DUMMY={DUMMY_MOVIES} Cover='Cover' movie="movie" Link="Link" title="title" moviesPage="moviesPage" /> 
         <h1 style={{color:'white'}}>see more</h1>
        </div>
    )
}


//css list:movie,Link,title