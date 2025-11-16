import React from 'react'

const VideoCard = ({info}) => {
  console.log(info,"info");
  const {snippet , statistics} = info;
  const {channelTitle, title, thumbnails} = snippet;
  return (
    <div className='p-2 m-2 w-72 shadow-lg'>
        <img className="rounded-lg" alt="thumbnail" src={thumbnails.medium.url}></img>
        <ul>
            <li className='font-bold'>{title || "title"}</li>
            <li>{channelTitle || "description"}</li>
            <li>{statistics.viewCount || 2} Views</li>
        </ul>
    </div>
  )
}

export default VideoCard