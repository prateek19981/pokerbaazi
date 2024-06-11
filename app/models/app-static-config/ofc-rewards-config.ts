import { Device } from '@utils'

export const ofcRewardsConfig = {
  infoTileMaxViewCount: 3,
  videoImageUri: 'https://mobile.pokerbaazi.com/config/assets/ofc/ofp-rewards-video.webp',
  videoImageRedirection: {
    redirectionType: 'WEBLINK',
    redirectionParams: {
      redirectionUrl: 'https://www.youtube.com/embed/1jpkn4Xdw0A',
      browserRedirection: 'internal',
      showHeader: true,
      headerColor: '#1f6b48',
      browserHeaderName: 'How To Play OFP',
    },
  },
  ofcRewardsEnabled: !Device.isRelease,
  ofcRewardsPercentage: 10,
  ofcRewardsResetTime: 60 * 60 * 1000,
  ofcRewardsMessages: {
    'mission_active': 'Rewards now active',
    'redeem_cashback': 'Redeem __CASHBACK_PERCENT__% cashback!',
    'few_coins_away': 'Only __NUM_OF_COINS__ coins away from __CASHBACK_PERCENT__% cashback!',
    'mission_reset': 'Rewards will reset in __RESET_TIME__!'
  }
}
