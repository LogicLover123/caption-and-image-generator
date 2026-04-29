import React from "react";
import axios from "axios";
import {useNavigate} from "react-router-dom";


const CretePost =() => {

  const navigate = useNavigate();

  const handleSubmit = (e) => {

    e.preventDefault()

    const formData = new FromData(e.target);

    axios.post("http://localhost:3000/posts", formData)
    .then((res) =>
    {

      navigate("/feed")
    })

    .catch((err) => {

      console.log(err);
      alert("Error Creating Post")
    })


  }
   
  return (

    <section className= "create-post-section">
      <h1>Create post</h1>

      <form onSubmit= {handleSubmit} >

          <input type="file"  name="image" accept="image/*" />
          <input type="text " name="caption"  placeholder="Enter caption" required />
          <button type="submit">Submit</button>

      </form>
    </section>
  )

}


export default CretePost;

