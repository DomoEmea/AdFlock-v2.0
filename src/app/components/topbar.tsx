'use client'

import React from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/neon-button'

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
    <nav className="bg-white border-b border-gray-200 w-full h-[64px] shadow-sm">
      <div className="h-full px-4 flex justify-between items-center">
        {/* Dashboard Navigation */}
        <div className="flex items-center gap-4 overflow-x-auto">
          {dashboards.map((dashboard) => (
            <Button
              key={dashboard.embedID}
              onClick={() => setCurrentEmbedID(dashboard.embedID)}
              variant={currentEmbedID === dashboard.embedID ? "solid" : "default"}
              size="default"
              align="left"
              className="whitespace-nowrap"
            >
              {dashboard.name}
            </Button>
          ))}
        </div>

        {/* Right-side Actions */}
        <div className="flex items-center gap-4 ml-8">
          <Button
            onClick={handleModifyUsers}
            variant="solid"
            size="default"
            align="center"
            className="whitespace-nowrap"
          >
            Manage Users
          </Button>
          <Button
            onClick={handleLogout}
            variant="solid"
            size="default"
            align="center"
          >
            Logout
          </Button>
        </div>
      </div>
    </nav>
  )
}

export default TopBar 