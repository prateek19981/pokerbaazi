import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({

  ImageBackground: {
    width: Device.screenWidth,
    height: Device.screenHeight,
    alignItems: "center",
  },

  Container: {
    paddingHorizontal: 16 * Device.tableScale,
    width: Device.screenWidth,
    position: 'absolute',
    top: Device.screenHeight / 1.65,
    alignSelf: 'center',
  },

  LearnPokerContainer: {
    width: '100%',
    backgroundColor: colors.palette.black42,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: (Device.isAndroid ? 12 : 14) * Device.tableScale,
  },

  whilePlayingText: {
    fontSize: 20,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    textAlign: 'center',
  },

  LearnPoker: {
    width: Device.screenWidth / 1.7,
    height: Device.screenWidth / 10,
    marginBottom: (Device.isAndroid ? 10 : 15) * Device.tableScale
  },

  TableBackground: {
    position: 'absolute',
    width: '100%',
    height: '84%',
    top: 60 * Device.tableScale,
  },

  ProText: {
    fontSize: 14,
    fontFamily: fonts.bold,
    color: colors.palette.white,
    textAlign: 'center',
  },

  ArrowForward: {
    width: 20 * Device.tableScale,
    height: 20 * Device.tableScale,
  },

  Flex: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10 * Device.tableScale
  },

  CloseImageContainer: {
    position: 'absolute',
    top: 50 * Device.tableScale,
    right: 20 * Device.tableScale,
    width: 20 * Device.tableScale,
    height: 20 * Device.tableScale,
    zIndex: 10
  },

  CloseImage: {
    width: '100%',
    height: '100%'
  },

  LearnInHindi: {
    flexDirection: 'row',
    alignSelf: 'center',
    alignItems: 'center',
    zIndex: 10
  },

  ContainerStyle: {
    marginTop: -35 * Device.tableScale,
  },

  HindiText: {
    fontSize: 16,
    fontFamily: fonts.bold,
    color: colors.palette.white,
    marginRight: 8 * Device.tableScale,
    // marginLeft to removed when extra padding in lottie is removed
    marginLeft: -18 * Device.tableScale,
  },

  Switch: {
    marginRight: 25 * Device.tableScale
  },

  ArrowLottie: {
    width: 80 * Device.tableScale,
    height: 80 * Device.tableScale,
  },

  customDownArrowStyle: {
    width: 40 * Device.tableScale,
    height: 40 * Device.tableScale,
    marginBottom: (Device.isAndroid ? 23 : 28) * Device.tableScale
  }
})
