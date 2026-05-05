import dotenv from 'dotenv'
import { initializeSalesforce, getSalesforceConnection } from './salesforceService.js'
import { simplePoints } from '../src/content/points.ts'

dotenv.config()

/**
 * Seed Salesforce with hardcoded organizations
 */
const seedOrganizations = async () => {
  try {
    console.log('🌱 Starting Salesforce seed...')
    
    await initializeSalesforce()
    const conn = await getSalesforceConnection()

    // Transform SimplePoint to Salesforce Account format
    const accountsToCreate = simplePoints.map((point) => ({
      Name: point.organization_name,
      BillingStreet: point.formatted_address,
      BillingLatitude: point.lat,
      BillingLongitude: point.lng,
      Type: 'Organization',
      IsActive__c: point.is_open,
      Category__c: point.labels?.join(';') || '',
      Description: `Завантажено автоматично. ID: ${point.id}`,
    }))

    console.log(`📦 Preparing to create ${accountsToCreate.length} organizations...`)

    // Batch create records
    const results = await conn.sobject('Account').create(accountsToCreate)

    console.log('✅ Organizations created successfully:')
    results.forEach((result, index) => {
      if (result.success) {
        console.log(`  ✓ ${accountsToCreate[index].Name} (ID: ${result.id})`)
      } else {
        console.log(`  ✗ ${accountsToCreate[index].Name} - ERROR`)
      }
    })

    const successCount = results.filter((r) => r.success).length
    console.log(`\n✅ Seed completed: ${successCount}/${accountsToCreate.length} organizations created`)
  } catch (error) {
    console.error('❌ Error seeding organizations:', error.message)
    process.exit(1)
  }
}

seedOrganizations()
