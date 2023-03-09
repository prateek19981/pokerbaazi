export const envSchool = {
  APP_REMOTE_MAINTENANCE: {
    baseUrl: 'https://mobile.alphabetabox.com/config/',
    maintenanceFileName: 'app-maintenance-school.json',
    timeout: 5000,
  },

  APP_REMOTE_BANNERS: {
    baseUrl: 'https://mobile.alphabetabox.com/config/',
    maxTimesBannerShouldShow: 10,
  },

  APP_STATIC_CONFIG: {
    baseUrl: 'https://mobile.alphabetabox.com/config/',
    configFileName: 'app-static-config-school.json',
    stagingConfigFileName: 'app-static-config-school.json',
    timeout: 5000,
  },

  APP_STATIC_CONFIG_STAGING: {
    baseUrl: 'https://mobile.alphabetabox.com/config/',
    configFileName: 'app-static-config-school.json',
    timeout: 5000,
  },

  NOTIFICATION_CHANNEL_ID: 'POKERBAAZI_SCHOOL_TEST',
  NOTIFICATION_CHANNEL_NAME: 'PokerBaazi School Test',
  NOTIFICATION_CHANNEL_DESC: 'PokerBaazi School Test',

  // School api end point
  SCHOOL_API: 'https://vidyalaya.alphabetabox.com/qa/v1',

  // Sentry configuration
  SENTRY_CONFIG: {
    environment: 'school-test',
    dsn: 'https://9af963617fa74a6a830fd6a443153788@o567116.ingest.sentry.io/5711406'
  },

  APP_REMOTE_CONFIG: {
    baseUrl: 'https://pb-3-0-baazi-upload-qa.s3.amazonaws.com/pokerSchoolAllApps/',
    configFileName: 'miniBanner.json',
    timeout: 5000,
  },
}
