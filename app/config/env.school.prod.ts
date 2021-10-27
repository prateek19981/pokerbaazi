export const envSchool = {

  APP_REMOTE_MAINTENANCE: {
    baseUrl: 'https://mobile.pokerbaazi.com/config/',
    maintenanceFileName: 'app-maintenance-school.json',
    timeout: 5000,
  },

  NOTIFICATION_CHANNEL_ID: 'POKERBAAZI_SCHOOL',
  NOTIFICATION_CHANNEL_NAME: 'PokerBaazi School',
  NOTIFICATION_CHANNEL_DESC: 'PokerBaazi School',

  // School api end point
  SCHOOL_API: 'https://7n86675qq7.execute-api.ap-south-1.amazonaws.com/qa/v1',

  // Sentry configuration
  SENTRY_CONFIG: {
    environment: 'school-prod',
    dsn: 'https://9af963617fa74a6a830fd6a443153788@o567116.ingest.sentry.io/5711406'
  },

  APP_REMOTE_CONFIG: {
    baseUrl: 'https://pb-3-0-baazi-upload-qa.s3.amazonaws.com/pokerSchoolAllApps/',
    configFileName: 'miniBanner.json',
    timeout: 5000,
  },
}
