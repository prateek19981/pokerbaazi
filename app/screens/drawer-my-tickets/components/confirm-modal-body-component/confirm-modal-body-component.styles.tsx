import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any): StyleSheet.NamedStyles<ObjectType> =>
  StyleSheet.create({
    Container: {
      backgroundColor: colors.palette.white,
      paddingHorizontal: 16
    } as ViewStyle,

    HeadingContainer: {
      paddingBottom: 24,
      flexDirection: 'row',
      alignItems: 'center',
      borderBottomColor: colors.palette.greyE9E,
      borderBottomWidth: 1,
      marginBottom: 20
    } as ViewStyle,

    Heading: {
      fontSize: 18,
      color: colors.palette.black212,
      fontFamily: fonts.semibold
    } as TextStyle,

    WarningMsgContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 3,
      alignSelf: 'stretch'
    } as ViewStyle,

    MoreIcon: {
      flexShrink: 0
    },

    WarningText: {
      color: colors.palette.gre7A7,
      fontSize: 12
    } as TextStyle,

    ModalCancelConfirmButton: {
      flexDirection: 'row',
      justifyContent: 'space-evenly',
      gap: 16
    } as ViewStyle,

    CancelButton: {
      backgroundColor: colors.palette.white,
      borderColor: colors.palette.blue04,
      borderWidth: 1,
      justifyContent: 'center',
      alignItems: 'center',
      height: 48,
      borderRadius: 8,
      marginTop: 16,
      flex: 1
    } as ViewStyle,

    ConfirmButton: {
      backgroundColor: colors.palette.blue04,
      justifyContent: 'center',
      alignItems: 'center',
      height: 48,
      borderRadius: 8,
      marginTop: 16,
      flex: 1
    } as ViewStyle,

    CancelButtonText: {
      color: colors.palette.blue04,
      fontSize: 16,
      fontFamily: fonts.medium
    } as TextStyle,

    ConfirmButtonText: {
      color: colors.palette.white,
      fontSize: 16,
      fontFamily: fonts.medium
    } as TextStyle,

    WarningImage: {
      width: 40,
      height: 40,
      marginRight: 16
    } as ImageStyle
  })
