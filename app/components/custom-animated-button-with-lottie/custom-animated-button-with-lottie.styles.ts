import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

const BUTTON_HEIGHT = 48 * Device.tableScale

export const styles = StyleSheet.create({
  ButtonContainer: {
    width: '82%',
    height: BUTTON_HEIGHT,
    backgroundColor: colors.palette.green536,
    borderRadius: 4,
    paddingVertical: (Device.isAndroid ? 13 : 15) * Device.tableScale,
    alignSelf: 'center',
  },

  ButtonText: {
    fontSize: 15,
    fontFamily: fonts.bold,
    color: colors.palette.white,
    textAlign: 'center',
  },

  RibbonImage: {
    position: 'absolute',
    right: 10 * Device.tableScale,
    width: 25 * Device.tableScale,
    height: 30 * Device.tableScale,
  },

  DownArrowLottie: {
    width: 85 * Device.tableScale,
    height: 85 * Device.tableScale,
    marginTop: Device.isAndroid ? 10 : 8 * Device.tableScale,
    alignSelf: 'center',
  },

  Progress: {
    position: 'absolute',
    width: 0,
    height: BUTTON_HEIGHT,
    backgroundColor: colors.palette.green623,
    borderRadius: 4,
  },

  LoadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  },

  LoadingText: {
    fontSize: 15,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    textAlign: 'center',
    marginRight: 5 * Device.tableScale
  }
})
