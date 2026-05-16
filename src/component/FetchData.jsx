import React, { useEffect } from 'react'
import axios from 'axios';

function FetchData() {
    const [loading, setLoading] = React.useState(true);
    const [post, setPost] = React.useState({})
    const [error, setError] = React.useState('');

    useEffect(() => {
        axios.get('https://jsonplaceholder.typicode.com/posts/1')
        .then(response => {
            setPost(response.data);
            setLoading(false);
        })
        .catch(error => {
            setLoading(false);
            setError('Something went wrong');
        })
    })
  return (
    <div>
        {loading ? 'Loading' : post.title}
        {error ? error : null}
    </div>
  )
}

export default FetchData