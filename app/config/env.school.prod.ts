export const envSchool = {

  APP_REMOTE_MAINTENANCE: {
    baseUrl: 'https://mobile.pokerbaazi.com/config/',
    maintenanceFileName: 'app-maintenance-school.json',
    timeout: 5000,
  },

  APP_REMOTE_BANNERS: {
    baseUrl: 'https://mobile.pokerbaazi.com/config/',
    maxTimesBannerShouldShow: 10,
  },

  APP_STATIC_CONFIG: {
    baseUrl: 'https://mobile.pokerbaazi.com/config/',
    configFileName: 'app-static-config-school.json',
    stagingConfigFileName: 'app-static-config-school.json',
    timeout: 5000,
  },

  APP_STATIC_CONFIG_STAGING: {
    baseUrl: 'https://mobile.pokerbaazi.com/config/',
    configFileName: 'app-static-config-school.json',
    timeout: 5000,
  },

  NOTIFICATION_CHANNEL_ID: 'POKERBAAZI_SCHOOL',
  NOTIFICATION_CHANNEL_NAME: 'PokerBaazi School',
  NOTIFICATION_CHANNEL_DESC: 'PokerBaazi School',

  // School api end point
  SCHOOL_API: 'https://vidyalaya.pokerschool.co.in/prod/v1',

  // Sentry configuration
  SENTRY_CONFIG: {
    environment: 'school-prod',
    dsn: 'https://9af963617fa74a6a830fd6a443153788@o567116.ingest.sentry.io/5711406'
  },

  APP_REMOTE_CONFIG: {
    baseUrl: 'https://devbaazi-upload-pb-prod.s3.ap-south-1.amazonaws.com/prod/pokerSchoolAllApps/',
    configFileName: 'miniBanner.json',
    timeout: 5000,
  },
}
