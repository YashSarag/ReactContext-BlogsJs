import React from 'react'
import { useState } from 'react';
import { createContext } from 'react';
import {baseUrl} from '../baseUrl'
// create context
export const AppContext = createContext();

function AppContextProvider({children}){
  const [loading,setLoading] = useState(false);
  const [posts,setPosts] = useState([]);
  const [page,setPage] = useState(1);
  const [totalPages,setTotalPages] = useState(null);
  
  async function fetchData(page = 1){
    setLoading(true);
    try{
        const response = await fetch(`${baseUrl}?page=${page}`);
        const data = await response.json();
        setPosts(data.posts);
        setTotalPages(data.totalPages)
    }
    catch(e){
        setPage(1);
        setTotalPages(null);
        setPosts([]);
    }
    setLoading(false);
  }

  function handlePageChange(page){
    setPage(page);
    fetchData(page);
  }

  const value = {
    loading,setLoading,posts,setPosts,page,setPage,totalPages,setTotalPages,fetchData,handlePageChange
  }

  return(
    <AppContext.Provider value={value}>
        {children}
    </AppContext.Provider>
  )
}

export default AppContextProvider