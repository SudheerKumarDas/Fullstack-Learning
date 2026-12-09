import React from 'react';
import { Suspense } from 'react';

async function getUsers(id:string) {
    const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
    console.log(id);
    console.log(res);
    return res.json();
}

async function UserDetails({ params } : {params : Promise <{id:string}>}) {
    const {id} = await params;
    console.log(id);
    const user = await getUsers(id);
    console.log(user);
  return (
    <div>
        <h1>User : {id}</h1>
        <h2> Name : {user.name}</h2>
        <p> Email: {user.email}</p>
    </div>
  )
}

const page = async ({params,}:{params: Promise <{id:string}>}) => {
  return (
    <div>
        <h1>User Details Page</h1>
        <Suspense fallback={<p>Loading user</p>}>
            <UserDetails params={params} />
        </Suspense>
    </div>
  )
}

export default page