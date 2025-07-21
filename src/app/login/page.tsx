'use client'

import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { SignInPage } from '@/components/ui/sign-in'

// Sample testimonials
const testimonials = [
  {
    avatarSrc: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&q=80",
    name: "Sarah Chen",
    handle: "@sarahdigital",
    text: "The dashboard analytics have transformed how we make decisions. Incredibly powerful yet intuitive."
  },
  {
    avatarSrc: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=400&h=400&q=80",
    name: "Marcus Johnson",
    handle: "@marcustech",
    text: "Real-time data visualization has never been easier. This platform is a game-changer for our team."
  },
  {
    avatarSrc: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&q=80",
    name: "David Martinez",
    handle: "@davidcreates",
    text: "The customization options and user management features are exactly what we needed. Excellent service!"
  },
];

export default function Login() {
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  // Check for existing token cookie on component mount
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await fetch('/api/dashboards', {
          credentials: 'include',
        })

        if (response.ok) {
          router.push('/home')
        }
      } catch (error) {
        console.error('Auth check failed:', error)
      }
    }

    checkAuth()
  }, [router])

  // Handle form submission
  const handleSignIn = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsLoading(true)
    setError('')

    const formData = new FormData(event.currentTarget)
    const username = formData.get('username')
    const password = formData.get('password')

    if (!username || !password) {
      setError('Both fields are required.')
      setIsLoading(false)
      return
    }

    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
        credentials: 'include',
      })

      const data = await response.json()

      if (response.ok) {
        console.log('Login successful:', data)
        router.push('/home')
      } else {
        setError(data.message)
      }
    } catch (err) {
      console.error('Error logging in:', err)
      setError('An error occurred during login.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <SignInPage
        title={
          <div className="flex flex-col items-center gap-6">
            <img
              src={process.env.NEXT_PUBLIC_LOGO_URL || '/images/logos/adflock_v2.png'}
              alt="AdFlock Logo"
              className="h-12 mb-4"
            />
            <span className="font-light tracking-tighter">Welcome Back</span>
          </div>
        }
        description="Sign in to access your dashboard and analytics"
        heroImageSrc="https://images.unsplash.com/photo-1642615835477-d303d7dc9ee9?w=2160&q=80"
        testimonials={testimonials}
        onSignIn={handleSignIn}
        onGoogleSignIn={() => {
          // Placeholder for future Google Sign-In implementation
          console.log('Google Sign-In not implemented yet')
        }}
        onResetPassword={() => {
          // Placeholder for future Password Reset implementation
          console.log('Password Reset not implemented yet')
        }}
        onCreateAccount={() => {
          // Placeholder for future Account Creation implementation
          console.log('Account Creation not implemented yet')
        }}
      />
      {error && (
        <div className="fixed top-4 left-1/2 transform -translate-x-1/2 bg-red-500 text-white px-6 py-3 rounded-lg shadow-lg">
          {error}
        </div>
      )}
      {isLoading && (
        <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center">
          <div className="bg-white p-4 rounded-lg shadow-lg">
            Loading...
          </div>
        </div>
      )}
    </div>
  )
} 