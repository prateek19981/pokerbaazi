import { StyleSheet, ViewStyle, ImageStyle, TextStyle } from 'react-native'
import { RAF_COMPONENT_HEIGHT } from '@constants'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const gradientColors = ['rgba(0, 8, 53, 1)', 'rgba(1, 20, 106, 1)']
export const styles = StyleSheet.create({
  ActiveTab: {
    flex: 1,
  } as ViewStyle,

  InactiveTab: {
    display: 'none',
    height: RAF_COMPONENT_HEIGHT,
  } as ViewStyle,

  Container: {
    flexGrow: 1,
    backgroundColor: colors.screenBackgroundColorLow,
  } as ViewStyle,

  RewardGradientContainer: {
    width: '100%',
    borderBottomRightRadius: 24,
    borderBottomLeftRadius: 24,
    overflow: 'hidden',
  } as ViewStyle,

  GradientContainer: {
    borderBottomRightRadius: 16,
    borderBottomLeftRadius: 16,
    overflow: 'hidden',
    width: '100%',
  } as ViewStyle,

  RewardAndImageContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingLeft: 24,
    paddingRight: 10,
  } as ViewStyle,

  RewardIconContainer: {
    flexDirection: 'row',
  } as ViewStyle,

  Image: {
    marginTop: 16,
    marginBottom: -0.001 * Device.windowWidth,
    alignSelf: 'flex-end',
    width: '32%',
    aspectRatio: 1.18,
  } as ImageStyle,

  Icon: {
    height: 50,
    width: 50,
  } as ImageStyle,

  RewardValueAndInfoContainer: {
    marginLeft: 12,
  } as ViewStyle,

  RewardValueContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  DropDownContainer: {
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 4.5,
    borderRadius: 8,
  },

  ToolTipIconContainer: {
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 2,
  },

  ToolTipContentContainer: {
    marginTop: Device.isAndroid ? 10 : 0,
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
  },

  ToolTipContent: {
    fontSize: 11,
    color: colors.palette.white,
    letterSpacing: 0.4,
  },

  RewardValue: {
    fontSize: 24,
    lineHeight: 36,
    fontFamily: fonts.bold,
    color: colors.palette.white,
    marginRight: 4,
  } as TextStyle,

  EarningText: {
    fontSize: 10,
    lineHeight: 15,
    fontFamily: fonts.regular,
    color: colors.palette.greyD3D,
  } as TextStyle,

  EarningsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  ForwardIconContainer: {
    backgroundColor: colors.palette.whiteF29,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    height: 10,
    aspectRatio: 1,
    marginLeft: 2,
    paddingLeft: 1,
  },
})
