import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";

// const posts = [
//   {
//     id: 1,
//     title: "Attack on Titan – Final Battle",
//     desc: "The fate of humanity rests on the Survey Corps as they face their most dangerous enemy yet.",
//     img: "https://cdn.myanimelist.net/images/anime/10/47347.jpg"
//   },
//   {
//     id: 2,
//     title: "Demon Slayer: The Mugen Train",
//     desc: "Tanjiro and his friends board the Mugen Train to face a demon that has caused countless disappearances.",
//     img: "https://cdn.myanimelist.net/images/anime/1704/106947.jpg"
//   },
//   {
//     id: 3,
//     title: "Naruto Shippuden – The Return of Sasuke",
//     desc: "Naruto continues his journey to bring back his best friend and rival, Sasuke Uchiha.",
//     img: "https://cdn.myanimelist.net/images/anime/5/17407.jpg"
//   },
//   {
//     id: 4,
//     title: "One Piece – Wano Arc",
//     desc: "Luffy and the Straw Hat Pirates fight alongside samurai to free the Wano Country from Kaido’s tyranny.",
//     img: "https://cdn.myanimelist.net/images/anime/6/73245.jpg"
//   }
// ];


const Home = () => {

  const [posts, setPosts] = useState([]);

  const cat = useLocation().search;



  useEffect(() => {
    const fetchPosts = async () => {
      try{
        const res = await axios.get(`/api/posts${cat}`);
        setPosts(res.data);
      }catch(err){
        console.log(err);
      }
    };
    fetchPosts();
  }, []);

  const getText = (html) => {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    return doc.body.textContent;
  };
  return (
    <div className="home">
      <div className="posts">
        {posts.map(post=>(
          <div className="post" key={post.id}>
            <div className="img">
              <img src={`../upload/${post.img}`} alt="" />
            </div>
            <div className="content">
              <a className="link"  to={`/post/${post.id}`}>
                <h1>{post.title}</h1>
              </a>
              <p>{getText(post.description)}</p>
              <button>Read More</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;

