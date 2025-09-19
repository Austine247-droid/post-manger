import type { Post } from '../../interfaces'
interface PostCardProps extends Post {
  OnhandleDelete: (id: number) => void // delete function
  OnhandleUpdate: (id: number, title: string, body: string) => void // update function
}
export const PostCard = ({ id, title, body, OnhandleDelete, OnhandleUpdate }: PostCardProps) => {
  return (
    <div className="border-1 p-4 mb-4 rounded-md shadow-lg">
      <h1 className="text-xl">Title: {title}</h1>
      <p className="py-4">Body: {body}</p>
      <button
        className="bg-red-500 text-white py-1 px-3 rounded cursor-pointer"
        onClick={() => OnhandleDelete(id)}
      >
        Delete
      </button>
      <button
        className="bg-yellow-500 text-white py-1 px-3 rounded cursor-pointer ml-2"
        onClick={() => OnhandleUpdate(id, title, body)}
      >
        Edit
      </button>
    </div>
  )
}
