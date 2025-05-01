import { ImageStyle, TextStyle, ViewStyle } from 'react-native'
import { createStyleSheet, fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = createStyleSheet((colors, isDark) => ({
  MainView: {
    width: '100%',
    elevation: 25,
    shadowColor: isDark ? colors.palette.white : colors.shadowColor,
    shadowOpacity: 0.5,
    ...(Device.isIOS
      ? {
        shadowOffset: {
          width: 0,
          height: 0
        },
        shadowOpacity: 0.1,
        shadowRadius: 16
      }
      : {})
  } as ViewStyle,
  ButtonStyle: {
    flexDirection: 'row',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.blue100,
    borderRadius: 8,
    minWidth: 140,
    minHeight: 48,
    paddingHorizontal: 20
  },
  ButtonTextStyle: {
    marginLeft: 5,
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 16
  },

  TopContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    // borderBottomWidth: 1,
    // borderBottomColor: colors.palette.greyF2,
    paddingBottom: 10,
    marginBottom: 11,
    paddingHorizontal: 16
  } as ViewStyle,
  IconStyles: {
    height: 16,
    width: 16
  } as ImageStyle,
  FullAmountBox: {
    backgroundColor: colors.cardViewBackgroundColor,
    borderTopRightRadius: 16,
    borderTopLeftRadius: 16,
    paddingTop: 17
  },
  LeftContent: {
    flexDirection: 'row',
    gap: 8
  } as ViewStyle,
  PBWalletBalance: {
    flexDirection: 'row'
  } as ViewStyle,
  TextStyle1: {
    fontFamily: fonts.semibold,
    fontSize: 12,
    lineHeight: 15
  } as TextStyle,
  TextStyle2: {
    fontFamily: fonts.medium,
    fontSize: 10,
    lineHeight: 12,
    color: colors.palette.gre7A7
  } as TextStyle,
  TextStyle3: {
    fontFamily: fonts.semibold,
    fontSize: 14,
    lineHeight: 14
  } as TextStyle,
  BottomContent: {
    paddingHorizontal: 16,
    paddingBottom: 30,
    backgroundColor: colors.palette.white
  } as ViewStyle,

  Shimmer: {
    width: Device.screenWidth,
    height: 78,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.palette.greyE9E,
    backgroundColor: colors.palette.white
  },

  PaymentBottomSheet: {
    elevation: 0,
    shadowColor: colors.palette.white,
    shadowOpacity: 0,

    ...(Device.isIOS
      ? {
        shadowOffset: {
          width: 0,
          height: 0
        },
        shadowOpacity: 0,
        shadowRadius: 0
      }
      : {})
  }
}))
