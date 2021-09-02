export const envFree = {
  APP_REMOTE_MAINTENANCE: {
    baseUrl: 'https://mobile.pokerbaazi.com/config/',
    maintenanceFileName: 'app-maintenance-free.json',
    timeout: 5000,
  },

  APP_REMOTE_CONFIG: {
    baseUrl: 'https://devbaazi-upload.s3.amazonaws.com/prod/miniBannerFree/',
    configFileName: 'miniBanner.json?V=10',
    timeout: 5000,
  },

  APP_STATIC_CONFIG: {
    baseUrl: 'https://mobile.pokerbaazi.com/config/',
    configFileName: 'app-static-config-free.json?V=10',
    timeout: 5000,
  },

  NOTIFICATION_CHANNEL_ID: 'POKERBAAZI_FREE',
  NOTIFICATION_CHANNEL_NAME: 'PokerBaazi Free',
  NOTIFICATION_CHANNEL_DESC: 'PokerBaazi Free'
}
