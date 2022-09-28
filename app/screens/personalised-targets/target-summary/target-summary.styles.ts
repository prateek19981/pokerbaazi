import { fonts } from '@theme'
import { Device } from '@utils'
import { StyleSheet, ViewStyle } from 'react-native'

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    LoadingContainer: StyleSheet.absoluteFill as ViewStyle,
    ListFooter: {
      top: -1,
      backgroundColor: isDark ? colors.palette.black : colors.palette.white,
    },
    EmptyItemContainer: {
      backgroundColor: colors.palette.white,
      minHeight: 427,
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
      justifyContent: 'center',
      alignItems: 'center',
      paddingTop: 36,
    },
    EmptyImage: {
      minHeight: 193,
      width: 270,
    },
    TextContainer: {
      width: 270,
      alignItems: 'center',
      marginTop: 17,
      justifyContent: 'center',
      paddingBottom: 115,
    },
    Heading: {
      fontSize: 16,
      fontFamily: fonts.medium,
      color: colors.palette.gre7A7,
    },
    SubHeading: {
      fontSize: 14,
      fontFamily: fonts.regular,
      paddingTop: 4,
      color: colors.palette.greyA6A,
      textAlign: 'center',
    },
    ViewExpiredTargetsButton: {
      paddingVertical: 24,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
    },
    ViewExpiredTargetText: {
      fontSize: 14,
      lineHeight: 16.8,
      color: colors.palette.white,
    },
    ArrowDown: {
      height: 5,
      width: 9,
      marginLeft: 6,
      transform: [{ rotate: '-90deg' }],
    },
    ViewClaimContainer: {
      paddingTop: 24,
      backgroundColor: isDark ? colors.palette.black : colors.palette.white,
    },
    ViewClaimButton: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
    },
    ViewClaimText: {
      fontSize: 14,
      lineHeight: 16.8,
      color: isDark ? colors.palette.white : colors.palette.black,
      fontFamily: fonts.medium,
    },
    NoActiveContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 24,
    },
    NoActiveIcon: {
      width: Device.screenWidth - 32,
      height: 134,
    },
    GetActiveTargetContainer: {
      marginBottom: 24,
    },
    RecentClaimContainer: {
      backgroundColor: isDark ? colors.palette.black : colors.palette.white,
      paddingHorizontal: 16,
    },
    ClaimItemContainer: {
      minHeight: 77,
      alignItems: 'center',
      paddingTop: 15,
      borderColor: colors.palette.grey,
    },
  })
