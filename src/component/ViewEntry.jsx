import axios from 'axios'
import React, { useEffect, useState } from 'react'
import EntryNavigation from './EntryNavigation'

const ViewEntry = () => {
    const [data,changeData]=useState([])

    const fetchData =()=>{

        axios.get("http://localhost:3000/view").then(
            (response)=>{
                changeData(response.data)
            }
        ).catch()

    }
    useEffect(
        ()=>{
            fetchData()
        },[]
    )

  return (
    <div>
        <EntryNavigation/>
        <div className="container mt-4">
      <h2 className="text-center mb-4">View Lab Entry</h2>

        <table className="table table-bordered table-striped table-hover">
          <thead className="table-dark">
            <tr>
              <th>Name</th>
              <th>Department</th>
              <th>Semester</th>
              <th>Course</th>
              <th>System Number</th>
              <th>Login Time</th>
              <th>Logout Time</th>
              <th>Date</th>
              
            </tr>
          </thead>

          <tbody>
            {data.map((value, index) => (
              <tr key={index}>
                <td>{value.name}</td>
                <td>{value.dept}</td>
                <td>{value.sem}</td>
                <td>{value.course}</td>
                <td>{value.systemNumber}</td>
                <td>{value.loginTime}</td>
                <td>{value.logoutTime}</td>
                <td>{value.date}</td>
               
              </tr>
            ))}
          </tbody>
        </table>
      


        </div>






    </div>
  )
}

export default ViewEntry