import React, { useEffect, useState } from 'react'
import ChatMessage from './ChatMessage'
import { useDispatch , useSelector } from 'react-redux';
import {addMessages} from '../utils/chatSlice';
const LiveChat = () => {

  const dispatch = useDispatch();
  const [liveMessage, setLiveMessage] = useState("");

  const chatMessages = useSelector((store) => store.chat.messages);
 let j =1;
  useEffect(()=>{


        const i = setInterval(() => {
            dispatch(
                addMessages({
                    name: "piyu vishe",
                    message: "hello guys one two three!!!"
                })
            )
        }, 2000);

        return () => clearInterval(i);
  },[]);  

  return (
    <>
        <div className='ml-2 p-2 border border-black bg-slate-100 rounded-lg h-[600px] overflow-y-auto flex flex-col-reverse'>
            
            {chatMessages.map((c,i) => (
                <ChatMessage key={i} name={c.name} message={c.message} j={j++}/>
            ))}
        </div>
        <form className='w-5/5 p-2 ml-2 my-2 border border-black'
            onSubmit={(e) => {
                e.preventDefault();
                dispatch(addMessages({
                    name: "priyanka vishe",
                    message: liveMessage
                }))
            }}
        >
            <input value={liveMessage} onChange={(e) => setLiveMessage(e.target.value)} className="w-96" type="text"/>
            <button className='px-2 mx-2 bg-green-100'>Send</button>
        </form>
    </>
  )
}

export default LiveChat