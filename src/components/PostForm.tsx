import { useEffect, useState } from 'react'
import type { Post } from '../interfaces'
interface PostFormProps {
  OnaddPost: (title: string, body: string) => void
  setIsOpen: (open: boolean) => void
  editingPost: Post | null
  OnhandleUpdate: (id: number, title: string, body: string) => void
}
export const PostForm = ({ OnaddPost, setIsOpen, editingPost, OnhandleUpdate }: PostFormProps) => {
  const [form, setForm] = useState({ title: '', body: '' })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!form.title.trim() || !form.body.trim()) return

    // // const newPost = {
    // //   title: form.title.trim(),
    // //   body: form.body.trim(),
    // console.log(newPost)
    // }
    if (editingPost) {
      OnhandleUpdate(editingPost.id, form.title, form.body)
    } else {
      OnaddPost(form.title.trim(), form.body.trim())
    }

    setForm({ title: '', body: '' })
    setIsOpen(false)
  }

  useEffect(() => {
    if (editingPost) {
      setForm({
        title: editingPost.title,
        body: editingPost.body,
      })
    }
  }, [editingPost])
  return (
    <div className="fixed inset-0 bg-gray-500 bg-opacity-50 flex justify-center items-center">
      <div className="bg-white rounded-lg p-8 shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Add New Post</h2>

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="title" className="block text-gray-700 font-medium mb-2">
              Title
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={form.title}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter post title"
              required
            />
          </div>

          <div className="mb-4">
            <label htmlFor="body" className="block text-gray-700 font-medium mb-2">
              Body
            </label>
            <textarea
              id="body"
              name="body"
              value={form.body}
              onChange={handleChange}
              rows={4}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter post content"
              required
            />
          </div>

          <div className="flex justify-between items-center">
            <button
              type="button"
              className="px-6 py-2 bg-gray-400 text-white rounded-lg hover:bg-gray-500 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
            >
              Add Post
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
