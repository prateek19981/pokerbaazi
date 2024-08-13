import { translate } from '@translate'
import { MISSIONS_NAVIGATION_TYPES } from '@constants'

const MISSIONS_TASK_CONFIG = {
  cash: {
    buttonText: translate('missions.playNow'),
    navigationType: MISSIONS_NAVIGATION_TYPES.TABLE,
    screenName: '',
    showProgress: true
  },
  practice: {
    buttonText: translate('missions.playNow'),
    navigationType: MISSIONS_NAVIGATION_TYPES.TABLE,
    screenName: '',
    showProgress: true
  },
  tournament: {
    buttonText: translate('missions.playNow'),
    navigationType: MISSIONS_NAVIGATION_TYPES.SCREEN,
    screenName: 'HomeTourney',
    showProgress: true
  },
  sng: {
    buttonText: translate('missions.playNow'),
    navigationType: MISSIONS_NAVIGATION_TYPES.SCREEN,
    screenName: 'HomeSitAndGo',
    showProgress: true
  },
  deposit: {
    buttonText: translate('missions.depositNow'),
    navigationType: MISSIONS_NAVIGATION_TYPES.SCREEN,
    screenName: 'CashierAddCash'
  },
  birthday: {
    buttonText: translate('missions.depositNow'),
    navigationType: MISSIONS_NAVIGATION_TYPES.SCREEN,
    screenName: 'CashierAddCash'
  },
  kyc: {
    buttonText: translate('missions.completeKyc'),
    navigationType: MISSIONS_NAVIGATION_TYPES.SCREEN,
    screenName: 'DrawerKycWrapper'
  },
  withdraw: {
    buttonText: translate('missions.withdrawNow'),
    navigationType: MISSIONS_NAVIGATION_TYPES.SCREEN,
    screenName: 'CashierWithdrawFunds'
  }
}

const MISSIONS_REWARD_CONFIG = {
  rcc: translate('missions.rcc'),
  rcb: translate('missions.rcb')
}

export const getMissionsTaskConfig = (missionType: string) => MISSIONS_TASK_CONFIG[missionType] || null

export const getMissionsRewardText = (rewardType: string) => MISSIONS_REWARD_CONFIG[rewardType] || ''
