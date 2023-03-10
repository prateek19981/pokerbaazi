import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({

  StickyFooterContainer: {
    position: 'absolute',
    right: 0,
    height: 36,
    bottom: 25 + Device.insetBottom / 2,
    borderTopLeftRadius: 100,
    borderBottomLeftRadius: 100,
    alignSelf: 'baseline',
    alignItems: 'baseline',
    justifyContent: 'center',
    // borderWidth: 1,
    borderColor: colors.palette.blue2F,
    shadowColor: colors.palette.blue2F,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 4.5,
  } as ViewStyle,

  StickyFooterContainerBottom: {
    bottom: 70 + Device.insetBottom / 2,
  } as ViewStyle,

  StickyFooterText: {
    fontSize: 11,
    fontFamily: fonts.semibold,
    color: colors.palette.white,
    alignSelf: 'stretch'
  } as TextStyle,

  IconBack: {
    height: 16,
    width: 16,
    transform: [{ rotate: '180deg' }]
  } as ViewStyle,
  IconContainer: {
    height: 36,
    position: 'absolute',
    right: 0,
    borderTopLeftRadius: 100,
    borderBottomLeftRadius: 100,
    // backgroundColor: colors.palette.red,
    justifyContent: 'center',
    alignItems: 'center'
  },
  TextContainer: {
    height: 36,
    borderTopLeftRadius: 100,
    borderBottomLeftRadius: 100,
    justifyContent: 'center',
    paddingHorizontal: 24,
    alignItems: 'center',
    backgroundColor: colors.palette.green22,
    alignSelf: 'flex-end',
  }
})
