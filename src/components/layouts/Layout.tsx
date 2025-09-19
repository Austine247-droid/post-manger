import { useEffect } from 'react'
import PageNav from './PageNav'
import type { LayoutWithToggleProps } from '../../interfaces'

const Layout = ({ title, children, setIsOpen }: LayoutWithToggleProps) => {
  useEffect(() => {
    document.title = title
  }, [title])
  return (
    <>
      <PageNav setIsOpen={setIsOpen} />
      <main>{children}</main>
    </>
  )
}

export default Layout
