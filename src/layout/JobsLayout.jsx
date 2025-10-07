import React from 'react'
import { Outlet } from 'react-router-dom'

const JobsLayout = () => {
  return (
    <div>
      <h2>Job openings</h2>
      <p>Lists of current job opening of our company</p>
      <Outlet />
    </div>
  )
}

export default JobsLayout
