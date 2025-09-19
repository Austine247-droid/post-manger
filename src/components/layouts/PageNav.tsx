import type { Dispatch, SetStateAction } from 'react'

interface ChildProps {
  setIsOpen: Dispatch<SetStateAction<boolean>>
}

const PageNav = ({ setIsOpen }: ChildProps) => {
  return (
    <nav className="flex justify-between items-center p-4 bg-gray-800 text-white w-full px-20">
      <h1 className="text-2xl">Post Manager App</h1>
      <div className="w-1/3 flex rounded-full overflow-hidden shadow-2xl border-2 border-gray-600 p-4 outline-none focus:outline-none focus:ring-0">
        <input type="text" placeholder="Search..." className="flex-1" />
      </div>
      <button
        className="text-md px-12 py-4 rounded-full bg-gray-600 cursor-pointer"
        onClick={() => setIsOpen(true)}
      >
        Add post
      </button>
    </nav>
  )
}

export default PageNav
