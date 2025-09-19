import type { Post } from '../interfaces'
import { PostCard } from './common/PostCard'
// Interface for a single post

// Props for HomePage
interface HomePageProps {
  post: Post[]
  OnhandleDelete: (id: number) => void
  OnhandleUpdate: (id: number, title: string, body: string) => void
}
const HomePage = ({ post, OnhandleDelete, OnhandleUpdate }: HomePageProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 mt-4 gap-x-4">
      {post.map(post => (
        <PostCard
          id={post.id}
          title={post.title}
          body={post.body}
          OnhandleDelete={OnhandleDelete}
          OnhandleUpdate={OnhandleUpdate}
        />
        // <div key={post.id}>
        //   <h1>{post.title}</h1>
        //   <p>{post.body}</p>
        // </div>
      ))}
    </div>
  )
}

export default HomePage
