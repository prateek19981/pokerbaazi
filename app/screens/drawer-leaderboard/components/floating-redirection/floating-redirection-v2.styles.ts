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
  } as ViewStyle,

  StickyFooterContainerBottom: {
    bottom: 70 + Device.insetBottom / 2,
  } as ViewStyle,

  StickyFooterText: {
    fontSize: 11,
    fontFamily: fonts.semibold,
    color: colors.palette.white,
  } as TextStyle,

  IconBack: {
    height: 16,
    width: 16,
    transform: [{ rotate: '180deg' }]
  } as ViewStyle,
  arrowBack: {
    height: 16,
    width: 16,
  },
  IconContainer: {
    height: 36,
    width: 30,
    position: 'absolute',
    right: 0,
    borderTopLeftRadius: 100,
    borderBottomLeftRadius: 100,
    backgroundColor: colors.palette.green04,
    justifyContent: 'center',
    alignItems: 'center'
  },
  TextContainer: {
    flexDirection: 'row',
    height: 36,
    borderTopLeftRadius: 100,
    borderBottomLeftRadius: 100,
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingRight: 10,
    alignItems: 'center',
    backgroundColor: colors.palette.green04,
  }
})
