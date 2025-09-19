import React, { useState } from "react";
import { useParams } from "react-router-dom";
import './navlink.css'
import { color } from "../../variable";
import { useFetch } from "../../hooks/useFetch";
import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";
function NavLink({selectedBtn, changeActiveBtn, changeVideos, id}) {
  const location= useLocation()
  const navigate = useNavigate()
let path = location.pathname
  
  const [buttons, setButtons] = useState(initialValue)

  
  function changecategoryVideo(btnType){
  
    navigate('.')
    changeActiveBtn(btnType);
    
    
    changeVideos(`search?part=snippet&q=${btnType}`)
  
  }

  console.log(selectedBtn)
  return (
  <div className="navbar">
    {buttons.map((button)=>(
      <>
      <button key={button.type} onClick={()=>{changecategoryVideo(button.type)}} style={{backgroundColor:selectedBtn===button.type && path=="/" ? color.brown:"white", color:selectedBtn===button.type && path=="/" ? "white" : color.brown}}>
        
        <span>{button.type}</span>
        <i className={button.icon}></i>
      
      
      </button>
      </>
    ))} 

  </div>
  );
}

export default NavLink;
const initialValue = [
   { type: "New", icon: "fa-solid fa-house" },
  { type: "Movie", icon: "fa-solid fa-clapperboard" },
  { type: "Live", icon: "fa-brands fa-bilibili" },
  { type: "Gaming", icon: "fa-solid fa-gamepad" },
  { type: "Education", icon: "fa-solid fa-user-graduate" },
  { type: "Sport", icon: "fa-solid fa-dumbbell" },
  { type: "Comedy", icon: "fa-solid fa-masks-theater" },
  { type: "Podcast", icon: "fa-solid fa-microphone" },
  { type: "Fashion", icon: "fa-solid fa-shirt" },
  { type: "Gym", icon: "fa-solid fa-dumbbell" },
  { type: "Beauty", icon: "fa-solid fa-face-grin-squint-tears" },
  { type: "Music", icon: "fa-solid fa-music" },
];
