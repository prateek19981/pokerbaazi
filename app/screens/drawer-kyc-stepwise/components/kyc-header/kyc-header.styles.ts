import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 8,
  } as ViewStyle,

  Divider: {
    width: 13,
    marginRight: 0,
    marginLeft: 3,
    fontSize: 10,
    color: colors.palette.grey,
  } as TextStyle,

  CardContainer: {
    flex: 1,
    height: 90
  } as ViewStyle,

  Card: {
    flex: 1,
    height: 100,
    padding: 9,
    backgroundColor: colors.cardViewBackgroundColor
  } as ViewStyle,

  StepText: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: colors.palette.black00,
  } as TextStyle,

  StatusText: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  } as TextStyle,

  StatusTextContainer: {
    backgroundColor: colors.palette.greyC9,
    paddingHorizontal: 6,
    paddingTop: 4,
    paddingBottom: 6,
    width: Device.horizontalScale(72),
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 32
  } as ViewStyle,

  Icon: {
    height: 24,
    width: 24,
    borderRadius: 12,
    marginRight: 8
  } as ImageStyle,

  IconContainer: {
    flex: 1,
    alignItems: 'center',
    flexDirection: 'row'
  } as ViewStyle,

  TabTextMedium: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.cardViewPrimaryLabelColor,
  } as TextStyle,

  TabTextLight: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.cardViewPrimaryLabelColor,
  } as TextStyle
})
