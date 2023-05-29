import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

const width = Device.screenWidth

export const styles = StyleSheet.create({
  LinearGradientContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignSelf: 'center',
    marginHorizontal: 18,
    borderRadius: 8,
  } as ViewStyle,

  LinearGradientContentContainer: {
    flexDirection: 'row',
    height: '100%',
  } as ViewStyle,

  FistItemRowContent: {
    flex: 0.4,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  SecondItemRowContent: {
    flex: 1,
    alignItems: 'center',
    marginRight: 30,
    // marginLeft: 30,
    marginLeft: 10,
    justifyContent: 'center',
  } as ViewStyle,

  ThirdItemRowContent: {
    flex: 0.5,
    marginRight: 30,
    // marginLeft: 10,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,
  FourthItemRowContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    borderTopRightRadius: 8,
    borderBottomRightRadius: 8,
    height: 58,
    alignSelf: 'center',
  },
  LinearGradientText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 14,
  } as TextStyle,
  PrizeIcon: {
    width: 16,
    height: 16,
    marginRight: 5,
  },
  VipWinnerBackdrop: {
    alignSelf: 'center',
    position: 'absolute',
    zIndex: -1,
    top: -3
  }
})
