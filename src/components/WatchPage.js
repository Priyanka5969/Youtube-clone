import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { closeMenu } from '../utils/appSlice';
import { useSearchParams } from 'react-router-dom';
import CommentsContainer from './CommentsContainer';
import LiveChat from './LiveChat';

const WatchPage = () => {
  const [searchParams] = useSearchParams();
  console.log(searchParams.get("v"));
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(closeMenu());
  },[]);
  return (
    <div className='flex flex-col'>
      <div className='flex'>
        <div className='w-3/5 mb-4'>
            <iframe width="100%" height="600" src={"https://www.youtube.com/embed/"+ searchParams.get("v")} title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
        </div>
        <div className='w-2/5'>
          <LiveChat/>
        </div>
      </div>
      <div className='w-3/5'>
        <CommentsContainer/>
      </div>
    </div>
  )
}

export default WatchPage