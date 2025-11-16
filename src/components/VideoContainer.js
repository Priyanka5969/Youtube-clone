import React, { useEffect, useState } from 'react'
import {YOUTUBE_VIDEOS_API} from '../utils/constant'
import VideoCard from './VideoCard'
import { Link } from 'react-router-dom';
const VideoContainer = () => {
  const [videos, setVideos] = useState([]);
  useEffect(() => {
    getVideos();
  },[]);

  // const getVideos = async() => {
  //   const data = await fetch(YOUTUBE_VIDEOS_API);
  //   const json = await data.json();
  //   console.log(json.items,"itemmmmmmss");
  //   setVideos(json.items);
  // }

  
  const getVideos = async () => {
    try {
      const data = await fetch(YOUTUBE_VIDEOS_API);
      const json = await data.json();
      console.log(json.items, "itemmmmmmss");
      setVideos(json.items || []); // ensure it’s always an array
    } catch (error) {
      console.error("Error fetching videos:", error);
    }
  }

  // Wait for videos to load
  if (videos.length === 0) return <div>Loading videos...</div>;

  return (
    <div className='flex flex-wrap'>
      {
        videos.map((video) => (
          <Link to={"/watch?v=" + video.id} key={video.id}><VideoCard info={video} /></Link>
        ))
      }
    </div>
  )
}

export default VideoContainer