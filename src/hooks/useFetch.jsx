import axios from "axios";
import { useEffect, useState } from "react";
const instance = axios.create({
  baseURL: "https://youtube-v3-lite.p.rapidapi.com",
});

export function useFetch(myUrl) {
  const [videos, setVideos] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
 
  
  
  useEffect(() => {
    async function getData(myUrl) {
       setVideos('')
      setIsLoading(true);
     
      try {
        const response = await instance.get(`/${myUrl}`, {
   
      headers: {
    'x-rapidapi-key': '80c2d9b671msh89c712cc72b9af8p1f54cajsnce786248d04c',
    'x-rapidapi-host': 'youtube-v3-lite.p.rapidapi.com'
  }
        });
        setVideos(response.data.items);
      } catch (err) {
        setError(err);
        console.log(err);
      } finally {
        setIsLoading(false);
      }
    }
    getData(myUrl);
  }, [myUrl]);
  return { videos, isLoading, error};
}
