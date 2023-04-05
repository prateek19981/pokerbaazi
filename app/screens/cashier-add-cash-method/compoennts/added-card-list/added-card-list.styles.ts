import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

import { Device } from '@utils'
import { fonts } from '@theme'
import { DrawerHandHistoryItemModal } from 'app/screens/drawer-hand-history-item-modal/drawer-hand-history-item-modal'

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
    // paddingVertical: 16,
    // marginLeft: 14,
    // paddingRight: 18,
    // padding: 14,
    // borderBottom: 'dashed',
    // borderBottomColor: isDark ? colors.palette.grey41 : colors.palette.greyEB,
    // borderBottomWidth: 1,
    // borderRadius: 10
  } as ViewStyle,

  AddedCardInfoContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  } as ViewStyle,

  CardNumberContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1
  } as ViewStyle,
  Flex: {
    flex: 1,
    justifyContent: 'center',
  },

  CardImageContainer: {
    minWidth: 40,
    alignItems: 'center',
    marginRight: 14
  } as ViewStyle,

  RecommendedIconContainer: {
    borderRadius: 8,
    borderColor: colors.palette.whiteD3,
    padding: 10,
    borderWidth: 1,
    height: 40,
    width: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10
  } as ViewStyle,

  MasterCardImage: {
    height: 36,
    width: 36,
    resizeMode: 'contain'
  } as ImageStyle,

  CardNumberName: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.palette.grey8C,
    // lineHeight: 20,
    // marginTop: 4
    color: '#212427'
  } as TextStyle,

  CardNumberText: {
    fontSize: 16,
    fontFamily: fonts.medium,
    color: colors.palette.grey8C,
    // color: colors.palette.grey8C,
    // lineHeight: 20,
    marginTop: 4
  } as TextStyle,

  DashedBorder: {
    color: colors.palette.whiteD3,
    paddingVertical: 5
  }as TextStyle,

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
