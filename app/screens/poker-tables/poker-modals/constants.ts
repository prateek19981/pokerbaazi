import { Device } from '@utils'

export const actionBottomPlacement = Device.isAndroid ? 32 : Device.insetBottom || 18
export const MODAL_WIDTH = Math.min(Device.screenWidth * 0.8, 350)
export const POPUP_WIDTH = Math.min(Device.screenWidth, 450)
