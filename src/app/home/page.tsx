// Enable React client-side rendering
'use client'

// Import necessary dependencies and components
import React, { useEffect, useState } from 'react'
import TopBar from '../components/topbar' // Import TopBar component
import EmbedDashboard from '../components/EmbedDashboard' // Import EmbedDashboard component
import ManageUsers from '../components/manageUsers' // Import Header component

// Define the structure of a Dashboard object
interface Dashboard {
  name: string // Name of the dashboard
  embedID: string // Unique identifier for embedding the dashboard
}

// Main Test component
const Parent: React.FC = () => {
  // State to hold the list of dashboards fetched from the API
  const [dashboards, setDashboards] = useState<Dashboard[]>([])
  // State to hold the current embed ID for the selected dashboard
  const [currentEmbedID, setCurrentEmbedID] = useState<string | null>(null) // Shared state

  // useEffect to fetch dashboards when the component mounts
  useEffect(() => {
    const fetchDashboards = async () => {
      try {
        // Make a request to fetch a list of dashboards the user has access to
        const response = await fetch('/api/dashboards', {
          credentials: 'include', // Include cookies for authentication
        })

        // Check if the response is successful
        if (response.ok) {
          const data = await response.json() // Parse the JSON response
          setDashboards(data.dashboards) // Update the state with fetched dashboards

          // Set the default embed ID to the first dashboard's embedID if available
          if (data.dashboards.length > 0) {
            setCurrentEmbedID(data.dashboards[0].embedID)
          }
        } else {
          console.error('Failed to fetch dashboards') // Log error if the response is not OK
        }
      } catch (error) {
        console.error('Error fetching dashboards:', error) // Log errors during the fetch operation
      }
    }

    fetchDashboards() // Call the fetch function on component mount
  }, []) // Empty dependency array ensures this runs only once

  return (
    <div className="h-screen overflow-hidden">
      {/* Fixed top bar */}
      <div className="fixed top-0 left-0 right-0 z-50">
        <TopBar
          dashboards={dashboards}
          setCurrentEmbedID={setCurrentEmbedID}
          currentEmbedID={currentEmbedID}
        />
      </div>

      {/* Main content */}
      <div className="h-[calc(100vh-64px)] mt-[64px]">
        {currentEmbedID === 'ManageUser' ? (
          <div className="h-full">
            <ManageUsers />
          </div>
        ) : (
          currentEmbedID && (
            <div className="h-full">
              <EmbedDashboard embedID={currentEmbedID} />
            </div>
          )
        )}
      </div>
    </div>
  )
}

// Export the Test component for use in other parts of the application
export default Parent
