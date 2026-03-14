export default function Header(props){
 return (
  <>
  <div className={props.class}>
    <div className={props.classtwo}>
    <img src={props.image} height={props.height} width={props.width} alt="main icon for website"/>
    <h3 className={props.titleclass}>
      
        {props.title}
    </h3>
    </div>
    {props.children}
  
  </div>
  </>
 )
}