import React, { useState } from 'react'
import Header from './Header'
import axios from 'axios';
import { Link } from 'react-router-dom';


function Addcousre() {
  const [add, setAddCousre] = useState({
    name: "",
    description: "",
    category: "",
    instructor: "",
    duration: "",
    price: "",
    image: " "

  })
  console.log(add);

  // add
  const addCousre = async () => {
    try {
      const result = await axios.post("https://onlinecourse-8xys.onrender.com/addcousre", add)
      alert("Data Added Successfully")
      console.log(result);
      // console.log(result.data);

      setAddCousre({
        name: "",
        description: "",
        category: "",
        instructor: "",
        duration: "",
        price: "",
        level: "",
        image: ""

      })


    }
    catch (err) {
      console.log(err);


    }
  }

  return (
    <div>
      <Header />
      <div className="container text-center my-5">
        <h2>
          Add cousre
        </h2>
        <div className="row">
          <div className="col-lg-4"></div>
          <div className="col-lg-4 border rounded shadow mt-5 p-5">
            <div className='mt- pt-2'>
              <input
                type="text"
                className='form-control '
                placeholder='cousre name'
                value={add.name}
                onChange={(e) => setAddCousre({ ...add, name: e.target.value })} />
              <br />
              <input
                type="text"
                className='form-control'
                placeholder='Description'
                value={add.description}
                onChange={(e) => setAddCousre({ ...add, description: e.target.value })}
              />
              <br />

              <select
                value={add.category}
                onChange={(e) => setAddCousre({ ...add, category: e.target.value })}
                className="form-control ">
                <option value="">Select Category</option>
                <option value="Web Development">Web Development</option>
                <option value="Data Science">Data Science</option>
                <option value="Programming">Programming</option>
                <option value="AI & ML">AI & ML</option>
                <option value="Design">Design</option>
              </select>
              <br />
              <input
                type="text"
                placeholder='intructor name'
                className='form-control mt-3'
                value={add.instructor}
                onChange={(e) => setAddCousre({ ...add, instructor: e.target.value })} />
              <br />
              <input
                type="text"
                placeholder='Duration '
                className='form-control mt-3'
                value={add.duration}
                onChange={(e) => setAddCousre({ ...add, duration: e.target.value })} />
              <br />

              <input
                type="text"
                placeholder='Price '
                className='form-control mt-3'
                value={add.price}
                onChange={(e) => setAddCousre({ ...add, price: e.target.value })} />
              <br />

              {/* Image URL input */}
              <input
               type="text"
               placeholder='Image Url'
                className="form-control mb-3"
                value={add.image} onChange={(e) => setAddCousre({ ...add, image: e.target.value })} />

              {/* Preview */}
              {add.image && <img src={add.image} alt="preview" className="img-fluid mb-3" style={{ height: "150px" }} />}


              <button onClick={() => addCousre()} className='btn btn-success mt-3'>Submit</button>
              <Link to={"/Cousre"}>
                <button className='btn btn-primary mt-3 ms-5'>View Cousre</button>
              </Link>
            </div>
          </div>

          <div className="col-lg-4"></div>

        </div>
        <div>

        </div>
      </div>

    </div>

  )
}

export default Addcousre
