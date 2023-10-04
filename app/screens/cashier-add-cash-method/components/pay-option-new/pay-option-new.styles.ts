import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    CheckedNB: { position: 'absolute', zIndex: 50, right: -8, top: -8 },
    FlexGap: {
      flex: 1,
    },
    SectionTitle: {
      fontFamily: fonts.medium,
      color: colors.inverseBlackWhiteColor,
      fontSize: 14,
      marginTop: 21,
      marginBottom: 8,
    } as TextStyle,
    StripContainer: { backgroundColor: isDark ? colors.palette.black : colors.palette.whiteF8F, paddingHorizontal: 16, paddingVertical: 4 },

    Container: {
      backgroundColor: colors.cardViewBackgroundColor,
      borderRadius: 8,
      overflow: 'hidden'
    } as ViewStyle,

    SubContainerNB: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: 5,
      marginHorizontal: 16,
      // borderRadius: 8,
      // backgroundColor: colors.palette.white,
    } as ViewStyle,
    SubContainerUPI: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      marginTop: 16,
      marginBottom: 8,
      paddingHorizontal: 8,
    } as ViewStyle,

    SubContainer: {
      // flexDirection: 'row',
      // justifyContent: 'space-between',
      // marginTop: 5,
      // marginHorizontal: 16,
      borderRadius: 8,
      // backgroundColor: colors.palette.white,
    } as ViewStyle,

    LowSuccessRateImage: {
      position: 'absolute',
      height: 15,
      width: 15,
      top: -5,
      left: -5,
    } as ImageStyle,

    RecommendedItemContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginVertical: 10,
      borderRadius: 8,
      paddingHorizontal: 16,
    } as ViewStyle,
    RecommendedItemSelectedContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginVertical: 10,
      borderRadius: 8,
      paddingHorizontal: 16,
      borderColor: colors.palette.lightblue,
      backgroundColor: colors.palette.lightblue10
    } as ViewStyle,
    RecommendedItemNotSelectedContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginVertical: 10,
      borderRadius: 8,
      paddingHorizontal: 16,
    } as ViewStyle,

    OptionItemContainerNotSelected: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'flex-start',
      padding: 16,
      borderRadius: 8,
      height: 72,
    } as ViewStyle,

    OptionItemContainerSelected: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'flex-start',
      padding: 16,
      borderWidth: 1.5,
      borderRadius: 8,
      borderColor: colors.palette.blue100,
      backgroundColor: colors.palette.blue100 + '10',
      height: 72,
    } as ViewStyle,

    OptionUpiContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 8,
      marginTop: 1,
      marginLeft: 8,
    } as ViewStyle,

    OptionNBItemContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: 5,
      marginBottom: 10,
    } as ViewStyle,

    OptionItemNetBankingContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      // marginBottom: 10,
      // marginTop: 5,
      borderWidth: 1,
    } as ViewStyle,

    IconContainer: {
      height: 40,
      width: 40,
      borderRadius: 8,
      borderColor: colors.palette.whiteD3,
      backgroundColor: colors.palette.white,
      borderWidth: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    IconContainerSelected: {
      height: 40,
      width: 40,
      borderRadius: 8,
      borderColor: colors.palette.lightblue,
      backgroundColor: colors.palette.white,
      borderWidth: 1.5,
      justifyContent: 'center',
      alignItems: 'center',
    },
    IconContainerNotSelected: {
      height: 40,
      width: 40,
      borderRadius: 8,
      borderColor: colors.palette.whiteD3,
      backgroundColor: colors.palette.white,
      borderWidth: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },

    UpiIconContainerSelected: {
      width: 90,
      height: 40,
      borderRadius: 8,
      borderColor: colors.palette.lightblue,
      backgroundColor: colors.palette.white,
      borderWidth: 1.5,
      justifyContent: 'center',
      alignItems: 'center',
    } as ViewStyle,

    UpiIconContainerNotSelected: {
      width: 90,
      height: 40,
      borderRadius: 8,
      borderColor: isDark ? colors.palette.greyEE : colors.palette.whiteD3,
      backgroundColor: colors.palette.white,
      borderWidth: 1,
      justifyContent: 'center',
      alignItems: 'center',
    } as ViewStyle,

    RecommendedText: {
      fontFamily: fonts.regular,
      color: isDark ? colors.palette.grayB7 : colors.inverseBlackWhiteColor,
      marginHorizontal: 12,
      fontSize: 14,
      flex: 1,
    } as TextStyle,

    DashContainer: {
      flexDirection: 'row',
      overflow: 'hidden',
    } as ViewStyle,

    Dash: {
      height: 1,
      width: 5,
      backgroundColor: isDark ? colors.palette.grey41 : colors.palette.whiteD3,
      marginRight: 3,
    } as ViewStyle,

    PlaceholderOptionName: {
      fontFamily: fonts.regular,
      fontSize: 8,
      color: colors.palette.black,
      textAlign: 'center',
      padding: 3,
    } as TextStyle,

    PlaceholderOptionNameUPI: {
      fontFamily: fonts.regular,
      fontSize: 12,
      color: colors.palette.black,
      textAlign: 'center',
      padding: 3,
    } as TextStyle,

    PlaceholderOptionNameUPISelected: {
      fontFamily: fonts.regular,
      fontSize: 12,
      color: isDark ? colors.palette.white : colors.palette.black,
      textAlign: 'center',
      padding: 3,
    } as TextStyle,

    BankName: {
      fontSize: 14,
      color: isDark ? colors.palette.grayB7 : colors.inverseBlackWhiteColor,
      marginLeft: 12,
      textAlign: 'center',
    } as TextStyle,
    BankNameNB: {
      marginTop: 5,
      fontSize: 8,
      color: isDark ? colors.palette.grayB7 : colors.inverseBlackWhiteColor,
      width: 40,
      textAlign: 'center'
    } as TextStyle,
    NoteContainer: {
      flexDirection: 'row',
      paddingHorizontal: 5,
      marginTop: 7,
      backgroundColor: isDark ? colors.palette.grey41 : colors.palette.greyF1,
      borderLeftWidth: 2,
      borderLeftColor: colors.palette.goldFB,
      borderRadius: 2,
      alignItems: 'flex-start',
      paddingVertical: 5,
      marginBottom: 10,
    } as ViewStyle,

    NoteBold: {
      fontFamily: fonts.medium,
      fontSize: 10,
      color: isDark ? colors.palette.whiteEA : colors.palette.greyD4D,
      paddingHorizontal: 5,
    } as TextStyle,

    Note: {
      fontFamily: fonts.regular,
      fontSize: 10,
      color: isDark ? colors.palette.whiteEA : colors.palette.greyD4D,
      marginRight: 15,
      paddingRight: 16,
    } as TextStyle,

    ViewAllTextContainer: {
      padding: 8,
      alignItems: 'center',
      justifyContent: 'space-between',
      // flexDirection: 'row',
    },

    ViewAllText: {
      fontSize: 10,
      fontFamily: fonts.regular,
      color: isDark ? colors.palette.whiteEA : colors.palette.blue04,
      paddingHorizontal: 6,
    } as TextStyle,
  })
