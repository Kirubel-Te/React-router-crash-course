import React from 'react'
import { useNavigate } from 'react-router-dom';

const NotFound = () => {
    const Navigate = useNavigate();

  return (
    <div>
      <h1>404 - Page Not Found</h1>
      <p>The page you are looking for does not exist.</p>
      <br/>
      <button onClick={()=>Navigate('/')}>Go to home page</button>   
    </div>
  )
}

export default NotFound
