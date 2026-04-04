import { points, simplePoints } from '../content/points'
import { SimplePoint } from '../types'

const STORAGE_KEY = 'new_organization_points'

const getStoredPoints = (): SimplePoint[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : []
  } catch (error) {
    console.error('Error reading from localStorage:', error)
    return []
  }
}

export const getPoints = (): SimplePoint[] => {
  const storedPoints = getStoredPoints()
  return [...simplePoints, ...storedPoints]
}

export const addPoint = (point: SimplePoint): void => {
  try {
    const storedPoints = getStoredPoints()
    storedPoints.push(point)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(storedPoints))
  } catch (error) {
    console.error('Error saving to localStorage:', error)
  }
}

export const getPointById = (id: number) => {
  return points.find((item) => item.id === id)
}
