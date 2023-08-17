import { Device } from "@utils"

export const TOOLTIP_CONFIG = {
  tapToCelebrate: {
    title: 'Tap to celebrate',
    modalContainerStyle: {
      top: Device.screenHeight / (Device.isIOS ? 1.5 : 1.47),
      left: Device.screenWidth / 2 - Device.tableWidth / 3.6,
    },
    imageContainerStyle: {
      width: Device.tableWidth / 1.8,
      height: 45 * Device.tableScale,
      paddingBottom: 10,
    },
    customImageName: 'image_tap_to_celebrate',
  },
}
