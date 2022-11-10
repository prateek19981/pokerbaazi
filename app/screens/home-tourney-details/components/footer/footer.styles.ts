import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { fonts } from '@theme'

const FOOTER_PADDING_BOTTOM = Device.insetBottom || 10
const FOOTER_PADDING_TOP = 10
const FOOTER_HEIGHT = 50

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Footer: {
    height: FOOTER_HEIGHT + FOOTER_PADDING_BOTTOM + FOOTER_PADDING_TOP,
    paddingBottom: FOOTER_PADDING_BOTTOM,
    paddingTop: FOOTER_PADDING_TOP,
    backgroundColor: colors.cardViewBackgroundColor,
    shadowColor: colors.palette.shadowColor,
    justifyContent: 'space-between',
    alignItems: 'center',
    alignContent: 'center',
    flexDirection: 'row',
    paddingHorizontal: 16,
    borderTopWidth: 0.5,
    borderColor: isDark ? colors.cardViewBackgroundColor : colors.palette.greyDB
  } as ViewStyle,

  FooterLeftContainer: {
    alignItems: 'flex-start',
    justifyContent: 'center',
    alignContent: 'center',
  } as ViewStyle,

  FooterRightContainer: {

  } as ViewStyle,

  SatellitesButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 4,
  } as ViewStyle,

  SatellitesIconStyle: {
    height: 16,
    width: 16,
    marginRight: 5,
  } as ImageStyle,

  SatellitesText: {
    fontSize: 12,
    color: isDark ? colors.palette.greyCC : colors.palette.grey47,
    fontFamily: fonts.regular,
    textDecorationLine: 'underline',
  } as TextStyle,

  ButtonTriggerTableContainer: {
    backgroundColor: colors.palette.redD5,
    height: 46,
    width: 180,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  } as ViewStyle,

  ButtonTriggerTableText: {
    fontSize: 16,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    paddingHorizontal: 0,
    paddingVertical: 0,
  } as TextStyle,

  BonusNotAllowedText: {
    textAlign: 'center',
    fontFamily: fonts.regular,
    fontSize: 10,
    marginTop: 2,
    color: colors.palette.red06
  } as TextStyle,
})
