import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    Row: {
      flexDirection: 'row',
      alignItems: 'center',
    } as ViewStyle,

    ModalContainer: {
      justifyContent: 'flex-end',
    } as ViewStyle,

    DetailsContainer: {
      borderTopLeftRadius: 16,
      borderTopRightRadius: 16,
      backgroundColor: colors.palette.white,
      borderColor: colors.palette.whiteO1,
      borderWidth: 1,
      paddingHorizontal: 16,
      paddingTop: 35,
      paddingBottom: 24,
    } as ViewStyle,

    UnableToFetchIcon: {
      width: 48,
      height: 48,
      marginRight: 16,
    } as ImageStyle,

    InfoHeading: {
      color: colors.palette.grey373,
      fontFamily: fonts.medium,
      fontSize: 20,
      lineHeight: 24,
      paddingRight: 8,
      flex: 1,
    } as TextStyle,

    CustomTitleStyle: {
      fontSize: 18
    },

    InfoDetailText: {
      color: colors.palette.black80,
      fontSize: 12,
      lineHeight: 16,
      marginLeft: 6,
      marginVertical: 20,
    } as TextStyle,

    InfoDetailEmpty: {
      marginVertical: 12,
    } as ViewStyle,

    RetryButton: {
      backgroundColor: colors.palette.blue04,
      height: 48,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 8,
      flex: 1,
    } as ViewStyle,

    RetryButtonText: {
      color: colors.palette.white,
      fontSize: 14,
      fontFamily: fonts.medium,
    } as TextStyle,

    SecondaryButton: {
      backgroundColor: colors.palette.white,
      borderColor: colors.palette.black020,
      borderWidth: 1,
      height: 48,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 8,
      flex: 1,
      marginRight: 8,
    } as ViewStyle,

    SecondaryButtonText: {
      color: colors.palette.blue04,
      fontSize: 14,
      fontFamily: fonts.medium,
    } as TextStyle,
  })
