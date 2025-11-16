import React, { useEffect, useState } from 'react'
import {useDispatch, useSelector} from 'react-redux';
import { toggleMenu } from '../utils/appSlice';
import {YOUTUBE_SEARCH_API} from '../utils/constant'
import { cacheResults } from '../utils/searchSlice';

const Head = () => {
  const dispatch = useDispatch();
  const searchCache = useSelector((store) => store.search);
  const [searchQuery, setsearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);


  useEffect(()=>{
    const timer = setTimeout(()=>{
      if(searchCache[searchQuery]){
        setSuggestions(searchCache[searchQuery]);
      }else{
        if(searchQuery){
          searchvaluechange();
        }
      }
    },200);

    return () => {
      clearTimeout(timer);
    }
  },[searchQuery]);

  const searchvaluechange = async() => {
    try {
      const data = await fetch(YOUTUBE_SEARCH_API + searchQuery);
      const json = await data.json();
      setSuggestions(json[1]);

      dispatch(cacheResults(
        {
          [searchQuery] : json[1]
        }
      ))
    } catch (error) {
      console.error("Error fetching search suggestions:", error);
      setSuggestions([]);
    }
  }

  const toggeleMenuBar = () => {
    dispatch(toggleMenu());
  }
  return (
    <div className="grid grid-cols-3 items-center p-2 shadow-md">
      {/* Left: Menu + Logo */}
      <div className='flex items-center space-x-2'>
        <img onClick={() => {
              toggeleMenuBar();
          }}
          className='h-6 cursor-pointer'
          alt="menu"
          src="https://www.svgrepo.com/show/506800/burger-menu.svg"
        />
        <img
          className='h-14 w-24 cursor-pointer'
          alt="logo"
          src="https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/youtube-logo-icon.png"
        />
      </div>

      {/* Center: Search */}
      <div className='flex justify-center items-center space-x-2'>
        <div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setsearchQuery(e.target.value)}
          className='border rounded-l-md p-1 w-64'
          placeholder="Search"
          onFocus={() => setShowSuggestions(true)}
          onBlur={() => setShowSuggestions(false)}
        />
        <button className='bg-gray-200 px-3 py-1 rounded-r-md hover:bg-gray-300'>
          Search
        </button>

        { showSuggestions && (
          <div className='absolute bg-white py-2 px-2 w-64 shadow-lg border border-gray-100'>
          <ul>
            {suggestions.map((s) => (
              <li key={s}  className="p-1 hover:bg-gray-100 cursor-pointer">
                {s}
              </li>
            ))}
          </ul>
        </div>
        )}
        </div>
      </div>

      {/* Right: User Icon */}
      <div className='flex justify-end'>
        <img
          className='h-8 w-15  cursor-pointer'
          alt="user"
          src="https://static.vecteezy.com/system/resources/previews/019/879/186/non_2x/user-icon-on-transparent-background-free-png.png"
        />
      </div>
    </div>
  )
}

export default Head
