import React, { useState } from 'react'
import moment from 'moment'
import './movielist.css'
import { useContext } from 'react'
import { ListContext } from '../mainlayout/MainLayout'
function MovieList() {
  const {selectedBtn, isLoading, error, initialVideos} = useContext(ListContext)
  console.log(selectedBtn, isLoading,error, initialVideos)

   
  return (
  
 
  
     
   <div style={{marginTop:'75px'}} className='movielist'>
    <h2><span>{selectedBtn}</span> videos</h2>
    {isLoading && <h1>Loading...</h1>}    
    {error && <h1>error</h1>}
      {initialVideos?.length > 0 && (
        <>
      
      <section>
      {initialVideos.map(video => <Video video={video} key={video.id.videoId}/>)}
      </section>
      
      </>
    )
      }
    </div>
  
  
  )
  
}

export default MovieList

function Video({video}){
  return(
    <div className="card">
      <div className="video-card">
        <iframe src={`https://www.youtube.com/embed/${video.id.videoId}`} ></iframe>
        
      </div>
      <div className="text">
       
        <div className="chanel-image">
        <img src={video.snippet.thumbnails.default.url} alt="" />
      </div>
       
        <span className='title'>{video.snippet.title.slice(0,50)}</span>
       </div>
      
        <div className="channel-title">{video.snippet.channelTitle}
          <i class="fa-solid fa-circle-check" style={{color:'gray', fontSize:'10px', marginLeft:'5px'}}></i>
          </div>
        <div className='description'>{video.snippet.description.slice(0,100)}</div>
        <div className="published">{moment(video.snippet.publishedAt).fromNow()}</div>
      
    </div>
  )
}
/*<img src={video.snippet.thumbnails.default.url} alt={video.snippet.title} />*/ 