import { Device } from "@utils"

export enum RAISE_A_BUG_CATEGORIES {
  TECHNICAL = 'Technical Issue',
  GAMEPLAY = 'Unfair Gameplay'
}

export enum ALLOWED_UPLOAD_ASSET_TYPES {
  IMAGE = 'image',
  VIDEO = 'video'
}

export const ALLOWED_UPLOAD_ASSET_FORMATS = ['mp4', 'png', 'jpg', 'jpeg']

export const RAB_CATEGORIES = [
  {
    id: RAISE_A_BUG_CATEGORIES.TECHNICAL,
    label: 'Technical Issue',
    iconName: 'image_technical_issue'
  },
  {
    id: RAISE_A_BUG_CATEGORIES.GAMEPLAY,
    label: 'Unfair Gameplay',
    iconName: 'image_unfair_gameplay'
  }
]

export const IMAGE_MAX_FILE_SIZE = 20971520 // 20MB
export const VIDEO_MAX_FILE_SIZE = Device.isIOS ? 157286400 : 524288000 // android - 500MB, ios - 150MB

export const MIN_CHARACTERS_REQUIRED = 20
export const MAX_CHARACTERS_ALLOWED = 1000
export const MAX_ASSETS_ALLOWED = 3
export const EMAIL_SUCCESS_MODAL_TYPE = 'raise-a-bug-email'

export enum RAISE_A_BUG_NAVIGATION_FROM {
  TABLE = 'game_table',
  HAND_HISTORY = 'hand_history'
}

export enum RAI_PLOTLINE_TEST_ID {
  TABLE = 'report-issue-ingress-game-table',
  DRAWER_HISTORY = 'report-issue-ingress-drawer-history'
}

export enum RAI_GAME_VARIANT {
  RING = 'ring',
  TOURNAMENT = 'tournament',
  CASH = 'cash',
  SNG = 'sng',
  PRIVATE = 'private',
  FREEROLLS = 'freerolls',
  ZOOM = 'zoom',
  AOF = 'aof',
  PRACTICE = 'practice',
  OFC = 'ofc'
}

export enum STATUS_ICON_DIMENSION {
  EXHAUSTED = 100,
  SUCCESS = 136,
  FAILED = 160
}
