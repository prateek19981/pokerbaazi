import { TextStyle, ViewStyle } from 'react-native'
import { createStyleSheet, fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = createStyleSheet((colors, isDark) => ({
  SheetContainer: {} as ViewStyle,

  TransparentView: {
    opacity: 0,
    height: 0
  },

  EmptyView: {},

  AmountAndMethodContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 8
  },

  SheetView: {
    width: '100%',
    paddingBottom: 22, // bottom bar ios
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    // shadow
    borderRadius: 6,
    backgroundColor: isDark ? colors.palette.black81C : colors.cardViewBackgroundColor,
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
  },
  ButtonContainer: {
    height: 48,
    paddingHorizontal: 14,
    alignSelf: 'flex-end'
  },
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
  ButtonStyleDisabled: {
    backgroundColor: isDark ? colors.palette.black80 : colors.palette.greyA6A
  },
  ButtonTextStyle: {
    marginLeft: 5,
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 16
  },
  DisabledButtonTextStyle: {
    color: colors.palette.white
  },
  FlexGap: {
    flex: 1
  },
  TotalAmountContainer: {
    paddingHorizontal: 14,
    flex: 1
  },
  TotalValueWithoutDiscount: {
    color: colors.palette.grey909,
    fontFamily: fonts.medium,
    fontSize: 12,
    textDecorationLine: 'line-through'
  },
  TotalHeading: {
    color: isDark ? colors.palette.greyA6A : colors.palette.grey909,
    fontSize: 12,
    marginRight: 3
  },
  TotalValueWithDiscount: {
    color: isDark ? colors.palette.white : colors.palette.black212,
    fontFamily: fonts.medium,
    fontSize: 14,
    marginLeft: 5
  },
  VerticalLine: {
    height: 12,
    width: 1,
    backgroundColor: colors.palette.green4E,
    marginHorizontal: 5
  } as ViewStyle,
  SecuredStyle: {
    color: colors.palette.green4E,
    fontFamily: fonts.medium,
    fontSize: 14
  } as TextStyle,
  RowCenter: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 1
  },
  CardImage: {
    height: 20,
    width: 20
  },
  GstPaidContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 6,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    overflow: 'visible'
  } as ViewStyle,

  HurrayLottie: {
    height: 12,
    width: 42,
    position: 'absolute',
    transform: [{ scale: 2 }, { rotate: '30deg' }, { translateY: -1 }]
  },

  GstPaidText: {
    color: colors.palette.green4E,
    fontSize: 12,
    fontFamily: fonts.medium,
    marginHorizontal: 4
  } as TextStyle,

  LowSuccessStyle: {
    fontFamily: fonts.regular,
    fontSize: 11,
    color: colors.palette.red49,
    paddingLeft: 26
  },

  BetterCvvInputContainer: {
    marginTop: -8
  },
  AicContainer: {
    margin: 8,
    paddingHorizontal: 12,
    paddingVertical: 16,
    borderRadius: 8,
    backgroundColor: colors.palette.whiteFBF
  },
  RowInBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  } as ViewStyle,
  AicLogoContainer: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 4,
    borderWidth: 0.4,
    borderColor: colors.palette.goldD8,
    flexDirection: 'row'
  },
  MarginBottom: {
    marginBottom: 16
  },
  AicAmountText: {
    fontSize: 14,
    lineHeight: 17,
    fontFamily: fonts.semibold
  } as TextStyle,
  ValidDateText: {
    color: colors.palette.grey909,
    fontSize: 12,
    lineHeight: 15,
    fontFamily: fonts.medium
  } as TextStyle,
  PrimaryText: {
    fontSize: 12,
    lineHeight: 15,
    fontFamily: fonts.semibold
  },
  AicText: {
    color: colors.palette.goldAE,
    fontSize: 12,
    lineHeight: 15,
    fontFamily: fonts.bold
  } as TextStyle,
  MediumText: {
    fontFamily: fonts.medium
  },
  AicIcon: {
    width: 12,
    height: 14,
    marginRight: 4
  },
  WalletContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 16,
    marginBottom: 16,
    marginTop: 8
  } as ViewStyle,
  LinesBg: {
    width: 300,
    height: 150,
    position: 'absolute',
    bottom: 0,
    right: 0
  }
}))
