    
    import './singlemovie.css'
    import { Link } from 'react-router-dom'

export default function SingleMovieElement(props){

 

 

 

    return(
      <>
        <div className='Main'>
           
             <ul className='movieAbout'>
              <h1>{props.title}</h1>
              <img src={props.image} alt='' className='movieCover'/>
              <h2 className='watch-link'>
              <Link to={`/Movies/${props.id}/Stream`} className='Link'>
          watch now
          </Link>
          </h2>
              <p className='movieDescription'>{props.premise}</p>
              <div className='extra-details'>
            <p>Director: <strong>{props.director}</strong></p>
            <h4>Genre: {props.genre}</h4>
            </div>
            </ul>
            </div>
             <div>
        </div>
        </>
    )
}