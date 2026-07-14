import axios from 'axios';
import React, { useState } from 'react'
import EntryNavigation from './EntryNavigation';

const AddEntry = () => {
    const [input, setInput] = useState({
    
            name: "",
            dept: "",
            sem: "",
            course: "",
            systemNumber: "",
            loginTime: "",
            logoutTime: "",
            date: ""
        }
  )
const [message, setMessage] = useState("");
const [error, setError] = useState("");

const inputHandler = (event) => {
    setInput({ ...input, [event.target.name]: event.target.value });
};

const readValues = () => {
    console.log(input);

    axios.post("http://localhost:3000/add", input)
        .then((response) => {
            console.log(response.data);
            alert("Car added successfully");
        })
        .catch((err) => {
            console.log(err.response.data);
            console.log(err.response.status);
        })
}
return (
    <div>
        <EntryNavigation/>
        <div className="container mt-4">
      <div className="card shadow p-4">
        <h2 className="text-center mb-4">Add Lab Entry</h2>

        

        <div className="row g-3">
          <div className="col-md-6">
            <label>Name </label>
            <input
              type="text"
              className="form-control"
              name="name"
              value={input.name}
              onChange={inputHandler}
            />
          </div>

          <div className="col-md-6">
            <label>Department</label>
            <select name="dept" id="" className="form-control" value={input.dept} onChange={inputHandler}>
                <option value="">--SELECT--</option>
                <option value="MCA">MCA</option>
                <option value="MBA">MBA</option>
                <option value="IMCA">IMCA</option>
            </select>
            
          </div>

          <div className="col-md-6">
            <label>Semester</label>
            <input
              type="text"
              className="form-control"
              name="sem"
              value={input.sem}
              onChange={inputHandler}
            />
          </div>

           <div className="col-md-6">
            <label>Course</label>
            <input
              type="text"
              className="form-control"
              name="course"
              value={input.course}
              onChange={inputHandler}
            />
          </div>

          

         

          <div className="col-md-6">
            <label>System Number </label>
            <input
              type="text"
              className="form-control"
              name="systemNumber"
              value={input.systemNumber}
              onChange={inputHandler}
            />
          </div>

         

          <div className="col-md-6">
            <label>Login Time</label>
            <input
              type="text"
              className="form-control"
              name="loginTime"
              value={input.loginTime}
              onChange={inputHandler}
            />
          </div>
          <div className="col-md-6">
            <label>Logout Time</label>
            <input
              type="text"
              className="form-control"
              name="logoutTime"
              value={input.logoutTime}
              onChange={inputHandler}
            />
          </div>
          <div className="col-md-6">
            <label>Date</label>
            <input
              type="text"
              className="form-control"
              name="date"
              value={input.date}
              onChange={inputHandler}
            />
          </div>


          <div className="col-12 text-center">
            <button className="btn btn-primary" onClick={readValues}>
              Add Lab Entry
            </button>
          </div>
        </div>
      </div>
    
    </div>


    </div>
)
}

export default AddEntry