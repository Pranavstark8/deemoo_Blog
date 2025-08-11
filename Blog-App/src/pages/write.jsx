import React, { useState } from 'react';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import axios from 'axios';
import { useNavigate, useLocation } from 'react-router-dom';
import moment from 'moment';

const Write = () => {

  const state = useLocation().state;
  const [value, setValue] = useState(state ?.title || "");
  const [title, setTitle] = useState(state ?.description || "");
  const [file, setFile] = useState(null);
  const [cat, setCat] = useState(state ?.cat || "");
  const Navigate = useNavigate();

  const upload = async () => {
    try{
      const formData = new FormData();
      formData.append('file', file);
      formData.append('title', title);
      const res = await axios.post("/api/upload", formData);
      return res.data;
    }catch(err){
      console.log(err);
    }
  };

  const handleClick = async (e) => {
    e.preventDefault();
    const imgUrl = await upload();
    try {
      state ? await axios.put(`/api/posts/${state.id}`,{
        title,
        description: value,
        img: file ? imgUrl : "",
        cat,
      }): await axios.post("/api/posts",{
        title,
        description: value,
        img: file ? imgUrl : "",
        cat,
        date: moment().format("YYYY-MM-DD HH:mm:ss"),
      });
      Navigate("/");
      
    } catch (err) {
      console.log(err);
    }

  };

  return (
    <div className="add">
      <div className="content">
        <input type="text" value={title} placeholder="Title" onChange={e => setTitle(e.target.value)}/>
        <div className="editorcontainer">
            <ReactQuill theme="snow" value={value} onChange={setValue}/>
        </div>

      </div>
      <div className="menu">
        <div className="item">
          <h1>Publish</h1>
          <span>
            <b>Status:</b> Draft
          </span>
          <span>
            <b>Visibility:</b> Public
          </span>
          <input type="file" id="file" style={{ display: 'none' }} name ="" onChange={e => setFile(e.target.files[0])}/>
          <label className="file" htmlFor="file">Upload Image</label>
          <div className="buttons">
            <button className="save">Save as a draft</button>
            <button className="publish" onClick={handleClick}  >Publish</button>
          </div>
        </div>
        <div className="item">
          <h1>Category</h1>
          <input type="radio" name="cat" value="art" id="art" onChange={e => setCat(e.target.value)}/>
          <label htmlFor="art">Art</label>
          <input type="radio" name="cat" value="science" id="science" onChange={e => setCat(e.target.value)}/>
          <label htmlFor="science">Science</label>
          <input type="radio" name="cat" value="technology" id="technology" onChange={e => setCat(e.target.value)}/>
          <label htmlFor="technology">Technology</label>
          <input type="radio" name="cat" value="history" id="history" onChange={e => setCat(e.target.value)}/>
          <label htmlFor="history">History</label>
          <input type="radio" name="cat" value="cinema" id="cinema" onChange={e => setCat(e.target.value)}/>
          <label htmlFor="cinema">Cinema</label>
          <input type="radio" name="cat" value="anime" id="anime" onChange={e => setCat(e.target.value)}/>
          <label htmlFor="anime">Anime</label>
        </div>

      </div>
    </div>
  );
};

export default Write;