import React, { useRef } from 'react'
import { useState } from 'react'
import "./search.css"
import { useNavigate } from 'react-router-dom'
function Search({changeId}) {
  const navigate = useNavigate()
  const myRef = useRef(null)
    const [text, setText] = useState('')
console.log(text)
    function changeText(e){
      setText(e.target.value)
      
      

    }

function sendMessage(e){
  changeId(text)
  e.preventDefault();
  navigate(`/search/${text}`)
  myRef.current.value='';


}

  return (
    <div className='header'>
        <div className="logo"><img src="./logo/movie.png" alt="" /></div>
        <form className="search" onSubmit={sendMessage}><input type="text" ref={myRef} placeholder='Search...' onChange={changeText} /><i class="fa-solid fa-magnifying-glass"></i></form>
    </div>
  )
}

export default Search