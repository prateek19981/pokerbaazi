import { colors } from '@theme'
import { Device } from '@utils'

export const actionBottomPlacement = Device.isAndroid ? 32 : Device.insetBottom || 18

export const SHOW_ACTION_POSITION = 0
export const HIDE_ACTION_POSITION = actionBottomPlacement + 50
export const MODAL_WIDTH = Math.min(Device.screenWidth * 0.8, 350)
export const TOURNEY_MODAL_WIDTH = Math.max(Math.min((Device.screenWidth) * 0.8, 350), 310)
export const POPUP_WIDTH = Math.min(Device.screenWidth, 450)
export const POPUP_MARGIN_HORIZONTAL = (Device.screenWidth - POPUP_WIDTH) / 2

export const USER_INFO_THROWABLE_CONTAINER_HEIGHT = Device.horizontalScale(72) + Device.verticalScale(10)
export const USER_INFO_NOTES_CONTAINER_HEIGHT = 180
export const USER_INFO_EMOJI_CONTAINER_HEIGHT = 260
export const RIT_GRADIENT_START = { x: 0, y: 0 }
export const RIT_GRADIENT_END = { x: 1, y: 0 }

export const RIT_GRADIENT_COLOR_SCHEME = [
  colors.palette.transparent,
  colors.palette.blackT30,
  colors.palette.black50,
  colors.palette.blackT30,
  colors.palette.transparent
]

export const HOLE_CARDS_GRADIENT_COLOR_SCHEME = [
  colors.palette.transparent,
  colors.palette.white006,
  colors.palette.white008,
  colors.palette.white006,
  colors.palette.transparent
]
