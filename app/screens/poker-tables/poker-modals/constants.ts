import { Device } from '@utils'

export const actionBottomPlacement = Device.isAndroid ? 32 : Device.insetBottom || 18

export const SHOW_ACTION_POSITION = 0
export const HIDE_ACTION_POSITION = actionBottomPlacement + 50
export const MODAL_WIDTH = Math.min(Device.screenWidth * 0.8, 350)
export const POPUP_WIDTH = Math.min(Device.screenWidth, 450)
export const POPUP_MARGIN_HORIZONTAL = (Device.screenWidth - POPUP_WIDTH) / 2
