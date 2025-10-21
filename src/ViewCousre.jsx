import React, { useEffect } from 'react'
import Header from './Header'
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
// import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
 import { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function ViewCousre({ setCourse }) {
  
const [details,setDetails]=useState([])
useEffect(()=>{
  getDetails()
},[])

 const getDetails=async()=>{
  try{
    const result = await axios.get("https://onlinecourse-8xys.onrender.com/addcousre")
    console.log(result.data);
    setDetails(result.data)
  }
   
   catch(err){
    console.log("error is geting");
    
   }
  
 }
 const deleteCoures=async(id)=>{
   console.log("Deleting id:", id);
  try{
    await axios.delete(`https://onlinecourse-8xys.onrender.com/addcousre/${id}`);
    // console.log(result);
    alert("Deleted Succesfully")
    getDetails()
    
  }
  catch(err){
    console.log(err);
    
  }

 }
  
  return (
    <div>
      <Header />
      <div className="container text-center my-5">

        <h1> Our Courses </h1>
        <p> Explore top courses and boost your skills. </p>
      </div>
      <div className="container">
      <div className='row  '>
        { 
        details.length>0?(
          details.map(item=>(
            <div className="col-lg-4 mt-4" key={item.id}>  
              <Card className='rounded shadow' sx={{ maxWidth: 345 }}>
                
                <CardContent>
                  {item.image && (
                    <img src={item?.image}
                     alt={item.name}
                      style={{ width: "100%", height: "200px", objectFit: "cover", marginBottom: "10px" }} />
                  )}
                  <Typography variant="h6" sx={{ fontWeight: "bold", mb: 1 }}>
                    {item?.name}
                  </Typography>

                  <Typography variant="body2" sx={{ color: "text.secondary", mb: 1 }}>
                    {item?.description}
                  </Typography>

                  <Typography variant="subtitle2" sx={{ color: "#555", mb: 0.5 }}>
                    Category: <span style={{ fontWeight: "500" }}>{item?.category}</span>
                  </Typography>

                  <Typography variant="subtitle2" sx={{ color: "#555", mb: 0.5 }}>
                    Instructor: <span style={{ fontWeight: "500" }}>{item?.instructor}</span>
                  </Typography>

                  <Typography variant="subtitle2" sx={{ color: "#555", mb: 1 }}>
                    Duration: <span style={{ fontWeight: "500" }}>{item?.duration}</span>
                  </Typography>

                  <Typography variant="h6" sx={{ color: "gold", fontWeight: "bold" }}>
                    <i className="fa-solid fa-dollar-sign"></i> {item?.price}
                  </Typography>
                </CardContent>
                <CardActions sx={{ display: "flex", justifyContent: "flex-end" }}>
                  <button onClick={() => deleteCoures(item?.id)} className='btn btn-danger btn-sm'>
                    <i className="fa-solid fa-trash"></i>
                  </button>
                  <Link to='/Edit'>
                    <button onClick={() => setCourse(item)} className='btn btn-primary btn-sm'><i class="fa-solid fa-pen-to-square"></i></button>
                  </Link>
                </CardActions>

              </Card>
            </div>
            
          ))
        ):
        <h2>Cousres Not find</h2>

          
}


        </div>
      </div>
    </div>

  )
}

export default ViewCousre
