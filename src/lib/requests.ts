import { points, simplePoints } from '../content/points'
import { SimplePoint } from '../types'

const STORAGE_KEY = 'new_organization_points'
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000'

const getStoredPoints = (): SimplePoint[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : []
  } catch (error) {
    console.error('Error reading from localStorage:', error)
    return []
  }
}

/**
 * Get points from Salesforce API (if available) or fallback to local data
 */
export const getPoints = async (): Promise<SimplePoint[]> => {
  try {
    // Try to fetch from Salesforce API
    const response = await fetch(`${API_BASE_URL}/api/organizations`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    })

    if (response.ok) {
      const result = await response.json()
      if (result.success && Array.isArray(result.data)) {
        console.log(`✅ Fetched ${result.data.length} organizations from Salesforce`)
        // Combine with locally stored points
        const storedPoints = getStoredPoints()
        return [...result.data, ...storedPoints]
      }
    }
  } catch (error) {
    console.warn('⚠️ Could not fetch from Salesforce API, falling back to local data:', error)
  }

  // Fallback to local data if API is unavailable
  const storedPoints = getStoredPoints()
  return [...simplePoints, ...storedPoints]
}

/**
 * Add point to Salesforce (primary) or localStorage (fallback)
 */
export const addPoint = async (point: SimplePoint): Promise<void> => {
  try {
    // Try to save to Salesforce
    const response = await fetch(`${API_BASE_URL}/api/organizations`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(point),
    })

    if (response.ok) {
      console.log('✅ Organization created in Salesforce')
      return
    }
  } catch (error) {
    console.warn('⚠️ Could not save to Salesforce, falling back to localStorage:', error)
  }

  // Fallback: save to localStorage
  try {
    const storedPoints = getStoredPoints()
    storedPoints.push(point)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(storedPoints))
    console.log('✅ Organization saved to localStorage')
  } catch (error) {
    console.error('❌ Error saving to localStorage:', error)
  }
}

export const getPointById = async (id: number) => {
  try {
    // Try to fetch from API first
    const response = await fetch(`${API_BASE_URL}/api/organizations/${id}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    })

    if (response.ok) {
      const result = await response.json()
      if (result.success && result.data) {
        // SimplePoint API returns SimplePoint, but PointDescription expects Point
        // For now, we'll return a simplified Point object
        // In production, you might want to create a separate endpoint that returns full Point details
        console.log(`✅ Fetched organization from API: ${id}`)
        return result.data as any
      }
    }
  } catch (error) {
    console.warn(`⚠️ Could not fetch organization ${id} from API:`, error)
  }

  // Fallback to local points data
  return points.find((item) => item.id === id)
}
