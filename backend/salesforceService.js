import jsforce from 'jsforce'

let salesforceConnection = null

/**
 * Authenticate with Salesforce using username/password flow
 */
export const initializeSalesforce = async () => {
  try {
    const conn = new jsforce.Connection({
      oauth2: {
        clientId: process.env.SALESFORCE_CLIENT_ID,
        clientSecret: process.env.SALESFORCE_CLIENT_SECRET,
        redirectUri: `${process.env.REACT_APP_API_URL}/oauth/callback`,
      },
      instanceUrl: process.env.SALESFORCE_LOGIN_URL,
      version: '60.0',
    })

    // Username-Password OAuth flow
    await conn.login(process.env.SALESFORCE_USERNAME, process.env.SALESFORCE_PASSWORD)

    salesforceConnection = conn
    console.log('✅ Salesforce connected successfully')
    return conn
  } catch (error) {
    console.error('❌ Salesforce connection failed:', error.message)
    throw new Error(`Salesforce authentication failed: ${error.message}`)
  }
}

/**
 * Get Salesforce connection (ensures it's initialized)
 */
export const getSalesforceConnection = async () => {
  if (!salesforceConnection) {
    await initializeSalesforce()
  }
  return salesforceConnection
}

/**
 * Query Organizations from Salesforce
 */
export const fetchOrganizationsFromSalesforce = async () => {
  try {
    const conn = await getSalesforceConnection()

    // Query Organizations (adjust fields based on your Salesforce schema)
    const records = await conn.query(
      `SELECT 
        Id,
        Name,
        BillingStreet,
        BillingCity,
        BillingPostalCode,
        BillingCountry,
        BillingLatitude,
        BillingLongitude,
        Type,
        Phone,
        Website,
        Description,
        IsActive__c,
        Category__c,
        CreatedDate,
        LastModifiedDate
      FROM Account
      WHERE RecordType.Name = 'Organization'
      AND IsActive__c = true
      ORDER BY LastModifiedDate DESC
      LIMIT 1000`
    )

    console.log(`✅ Fetched ${records.records.length} organizations from Salesforce`)
    return records.records
  } catch (error) {
    console.error('❌ Error fetching organizations:', error.message)
    throw error
  }
}

/**
 * Create Organization in Salesforce
 */
export const createOrganizationInSalesforce = async (orgData) => {
  try {
    const conn = await getSalesforceConnection()

    const payload = {
      Name: orgData.organization_name,
      BillingStreet: orgData.formatted_address,
      BillingLatitude: orgData.lat,
      BillingLongitude: orgData.lng,
      Type: 'Organization',
      IsActive__c: orgData.is_open,
      Category__c: orgData.labels?.join(';'),
      Description: orgData.description || '',
    }

    console.log('📝 Creating Salesforce record with payload:', payload)

    const result = await conn.sobject('Account').create(payload)

    console.log(`✅ Created organization in Salesforce: ${result}`)
    return result
  } catch (error) {
    console.error('❌ Error creating organization:', error)
    throw new Error(`Failed to create organization in Salesforce: ${error.message}`)
  }
}

/**
 * Transform Salesforce Account to SimplePoint format
 */
export const transformToSimplePoint = (sfRecord) => {
  return {
    id: parseInt(sfRecord.Id.substring(0, 12).replace(/[a-z]/gi, (c) => (c.charCodeAt() % 10).toString()), 16) || Math.floor(Math.random() * 10000),
    administrative_area_id: 0,
    organization_name: sfRecord.Name,
    formatted_address: [sfRecord.BillingStreet, sfRecord.BillingCity, sfRecord.BillingPostalCode]
      .filter(Boolean)
      .join(', '),
    lat: parseFloat(sfRecord.BillingLatitude) || 0,
    lng: parseFloat(sfRecord.BillingLongitude) || 0,
    tz: 'Europe/Kyiv',
    is_open: sfRecord.IsActive__c === true,
    labels: sfRecord.Category__c ? sfRecord.Category__c.split(';').map((c) => parseInt(c) || 0) : [],
    next_state: {
      weekday: 2,
      time: '18:00',
    },
  }
}
