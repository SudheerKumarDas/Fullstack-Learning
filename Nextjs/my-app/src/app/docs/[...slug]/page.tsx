import React from 'react'

const docs = {
  javascript: {
    title: "JavaScript Introduction",
    description: "Welcome to JavaScript.",
  },

  "javascript/methods": {
    title: "JavaScript Methods",
    description: "Learn JavaScript methods.",
  },

  "javascript/methods/map": {
    title: "Map Method",
    description: "Learn how map() works.",
  },
};

const page = async ({params,}:{params: Promise <{slug:string[]}>}) => {
    const { slug } = await params;
    const slugPath = slug.join("/");
    const doc = docs[slugPath as keyof typeof docs];
    if(!doc){
        return <h1>Documentation Not Found</h1>
    }
  return (
    <div>
        <h1>{doc.title}</h1>
        <p>{doc.description}</p>
    </div>
  )
}

export default page
