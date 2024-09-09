import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: ObjectType): StyleSheet.NamedStyles<ObjectType> =>
  StyleSheet.create({
    Container: {
      flex: 1,
      backgroundColor: colors.screenBackgroundColorHigh
    } as ViewStyle,

    SwitchContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginVertical: 20,
      paddingHorizontal: 16
    } as ViewStyle,

    DarkModeText: {
      color: colors.inverseBlackWhiteColor,
      fontSize: 18,
      fontFamily: fonts.semibold
    } as TextStyle,

    ListContainer: {
      paddingHorizontal: 16
    } as ViewStyle,

    LottieContainer: {
      flex: 1,
      flexDirection: 'row',
      marginVertical: 10,
      alignItems: 'center',
      justifyContent: 'space-between',
      borderBottomWidth: 1,
      borderBottomColor: colors.cardViewSeparatorColor,
      height: 200
    } as ViewStyle,

    LottieTextContainer: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center'
    } as ViewStyle,

    LottieStyle: {
      width: 100,
      height: 100
    },

    LottieName: {
      color: colors.inverseBlackWhiteColor,
      fontSize: 16,
      fontFamily: fonts.semibold
    } as TextStyle,

    ControlsContainer: {
      flex: 1,
      marginVertical: 10,
      alignItems: 'flex-end'
    } as ViewStyle,

    Control: {
      width: 80,
      height: 30,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.palette.blue04,
      paddingHorizontal: 10,
      marginVertical: 6,
      borderRadius: 6
    } as ViewStyle,

    ControlText: {
      color: colors.palette.white,
      fontSize: 10,
      fontFamily: fonts.medium,
      textAlign: 'center'
    } as TextStyle
  })
