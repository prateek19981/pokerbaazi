export const envFree = {

  APP_REMOTE_MAINTENANCE: {
    baseUrl: 'https://mobile.alphabetabox.com/config/',
    maintenanceFileName: 'app-maintenance-free.json',
    timeout: 5000,
  },

  APP_REMOTE_CONFIG: {
    baseUrl: 'https://devbaazi.alphabetabox.com/miniBanner/v3/',
    configFileName: 'miniBanner.json?V=10',
    timeout: 5000,
  },

  APP_REMOTE_BANNERS: {
    baseUrl: 'https://mobile.alphabetabox.com/config/',
    maxTimesBannerShouldShow: 10,
  },

  APP_STATIC_CONFIG: {
    baseUrl: 'https://mobile.alphabetabox.com/assets/staging-test/config/v3/',
    baseUrlStaging: 'https://mobile.alphabetabox.com/assets/staging-test/config/v3/',
    configFileName: 'app-static-config.json',
    timeout: 15000,
  },

  NOTIFICATION_CHANNEL_ID: 'POKERBAAZI_FREE_TEST',
  NOTIFICATION_CHANNEL_NAME: 'PokerBaazi Free Test',
  NOTIFICATION_CHANNEL_DESC: 'PokerBaazi Free Test'
}
