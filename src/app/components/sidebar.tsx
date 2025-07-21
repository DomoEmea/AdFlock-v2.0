import React from 'react'
import { useRouter } from 'next/navigation'

interface Dashboard {
  name: string
  embedID: string
}

interface TopBarProps {
  dashboards: Dashboard[]
  currentEmbedID: string | null
  setCurrentEmbedID: React.Dispatch<React.SetStateAction<string | null>>
}

const TopBar: React.FC<TopBarProps> = ({
  dashboards,
  currentEmbedID,
  setCurrentEmbedID,
}) => {
  const router = useRouter()

  const handleLogout = async () => {
    try {
      const response = await fetch('/api/logout', {
        method: 'POST',
        credentials: 'include',
      })
      if (response.ok) {
        router.push('/')
      } else {
        console.error('Logout failed')
      }
    } catch (error) {
      console.error('An error occurred during logout:', error)
    }
  }

  const handleModifyUsers = () => {
    setCurrentEmbedID('ManageUser')
  }

  return (
    <nav className="bg-white border-b border-gray-200 fixed w-full z-30 top-0 h-[64px]">
      <div className="h-full px-4 flex justify-between items-center">
        {/* Dashboard Navigation */}
        <div className="flex items-center space-x-4 overflow-x-auto flex-grow">
          {dashboards.map((dashboard) => (
            <button
              key={dashboard.embedID}
              onClick={() => setCurrentEmbedID(dashboard.embedID)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors whitespace-nowrap
                ${
                  currentEmbedID === dashboard.embedID
                    ? 'bg-[#FC8A3E] text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
            >
              {dashboard.name}
            </button>
          ))}
        </div>

        {/* Right-side Actions */}
        <div className="flex items-center space-x-4 ml-4">
          <button
            onClick={handleModifyUsers}
            className="px-4 py-2 bg-[#FC8A3E] text-white rounded-lg font-medium hover:bg-[#e6782e] transition-colors whitespace-nowrap"
          >
            Manage Users
          </button>
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-[#FC8A3E] text-white rounded-lg font-medium hover:bg-[#e6782e] transition-colors"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  )
}

export default TopBar
