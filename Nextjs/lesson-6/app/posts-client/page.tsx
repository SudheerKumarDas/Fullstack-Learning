"use client";
import { useState, useEffect } from "react"

const ClientPosts = () => {
    const [loading, setLoading] = useState(true);
    const [posts, setPosts] = useState([]);

    useEffect(() => {
      async function getPosts() {
        const res = await fetch('https://jsonplaceholder.typicode.com/posts');
        const posts = await res.json();
        setPosts(posts);
        setLoading(false);
      }
        getPosts();
    }, []);

    if(loading){
        return <h1>Loading ...</h1>
    }
    
  return (
    <div>
        {
            posts.map((post:any)=>(
                <div key={post.id} className="p-2 m-2 border-2">
                    <h1 className="text-2xl">{post.title}</h1>
                    <p>{post.body}</p>
                </div>
            ))
        }
    </div>
  )
}

export default ClientPosts