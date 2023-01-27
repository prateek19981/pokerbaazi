import { StatusBar } from 'react-native'

import { translate } from '@translate'
import { Device } from '@baazi-games/rn-utils-device'

export const TRANSACTION_ANIMATION_DURATION = 250

export const TRANSACTION_ITEM_HEIGHT = 125

export const TRANSACTION_FILTERS = [
  { title: 'Last 30 Days', name: 'new' },
  { title: 'Older Transactions', name: 'old' },
]

export const TRANSACTION_LIMIT = 10

export const TRANS_INITIAL_PAGE_NUM = 0

export const TRANSACTION_HIT_SLOP = {
  top: 12,
  bottom: 12,
  right: 12,
  left: 12,
}

export const FRIENDS_INITIAL_PAGE_NUM = 0

export const FRIENDS_INVITED_ITEM_HEIGHT = 75

export const FRIENDS_INVITED_LIMIT = 8

export const FRIENDS_INVITED_FILTERS = [
  { title: 'Invited 90 days ago', name: 'expired' },
  { title: 'Earnings: High To Low', name: 'descending' },
  { title: 'Earnings: Low To High', name: 'ascending' },
]

export const FRIENDS_INVITED_NUDGE_MESSAGE = {
  'kyc': translate('accountApi.panNudgeMsg'),
  'aadhaar': translate('accountApi.aadhaarNudgeMsg'),
  'Coin Slab 1': translate('accountApi.slabOneNudgeMsg'),
  'Coin Slab 2': translate('accountApi.slabTwoNudgeMsg'),
  'Coin Slab 3': translate('accountApi.slabThreeNudgeMsg'),
}

export const HIW_IMAGE_MAX_WIDTH = 500

export enum RAF_BONUS_EARNED_ACTIVITY {
  'registration' = 'Signup Bonus',
  'rakeback' = 'Gameplay Bonus',
}

export enum PAN_STATUS {
  'pending' = 'PendingStageIndicator',
  'missed' = 'MissedStageIndicator',
  'completed' = 'StageReachedIndicator',
}

export const RAF_COMPONENT_HEIGHT =
  Device.screenHeight -
  (Device.isAndroid
    ? StatusBar.currentHeight + // Status bar height
      50 +
      StatusBar.currentHeight + // Status bar height
      // Tab height
      28
    : 44 + // Status bar height
      50 +
      44 + // Status bar height
      // Tab height
      32)
