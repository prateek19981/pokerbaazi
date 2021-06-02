import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  ButtonDeal: {
    display: 'none',
    position: 'relative',
    bottom: 70 * Device.tableScale,
    right: 0 * Device.tableScale,
    alignItems: 'center',
    zIndex: 11,
    flexDirection: 'row',
    paddingLeft: 15,
    justifyContent: 'flex-end'
  } as ViewStyle,

  ButtonDealGlowImage: {
    position: 'absolute',
    right: -20,
    width: 80,
    height: 33,
  } as ImageStyle,

  HandShakeIconContainer: {
    position: 'absolute',
    right: 28,
    width: 18,
    height: 18,
  } as ViewStyle,

  DealText: {
    fontSize: 11,
    lineHeight: 12,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    marginLeft: 16
  } as TextStyle,
})
