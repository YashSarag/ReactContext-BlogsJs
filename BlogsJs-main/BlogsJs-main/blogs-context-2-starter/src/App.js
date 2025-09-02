import React, { useContext, useEffect } from 'react'
import NavBar from './components/NavBar'
import './App.css'
import Blogs from './components/Blogs'
import Loader from './components/Loader'
import Footer from './components/Footer'
import { AppContext } from './context/AppContext'
function App(){
  const {loading,posts,fetchData} = useContext(AppContext)
  useEffect(()=>{
    fetchData();
  },[])
  return (
    <div className='w-screen h-screen flex flex-col overflow-x-hidden overflow-y-auto relative'>
      <NavBar/>
      {
        posts.length === 0 ?
        (
          <div>No post available</div>
        ) :
        (
            
            loading ? (<Loader/>):(<Blogs/>)
            
        )
      }

      <Footer/>
    </div>
  )
}

export default App

//https://codehelp-blogs-context-1.netlify.app/