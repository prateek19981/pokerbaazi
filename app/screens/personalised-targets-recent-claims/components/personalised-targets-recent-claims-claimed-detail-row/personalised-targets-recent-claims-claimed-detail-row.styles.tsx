import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    Container: {
      backgroundColor: isDark ? colors.palette.black : colors.palette.white,
      paddingHorizontal: 16,
      justifyContent: 'center',
    } as ViewStyle,

    Divider: {
      height: 1,
      backgroundColor: colors.palette.greyBEB,
    } as ViewStyle,

    SubContainer: {
      flexDirection: 'row',
      paddingVertical: 13,
    } as ViewStyle,

    LeftContainer: {
      flex: 1.3,
      flexDirection: 'column',
      justifyContent: 'center',
    } as ViewStyle,

    Heading: {
      fontSize: 12,
      fontFamily: fonts.regular,
      marginBottom: 3,
      color: isDark ? colors.palette.white : colors.palette.black,
    } as TextStyle,

    Subheading: {
      fontSize: 10,
      fontFamily: fonts.medium,
      marginBottom: 3,
      color: isDark ? colors.palette.white : colors.palette.black,
    } as TextStyle,

    Date: {
      color: colors.palette.greyBDB,
      fontSize: 10,
      textTransform: 'uppercase',
    } as TextStyle,

    RightContainer: {
      flex: 1,
      alignItems: 'flex-start',
      justifyContent: 'center',
    } as ViewStyle,

    PopUpContainer: {
      backgroundColor: colors.palette.greyF2,
      borderRadius: 4,
      minHeight: 70,
      minWidth: 300,
      flexDirection: 'column',
      justifyContent: 'space-around',
      alignItems: 'center',
    } as ViewStyle,

    TourneyName: {
      fontSize: 14,
      fontFamily: fonts.medium,
      marginTop: 15,
    } as TextStyle,

    DateContainer: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
    } as ViewStyle,

    TourneyDate: {
      fontSize: 10,
      lineHeight: 12,
      marginRight: 8,
    } as TextStyle,

    Gradient: {
      borderRadius: 4,
      paddingHorizontal: 6,
      paddingVertical: 2,
    } as ViewStyle,

    TourneyTime: {
      fontFamily: fonts.regular,
      lineHeight: 16,
      fontSize: 12,
      color: colors.palette.black2E,
    } as TextStyle,

    PrizeViewContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'row',
      borderLeftWidth: 1,
      marginVertical: 3,
      borderColor: isDark ? colors.palette.white : colors.palette.greyD9,
    } as ViewStyle,

    PrizeValue: {
      fontSize: 10,
      fontFamily: fonts.regular,
      color: isDark ? colors.palette.white : colors.palette.black00,
      paddingHorizontal: 8,
    } as TextStyle,

    InfoIcon: {
      width: 12,
      height: 12,
      marginLeft: 3,
    } as ViewStyle,
    PrizeHintContainer: {
      height: 40,
      marginTop: 10,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 5
    },
    PrizeHintText: {
      fontFamily: fonts.regular,
      fontSize: 10,
      paddingHorizontal: 5,
      textAlign: 'center'
    }
  })
