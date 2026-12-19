import Image from "next/image";
import { Suspense } from "react";

async function getPosts() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  const posts = await res.json();
  return posts;
}

async function Posts() {
  const posts = await getPosts();
  return (
      <main>
          {posts.map((post: any) => (
            <div key={post.id} className="p-2 m-2 border-2">
              <h2>{post.title}</h2>
              <br />
              <p>{post.body}</p>
              <br />
            </div>
          ))}
      </main>
  )
}

export default async function Home() {
  return (
    <div>
      <h1 className="text-center mt-1">Lesson 6 Data fetching in Nextjs</h1>
      <Suspense fallback={<p>Loading posts ...</p>}>
        <Posts/>
      </Suspense>
    </div>
  );
}
