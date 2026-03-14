import SingleMovieElement from "../moviePages/moviecomponents/SingleMovie";
import { DUMMY_MOVIES } from "../../Dummy";
import { useParams } from "react-router-dom";
export default function SingleMovie(){

 const {id} = useParams()

 const {title,movieCover,description,director,genre} = DUMMY_MOVIES.find(e => e.id === id)
 

    return(
        <SingleMovieElement 
        id={id} title={title} 
        image={movieCover} premise={description} 
        director={director} genre={genre}/>
    )
}