import React, { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useFetch } from '../../hooks/useFetch'
import moment from 'moment'
import './searchbar.css'
function SearchBar() {
    const {id} = useParams()


    console.log(id)
    const {videos, isLoading, error} = useFetch(`search?part=snippet&q=${id}`)

  return (
    <div style={{marginTop:'75px'}} className='serchlist'>
    
    {isLoading && <h1>Loading...</h1>}    
    {error && <h1>error</h1>}
      {videos?.length > 0 && (
        <>
      
      <section>
      {videos.map(video => <Video video={video} key={video.id.videoId}/>)}
      </section>
      
      </>
    )
      }
    </div>
  )
}

export default SearchBar

function Video({video}){
  return(
    <div className="card">
      <div className="video-card">
        <iframe src={`https://www.youtube.com/embed/${video.id.videoId}`} frameborder="0"></iframe>
        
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