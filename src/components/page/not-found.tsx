import { Link, useLocation } from '@tanstack/react-router'
import { useEffect } from 'react'
import { ArrowLeftIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'

export const NotFound = () => {
  const location = useLocation()

  useEffect(() => {
    console.log(`Not found: ${location.pathname}`)
  }, [location.pathname])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="text-center">
        <h1 className="text-[12rem] font-bold mb-4">404</h1>
        <p className="text-xl text-gray-600 mb-4">Oops! Page not found</p>
        <Button variant="outline" className="gap-2">
          <ArrowLeftIcon className="w-4 h-4" />
          <Link to="/"> Return to Home </Link>
        </Button>
      </div>
    </div>
  )
}
