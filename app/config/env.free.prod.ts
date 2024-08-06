export const envFree = {
  APP_REMOTE_MAINTENANCE: {
    baseUrl: 'https://mobile.pokerbaazi.com/config/',
    maintenanceFileName: 'app-maintenance-free.json',
    timeout: 5000,
  },

  APP_REMOTE_CONFIG: {
    baseUrl: 'https://resources.pokerbaazi.com/prod/miniBanner/v3/',
    configFileName: 'miniBanner.json?V=10',
    timeout: 15000,
  },

  APP_REMOTE_BANNERS: {
    baseUrl: 'https://mobile.pokerbaazi.com/config/',
    maxTimesBannerShouldShow: 10,
  },

  APP_STATIC_CONFIG: {
    baseUrl: 'https://mobile.pokerbaazi.com/assets/release/config/v3/',
    baseUrlStaging: 'https://mobile.alphabetabox.com/assets/staging-test/config/v3/',
    configFileName: 'app-static-config.json',
    timeout: 15000,
  },

  NOTIFICATION_CHANNEL_ID: 'POKERBAAZI_FREE',
  NOTIFICATION_CHANNEL_NAME: 'PokerBaazi Free',
  NOTIFICATION_CHANNEL_DESC: 'PokerBaazi Free'
}
