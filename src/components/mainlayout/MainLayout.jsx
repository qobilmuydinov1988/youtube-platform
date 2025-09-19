import React, { useState } from 'react'
import { Outlet, Link } from 'react-router-dom'
import NavLink from '../navlink/NavLink'
import MovieList from '../movielist/MovieList'
import { useFetch } from '../../hooks/useFetch'
import "./layout.css"

import { createContext } from 'react'
export const ListContext = createContext(null)
function MainLayout({id}) {
  
   const [url, setUrl] = useState('search?part=snippet&order=date&q=New')
 

   

  const {videos, isLoading, error} = useFetch(url)


  
  const [selectedBtn, setSelectedBtn] = useState("New")
  

  
  
  function changeActiveBtn(buttonType){
    setSelectedBtn(buttonType)


  }

   function changeVideos(newUrl){

    setUrl(newUrl)

  
  }
  return (
    <div className='layout'>
      <nav>
    <NavLink selectedBtn={selectedBtn} changeActiveBtn={changeActiveBtn} changeVideos={changeVideos} id={id}/>
      </nav>
      <section>
    <ListContext.Provider value={{selectedBtn, initialVideos:videos, isLoading, error}}>
        <Outlet/>
   </ListContext.Provider>
      </section>
    </div>
  )
}

export default MainLayout
