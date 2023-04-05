export const envFree = {

  APP_REMOTE_MAINTENANCE: {
    baseUrl: 'https://mobile.alphabetabox.com/config/',
    maintenanceFileName: 'app-maintenance-free.json',
    timeout: 5000,
  },

  APP_REMOTE_CONFIG: {
    baseUrl: 'https://pb-3-0-baazi-upload-qa.s3.amazonaws.com/miniBannerFree/',
    configFileName: 'miniBanner.json?V=10',
    timeout: 5000,
  },

  APP_REMOTE_BANNERS: {
    baseUrl: 'https://mobile.alphabetabox.com/config/',
    maxTimesBannerShouldShow: 10,
  },

  APP_STATIC_CONFIG: {
    baseUrl: 'https://mobile.alphabetabox.com/config/',
    configFileName: 'app-static-config-free.json',
    stagingConfigFileName: 'app-static-config-free.json',
    timeout: 5000,
  },

  APP_STATIC_CONFIG_STAGING: {
    baseUrl: 'https://mobile.alphabetabox.com/config/',
    configFileName: 'app-static-config-free.json',
    timeout: 5000,
  },

  // Sentry configuration
  SENTRY_CONFIG: {
    environment: 'free-test',
    dsn: 'https://9af963617fa74a6a830fd6a443153788@o567116.ingest.sentry.io/5711406'
  },

  NOTIFICATION_CHANNEL_ID: 'POKERBAAZI_FREE_TEST',
  NOTIFICATION_CHANNEL_NAME: 'PokerBaazi Free Test',
  NOTIFICATION_CHANNEL_DESC: 'PokerBaazi Free Test'
}
