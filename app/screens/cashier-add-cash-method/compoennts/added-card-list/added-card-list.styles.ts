import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

import { Device } from '@utils'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  AddedCardCVVContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-end'
  } as ViewStyle,

  DeleteButton: {
    backgroundColor: colors.palette.redC5,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  DeleteIcon: {
    height: 32,
    width: 32
  } as ImageStyle,

  CVVTextContainer: {
    height: 35,
    width: Device.horizontalScale(65),
    borderWidth: 1,
    borderColor: colors.palette.green22,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 0
  } as ViewStyle,

  PayButton: {
    height: 35,
    marginLeft: 14,
    backgroundColor: colors.palette.green22,
    alignItems: 'center',
    justifyContent: 'center',
    width: Device.horizontalScale(194),
    borderRadius: 2
  } as ViewStyle,

  PayButtonText: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    lineHeight: 20,
  } as TextStyle,

  AddedCardContainer: {
    backgroundColor: colors.cardViewBackgroundColor,
    paddingVertical: 16,
    marginLeft: 14,
    paddingRight: 18,
    borderBottomColor: isDark ? colors.palette.grey41 : colors.palette.greyEB,
    borderBottomWidth: 1
  } as ViewStyle,

  AddedCardInfoContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  } as ViewStyle,

  CardNumberContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  CardImageContainer: {
    minWidth: 40,
    alignItems: 'center',
    marginRight: 14
  } as ViewStyle,

  MasterCardImage: {
    height: 18,
    width: 30,
    resizeMode: 'contain'
  } as ImageStyle,

  CardNumberText: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: colors.inverseBlackWhiteColor,
    lineHeight: 20,
  } as TextStyle,

  RadioButton: {
    height: 22,
    width: 22,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: colors.palette.greyBB,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  CVVText: {
    textAlign: 'center',
    fontSize: 14,
    fontFamily: fonts.regular,
    color: isDark ? colors.palette.white : colors.palette.black153,
    height: 35,
    width: Device.horizontalScale(65)
  } as TextStyle,
})
