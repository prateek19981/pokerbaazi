import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    SheetContainer: {
      // position: 'absolute',
      // left: 0,
      // right: 0,
      // bottom: 0,
      // zIndex: 100,
    } as ViewStyle,

    TransparentView: {
      opacity: 0,
      height: 0
    },

    EmptyView: {
      // height: 10
    },

    AmountAndMethodContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingTop: 8,
    },

    SheetView: {
      // alignItems: 'center'
      width: '100%',
      paddingBottom: 22, // bottom bar ios
      borderTopLeftRadius: 12,
      borderTopRightRadius: 12,
      // shadow
      borderRadius: 6,
      // ...isDark ? { borderWidth: 1, borderBottomWidth: 0, borderColor: colors.palette.grey373 } : {},
      backgroundColor: isDark ? colors.palette.black81C : colors.cardViewBackgroundColor,
      elevation: 25,
      shadowColor: isDark ? colors.palette.white : colors.shadowColor,
      shadowOpacity: 0.5,

      ...Device.isIOS ? {
        shadowOffset: {
          width: 0,
          height: 0,
        },
        shadowOpacity: 0.1,
        shadowRadius: 16,
      } : {}
    },
    ButtonContainer: {
      // width: '100%',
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
      paddingHorizontal: 20,
    },
    ButtonStyleDisabled: {
      backgroundColor: isDark ? colors.palette.black80 : colors.palette.greyA6A,
    },
    ButtonTextStyle: {
      marginLeft: 5,
      color: colors.palette.white,
      fontFamily: fonts.medium,
      fontSize: 16,
    },
    DisabledButtonTextStyle: {
      color: colors.palette.white,
    },
    FlexGap: {
      flex: 1,
    },
    TotalAmountContainer: {
      // alignItems: 'center',
      paddingHorizontal: 14,
      // paddingBottom: 15,
      // paddingTop: 10,
      flex: 1
    },
    TotalValueWithoutDiscount: {
      color: colors.palette.grey909,
      fontFamily: fonts.medium,
      fontSize: 12,
      textDecorationLine: 'line-through',
    },
    TotalHeading: {
      color: isDark ? colors.palette.greyA6A : colors.palette.grey909,
      fontSize: 12,
      marginRight: 3,
    },
    TotalValueWithDiscount: {
      color: isDark ? colors.palette.white : colors.palette.black212,
      fontFamily: fonts.medium,
      fontSize: 14,
      marginLeft: 5,
    },
    VerticalLine: {
      height: 12,
      width: 1,
      backgroundColor: colors.palette.green4E,
      marginHorizontal: 5,
    } as ViewStyle,
    SecuredStyle: {
      color: colors.palette.green4E,
      fontFamily: fonts.medium,
      fontSize: 14,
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
      // marginTop: -5,
      overflow: 'visible'
    } as ViewStyle,

    HurrayLottie: {
      height: 12,
      width: 42,
      position: 'absolute',
      transform: [{ scale: 2 }, { rotate: '30deg' }, { translateY: -1 }],
    },

    GstPaidText: {
      color: colors.palette.green4E,
      fontSize: 12,
      fontFamily: fonts.medium,
      marginHorizontal: 4
    } as TextStyle,

    BetterCvvInputContainer: {
      marginTop: -8
    }
  })
