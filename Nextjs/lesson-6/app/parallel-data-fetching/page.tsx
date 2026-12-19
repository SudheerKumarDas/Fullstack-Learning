async function getUsers() {
    const res = await fetch('https://jsonplaceholder.typicode.com/users/1');
    const users = await res.json();
    return users;
}

async function getPosts() {
    const res = await fetch('https://jsonplaceholder.typicode.com/posts');
    const posts = await res.json();
    return posts;
}

async function getComments() {
    const res = await fetch('https://jsonplaceholder.typicode.com/comments');
    const comments = await res.json();
    return comments;
}

const ParallelDataFetching = async () => {
    const [users, posts, comments] = await Promise.all([
        getUsers(),
        getPosts(),
        getComments()
    ])
  return (
    <div>
        <h1>User: {users.name}</h1>
        <h2>Posts: {posts.length}</h2>
        <h2>Comments: {comments.length}</h2>
    </div>
  )
}

export default ParallelDataFetching