import React, { useState } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MainLayout from "./components/mainlayout/MainLayout";
import MovieList from "./components/movielist/MovieList";
import SearchBar from "./components/searchbar/SearchBar";
import "./App.css";
import Search from "./components/search/Search";

function App() {
  const [id, setId] = useState('')


  function changeId(id){
      setId(id)
  
     }
console.log(Math.random())

  

  const router = createBrowserRouter([
    {
      path: "/",
      element: (
      <>
      <Search changeId={changeId}/>
      <MainLayout id={id}/>
      
      </>
      ),

      children: [
        {
          index: true,
          element:  <MovieList />,
        },
        {
          path:'search/:id',
          element: <SearchBar/>
        }
      ],
    },
  ]);
  return (
    <>
     
      <RouterProvider router={router} />
    </>
  );
}

export default App;
