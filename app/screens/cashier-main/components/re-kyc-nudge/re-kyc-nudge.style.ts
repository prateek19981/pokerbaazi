import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const makeStyles = (moreThan10Days: boolean) =>
  StyleSheet.create({
    NudgeContainer: {
      bottom: 0,
      borderRadius: 16,
      paddingHorizontal: 16,
      backgroundColor: moreThan10Days ? colors.palette.orangeFEF : colors.palette.redFFF,
      flexDirection: 'row',
      marginHorizontal: 16,
      paddingVertical: 16,
      paddingRight: 16,
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: 16
    } as ViewStyle,

    ViewButtonContainer: {
      paddingVertical: 4,
      borderRadius: 36,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center'
    } as ViewStyle,

    ViewText: {
      color: colors.palette.black212,
      fontSize: 16,
      fontFamily: fonts.medium,
      lineHeight: 19,
      marginRight: 11
    } as TextStyle,
    Image: {
      width: 40,
      height: 40,
      marginRight: 16
    },
    RightContainer: {
      flexDirection: 'row',
      alignItems: 'center'
    },
    Text: {
      fontSize: 14,
      lineHeight: 17,
      fontFamily: fonts.medium,
      color: colors.palette.black212,
      marginBottom: 4
    },
    InfoIcon: {
      paddingHorizontal: 4
    },
    ButtonContainer: {
      borderColor: moreThan10Days ? colors.palette.redF27 : colors.palette.redD5,
      borderRadius: 6,
      alignItems: 'center',
      justifyContent: 'center',
      width: 88,
      height: 33
    },
    ButtonTitle: {
      fontSize: 14,
      lineHeight: 16,
      fontFamily: fonts.medium,
      textTransform: 'uppercase',
      color: moreThan10Days ? colors.palette.redF27 : colors.palette.redD5
    },
    TimerText: {
      fontSize: 12,
      lineHeight: 15,
      color: colors.palette.redF27,
      marginTop: 4
    },
    TimerContainer: {
      flexDirection: 'row',
      borderRadius: 4,
      flex: 0,
      paddingVertical: 2,
      paddingHorizontal: 8,
      backgroundColor: moreThan10Days ? colors.palette.orange012 : colors.palette.red012
    },
    ImageContainer: {
      backgroundColor: colors.palette.white,
      width: 40,
      height: 40,
      borderRadius: 8,
      marginRight: 16,
      alignItems: 'center',
      justifyContent: 'center'
    },
    RedBackground: {
      backgroundColor: colors.palette.redFFF
    },
    RedBorder: {
      borderColor: colors.palette.redD5
    },
    RedText: {
      color: colors.palette.redD5
    },
    ExpiredText: {
      fontSize: 10,
      lineHeight: 16,
      color: colors.palette.gre7A7
    },
    Time: {
      fontSize: 10,
      lineHeight: 16,
      fontFamily: fonts.semibold,
      color: moreThan10Days ? colors.palette.redF27 : colors.palette.redD5,
      borderRadius: 8
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center'
    }
  })
