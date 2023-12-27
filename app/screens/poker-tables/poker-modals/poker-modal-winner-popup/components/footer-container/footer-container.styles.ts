import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({

  SubFooterText: {
    color: colors.palette.white,
    fontFamily: fonts.semibold,
    fontSize: 12,
    marginBottom: 10,
  } as TextStyle,

  FooterContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: 0.8 * Device.tableWidth,
  } as ViewStyle,

  Supporters: {
    height: 6,
    width: 40,
    marginVertical: 6,
  } as ImageStyle,

  FooterText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 16,
    fontFamily: fonts.semibold,
    textAlign: 'center',
    color: colors.palette.white,
    paddingHorizontal: 2,
  } as TextStyle,
})
