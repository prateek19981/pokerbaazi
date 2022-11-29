export const envFree = {
  APP_REMOTE_MAINTENANCE: {
    baseUrl: 'https://mobile.pokerbaazi.com/config/',
    maintenanceFileName: 'app-maintenance-free.json',
    timeout: 5000,
  },

  APP_REMOTE_CONFIG: {
    baseUrl: 'https://devbaazi-upload-pb-prod.s3.ap-south-1.amazonaws.com/prod/miniBannerFree/',
    configFileName: 'miniBanner.json?V=10',
    timeout: 5000,
  },

  APP_REMOTE_BANNERS: {
    baseUrl: 'https://mobile.pokerbaazi.com/config/',
    maxTimesBannerShouldShow: 10,
  },

  APP_STATIC_CONFIG: {
    baseUrl: 'https://mobile.pokerbaazi.com/config/',
    configFileName: 'app-static-config-free.json',
    stagingConfigFileName: 'app-static-config-free.json',
    timeout: 5000,
  },

  APP_STATIC_CONFIG_STAGING: {
    baseUrl: 'https://mobile.pokerbaazi.com/config/',
    configFileName: 'app-static-config-free.json',
    timeout: 5000,
  },

  // Sentry configuration
  SENTRY_CONFIG: {
    environment: 'free-prod',
    dsn: 'https://9af963617fa74a6a830fd6a443153788@o567116.ingest.sentry.io/5711406'
  },

  NOTIFICATION_CHANNEL_ID: 'POKERBAAZI_FREE',
  NOTIFICATION_CHANNEL_NAME: 'PokerBaazi Free',
  NOTIFICATION_CHANNEL_DESC: 'PokerBaazi Free'
}
