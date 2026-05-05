import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import {
  initializeSalesforce,
  fetchOrganizationsFromSalesforce,
  createOrganizationInSalesforce,
  transformToSimplePoint,
} from './salesforceService.js'
import { getFromCache, setToCache, clearCache, CACHE_KEYS } from './cacheService.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors({ origin: process.env.CORS_ORIGIN || 'http://localhost:3000' }))
app.use(express.json())

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() })
})

/**
 * GET /api/organizations
 * Fetch all organizations from Salesforce with caching
 */
app.get('/api/organizations', async (req, res) => {
  try {
    const { forceRefresh } = req.query

    // Check cache first
    if (!forceRefresh) {
      const cachedOrgs = getFromCache(CACHE_KEYS.ORGANIZATIONS)
      if (cachedOrgs) {
        return res.json({
          success: true,
          data: cachedOrgs,
          source: 'cache',
          timestamp: new Date().toISOString(),
        })
      }
    }

    // Fetch from Salesforce
    const sfRecords = await fetchOrganizationsFromSalesforce()

    // Transform to SimplePoint format
    const organizations = sfRecords.map(transformToSimplePoint)

    // Cache the results
    setToCache(CACHE_KEYS.ORGANIZATIONS, organizations)

    res.json({
      success: true,
      data: organizations,
      source: 'salesforce',
      count: organizations.length,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error('Error in GET /api/organizations:', error)
    res.status(500).json({
      success: false,
      error: error.message,
      timestamp: new Date().toISOString(),
    })
  }
})

/**
 * POST /api/organizations
 * Create a new organization in Salesforce
 */
app.post('/api/organizations', async (req, res) => {
  try {
    const orgData = req.body

    console.log('📝 POST /api/organizations request:', orgData)

    // Validate required fields
    if (!orgData.organization_name || !orgData.formatted_address) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: organization_name, formatted_address',
      })
    }

    // Validate coordinates
    if (typeof orgData.lat !== 'number' || typeof orgData.lng !== 'number') {
      return res.status(400).json({
        success: false,
        error: 'Invalid coordinates: lat and lng must be numbers',
      })
    }

    // Create in Salesforce
    const sfId = await createOrganizationInSalesforce(orgData)

    // Clear cache to fetch fresh data next time
    clearCache(CACHE_KEYS.ORGANIZATIONS)

    res.status(201).json({
      success: true,
      data: {
        id: sfId,
        ...orgData,
      },
      message: 'Organization created successfully in Salesforce',
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error('Error in POST /api/organizations:', error)
    res.status(500).json({
      success: false,
      error: error.message,
      details: process.env.NODE_ENV === 'development' ? error.stack : undefined,
      timestamp: new Date().toISOString(),
    })
  }
})

/**
 * GET /api/organizations/:id
 * Fetch a single organization by ID (for detail view)
 */
app.get('/api/organizations/:id', async (req, res) => {
  try {
    const { id } = req.params

    // Fetch all organizations (use cache)
    const organizations = await (async () => {
      const cached = getFromCache(CACHE_KEYS.ORGANIZATIONS)
      if (cached) return cached

      const sfOrgs = await fetchOrganizationsFromSalesforce()
      const transformed = sfOrgs.map(transformToSimplePoint)
      setToCache(CACHE_KEYS.ORGANIZATIONS, transformed)
      return transformed
    })()

    // Find by ID
    const organization = organizations.find((org) => org.id == id)

    if (!organization) {
      return res.status(404).json({
        success: false,
        error: `Organization with ID ${id} not found`,
      })
    }

    // For now, return SimplePoint (frontend needs Point type with more details)
    // In the future, we could fetch the full Point object from Salesforce
    res.json({
      success: true,
      data: organization,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error('Error in GET /api/organizations/:id:', error)
    res.status(500).json({
      success: false,
      error: error.message,
      timestamp: new Date().toISOString(),
    })
  }
})

/**
 * GET /api/cache/stats
 * Get cache statistics (for debugging)
 */
app.get('/api/cache/stats', (req, res) => {
  res.json({
    stats: 'Cache statistics endpoint',
  })
})

/**
 * POST /api/cache/clear
 * Clear cache (admin endpoint)
 */
app.post('/api/cache/clear', (req, res) => {
  clearCache()
  res.json({
    success: true,
    message: 'Cache cleared',
    timestamp: new Date().toISOString(),
  })
})

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err)
  res.status(500).json({
    success: false,
    error: 'Internal server error',
    message: process.env.NODE_ENV === 'development' ? err.message : undefined,
  })
})

// Initialize Salesforce connection and start server
const startServer = async () => {
  try {
    await initializeSalesforce()
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`)
      console.log(`📍 Health check: http://localhost:${PORT}/health`)
      console.log(`📦 API: http://localhost:${PORT}/api/organizations`)
    })
  } catch (error) {
    console.error('Failed to start server:', error.message)
    process.exit(1)
  }
}

startServer()
