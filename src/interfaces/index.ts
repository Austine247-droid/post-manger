import type { Dispatch, SetStateAction } from 'react'

export interface LayoutProps {
  children: React.ReactNode
  title: string
}

export interface LayoutWithToggleProps extends LayoutProps {
  setIsOpen: Dispatch<SetStateAction<boolean>>
}

export interface PostProps {
  userId: number
  id: number
  title: string
  body: string
}

export interface Post {
  id: number
  title: string
  body: string
}

export interface PostCardProps {
  post: Post[]
}
