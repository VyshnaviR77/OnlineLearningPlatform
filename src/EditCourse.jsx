import React, { useState } from 'react'
import Header from './Header'
import axios from 'axios';
import { Link } from 'react-router-dom';


function EditCourse({ editCourse }) {
    const [editInput, setEditInput] = useState({
        name: editCourse?.name || "",
        description: editCourse?.description || "",
        category: editCourse?.category || "",
        instructor: editCourse?.instructor || "",
        duration: editCourse?.duration || "",
        price: editCourse?.price || "",
        image:editCourse?.image||""

    })
    console.log(editInput);

    const handleEdit = async (id) => {
        try {
            const result = await axios.put(`https://onlinecourse-8xys.onrender.com/addcousre/${id}`, editInput)
            alert("CousreUpdated Successfully")
            console.log(result);


        }
        catch (err) {
            console.log(err);

        }
    }


    return (
        <div>
            <div>
                <Header />
                <div className="container text-center my-5">
                    <h2>
                        Edit cousre
                    </h2>
                    <div className="row">
                        <div className="col-lg-4"></div>
                        <div className="col-lg-4 border rounded shadow mt-5 p-5">
                            <div className='mt- pt-2'>
                                <input
                                    type="text"
                                    className='form-control '
                                    placeholder='cousre name'
                                    onChange={(e) => setEditInput({ ...editInput, name: e.target.value })}
                                    value={editInput?.name}
                                />
                                <br />
                                <input
                                    type="text"
                                    className='form-control'
                                    placeholder='Description'
                                    onChange={(e) => setEditInput({ ...editInput, description: e.target.value })}
                                    value={editInput?.description}


                                />
                                <br />

                                <select
                                    onChange={(e) => setEditInput({ ...editInput, category: e.target.value })}
                                    value={editInput?.category}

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
                                    onChange={(e) => setEditInput({ ...editInput, instructor: e.target.value })}
                                    value={editInput?.instructor}

                                    type="text"
                                    placeholder='intructor name'
                                    className='form-control mt-3'
                                />
                                <br />
                                <input
                                    onChange={(e) => setEditInput({ ...editInput, duration: e.target.value })}
                                    value={editInput?.duration}

                                    type="text"
                                    placeholder='Duration '
                                    className='form-control mt-3'
                                />
                                <br />
                               
                                
                                <input
                                    onChange={(e) => setEditInput({ ...editInput, price: e.target.value })}
                                    value={editInput?.price}

                                    type="text"
                                    placeholder='Price '
                                    className='form-control mt-3'
                                />
                                <br />
                                <input
                                    type="text"
                                    placeholder="Image URL"
                                    className="form-control mt-3"
                                    value={editInput.image || ""}
                                    onChange={(e) => setEditInput({ ...editInput, image: e.target.value })}
                                />


                                <button onClick={() => handleEdit(editCourse?.id)} className='btn btn-success mt-3'>Submit</button>
                                <Link to="/Cousre">
                                    <button className='btn btn-primary ms-4 mt-3' >View Cousres</button></Link>
                            </div>
                        </div>

                        <div className="col-lg-4"></div>

                    </div>
                    <div>

                    </div>
                </div>

            </div>
        </div>
    )
}

export default EditCourse
