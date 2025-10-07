import React from 'react'
import { useLoaderData } from 'react-router-dom'

const JobDetails = () => {

    const jobDetailsData = useLoaderData();

  return (
    <div>
        <h1>Job Detail Pages</h1>
        <h2>{jobDetailsData.title}</h2>
        <p>{jobDetailsData.location}</p>
    </div>
  )
}

export default JobDetails


export const jobDetailsloader = async ({params}) => {
    const {id} = params;
    const res = await fetch(`http://localhost:5000/jobs/${id}`);
    if(!res.ok){
        throw Error('Could not find the job details for that id')
    }
    const data = await res.json();
    
    return data;
}