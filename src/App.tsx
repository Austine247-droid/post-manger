import Layout from './components/layouts/Layout'
import HomePage from './components/HomePage'
import { useEffect, useState } from 'react'
import { PostForm } from './components/PostForm'
import type { Post, PostProps } from './interfaces'

export const App = () => {
  const [post, setPost] = useState<PostProps[]>([])
  const [isOpen, setIsOpen] = useState<boolean>(false)
  const [editingPost, setEditingPost] = useState<Post | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=10')
        if (!res.ok) throw new Error('Failed to fetch the data')
        const data = await res.json()
        console.log(data)
        setPost(data)
      } catch (error) {
        console.error(error)
      }
    }
    fetchData()
  }, [])

  {
    /*POST REQUEST */
  }
  // Function to create a new post and update the UI using a POST REQUEST
  const addPost = async (title: string, body: string) => {
    // 1. Send a POST request to the API with the new post data
    const res = await fetch('https://jsonplaceholder.typicode.com/posts', {
      method: 'POST', // HTTP method to create a new resource
      body: JSON.stringify({ title, body }), // Convert JS object -> JSON string
      headers: { 'Content-Type': 'application/json' }, // Tell server we’re sending JSON
    })

    // 2. Wait for the response and parse it into a JS object
    const data = await res.json()

    // 3. Update local state so UI shows the new post immediately
    //    - prev => previous state (array of old posts)
    //    - [...prev, data] = spread old posts + new post at the end
    setPost(prev => [...prev, data])
    // Update UI immediately
  }

  {
    /*DELETE REQUEST */
  }
  // Function to delete a post by its ID using a DELETE REQUEST
  const handleDelete = async (id: number) => {
    try {
      // 1 Send a DELETE request to the API endpoint for the specific post
      // The URL includes the post ID to tell the server which post to remove
      const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
        method: 'DELETE', // HTTP method indicating we want to remove a resource
      })

      // 2 Check if the response was successful
      // res.ok is true for HTTP status codes 200–299
      if (!res.ok) {
        throw new Error('Failed to delete post') // Throw error if deletion failed
      }

      // 3 Update local state to remove the deleted post from the UI immediately
      // We filter out the post with the matching ID from the current posts array
      setPost(prev => prev.filter(post => post.id !== id))
    } catch (error) {
      // 4 Catch any errors that occurred during the fetch or state update
      // Log them for debugging purposes
      console.error(error)
    }
  }

  const handleUpdate = async (id: number, title: string, body: string) => {
    try {
      // 1 Send PUT request to update the post on the server
      const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, title, body }),
      })

      const updatedPost = await res.json()

      // 2 Update local state so the UI immediately reflects the changes
      setPost(prevPosts => prevPosts.map(post => (post.id === id ? updatedPost : post)))
      setEditingPost({ id, title, body })
    } catch (error) {
      console.error('Failed to update post:', error)
    }
  }

  return (
    <Layout title="post manager" setIsOpen={setIsOpen}>
      <HomePage post={post} OnhandleDelete={handleDelete} OnhandleUpdate={handleUpdate} />
      {isOpen && (
        <PostForm
          OnaddPost={addPost}
          setIsOpen={setIsOpen}
          editingPost={editingPost}
          OnhandleUpdate={handleUpdate}
        />
      )}
    </Layout>
  )
}
