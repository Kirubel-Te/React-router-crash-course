import React from 'react'
import { useLoaderData, useNavigate } from 'react-router-dom'
import { Link } from 'react-router-dom';

const Jobs = () => {
    const navigate = useNavigate();
    const jobsData = useLoaderData();
  return (
    <div>
      {jobsData.map(job => (
        <div key={job.id} style={{border: '1px solid black', margin: '10px', padding: '10px'}} onClick={() => navigate(`/jobs/${job.id}`)}>
            <Link>
                <h3>{job.title}</h3>
                <p>{job.location}</p>
            </Link>
            
        </div>
      ))}
    </div>
  )
}

export default Jobs

export const JobsLoader = async() => {

    const res = await fetch('http://localhost:5000/jobs');
    const data = await res.json();
    return data;
}
