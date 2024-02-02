import { StyleSheet, ViewStyle, TextStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

const IMAGE_WIDTH = Device.screenWidth
const IMAGE_HEIGHT = Device.screenWidth - 70 * Device.tableScale

export const styles = StyleSheet.create({
  Container: {
    width: IMAGE_WIDTH,
    height: IMAGE_HEIGHT,
  },

  LottieContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  Lottie: {
    height: 230,
    width: 250,
  },

  Title: {
    fontFamily: fonts.bold,
    color: colors.palette.greyF2,
    fontSize: 16 * Device.tableScale,
  },

  Flex: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'absolute',
    top: 5 * Device.tableScale,
    left: 20 * Device.tableScale,
  },

  IconContainer: {
    padding: 8,
  },

  Icon: {
    width: 27 * Device.tableScale,
    height: 27 * Device.tableScale,
    marginLeft: 5 * Device.tableScale,
  },

  Video: {
    width: '100%',
    height: '100%',
  },

  ViewAllGivenContainer: {
    position: 'absolute',
    top: IMAGE_HEIGHT / 1.23,
    left: IMAGE_WIDTH / 5.7,
    flexDirection: 'row',
    alignItems: 'center',
    height: 25,
    justifyContent: 'center',
  },

  ViewAllRecievedContainer: {
    position: 'absolute',
    top: IMAGE_HEIGHT / 1.23,
    left: IMAGE_WIDTH / 1.5,
    flexDirection: 'row',
    alignItems: 'center',
    height: 25,
    justifyContent: 'center',
  },

  ViewAllText: {
    fontSize: 13 * Device.tableScale,
    fontFamily: fonts.medium,
    color: colors.palette.green00C,
  },

  ArrowForward: {
    transform: [{ rotate: '90deg' }],
    marginLeft: 3
  },

  GivenNumbersContainer: {
    position: 'absolute',
    top: IMAGE_HEIGHT / 2,
    left: IMAGE_WIDTH / 18,
    width: IMAGE_WIDTH / 2.5,
  },

  ReceivedNumbersContainer: {
    position: 'absolute',
    top: IMAGE_HEIGHT / 2,
    left: IMAGE_WIDTH / 1.85,
    width: IMAGE_WIDTH / 2.5,
  },
  BadBeatHintContainer: {
    marginHorizontal: 45,
    marginTop: -36
  },
  BadBeatHintText: {
    color: colors.palette.white,
    fontSize: 14,
    lineHeight: 16,
    textAlign: 'center',
    letterSpacing: 0.048
  },
  DropDownContainer: {
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 4.5,
    borderRadius: 8
  } as ViewStyle,
  ToolTipContentContainer: {
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
  } as ViewStyle,
  ToolTipContent: {
    fontSize: 11,
    color: colors.palette.white,
    letterSpacing: 0.4
  } as TextStyle,
  ToolTipIcon: {
    marginTop: Device.isAndroid ? 3 : 0,
    padding: 10,
    marginLeft: -5,
  } as ViewStyle,
  BadBeatHint: {
    color: colors.palette.white,
    fontSize: 12,
  }
})
