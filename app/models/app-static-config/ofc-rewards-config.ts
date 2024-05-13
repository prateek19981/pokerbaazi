import { Device } from '@utils'

export const ofcRewardsConfig = {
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
