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
      paddingTop: 27,
      paddingBottom: 24,
    } as ViewStyle,

    UnableToFetchIcon: {
      width: 40,
      height: 40,
      marginRight: 10,
    } as ImageStyle,

    InfoHeading: {
      color: colors.palette.black212,
      fontFamily: fonts.medium,
      fontSize: 20,
      lineHeight: 24,
    } as TextStyle,

    InfoDetailText: {
      color: colors.palette.grey373,
      fontSize: 14,
      marginVertical: 20,
    } as TextStyle,

    RetryButton: {
      backgroundColor: colors.palette.blue04,
      height: 48,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 8,
      flex: 1,
      flexDirection: 'row',
    } as ViewStyle,

    RetryButtonText: {
      color: colors.palette.white,
      fontSize: 14,
      fontFamily: fonts.medium,
    } as TextStyle,

    ManuallyButton: {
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

    ManuallyButtonText: {
      color: colors.palette.blue04,
      fontSize: 14,
      fontFamily: fonts.medium,
    } as TextStyle,

    ArrowIcon: {
      height: 24,
      width: 24,
      marginLeft: 4,
      transform: [{ rotate: '-90deg' }],
      tintColor: colors.palette.white,
    } as ImageStyle,
  })
