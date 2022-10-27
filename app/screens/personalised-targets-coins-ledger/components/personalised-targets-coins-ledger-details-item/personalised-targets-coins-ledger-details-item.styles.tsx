import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    FriendReferralStage: {
      flexDirection: 'row',
      width: '100%',
      marginLeft: 5,
      paddingLeft: 10,
      paddingRight: 20,
    } as ViewStyle,

    AlignItemCenter: {
      alignItems: 'center',
    } as ViewStyle,

    InactiveLineIndicator: {
      height: 95,
      width: 0,
      borderColor: colors.palette.blue208,
      borderRightWidth: 1,
      borderStyle: 'dotted',
      borderRadius: 1,
      borderWidth: 1,
    } as ViewStyle,

    InactiveIndicator: {
      height: 15,
      width: 15,
      backgroundColor: colors.palette.blue208,
      transform: [{ rotate: '45deg' }],
      borderRadius: 4,
    } as ViewStyle,

    RightComponent: {
      flex: 1,
      marginLeft: 8,
    } as ViewStyle,

    Date: {
      color: colors.palette.greyBDB,
      fontSize: 12,
      fontFamily: fonts.regular,
      marginBottom: 4,
    } as TextStyle,

    TopMargin: {
      marginTop: 5,
    },

    GameTypeBadge: {
      minWidth: 64,
      minHeight: 20,
      position: 'absolute',
      top: 2,
      left: 28,
      borderRadius: 2,
      overflow: 'hidden',
      elevation: 1000,
    } as ViewStyle,

    GameTypeBadgeText: {
      textAlign: 'center',
      color: colors.palette.white,
      fontSize: 10,
      fontFamily: fonts.regular,
    } as TextStyle,

    Container: {
      flex: 1,
      borderRadius: 8,
    } as ViewStyle,

    CardView: {
      marginTop: 12,
      backgroundColor: isDark ? colors.palette.white : colors.cardViewBackgroundColor,
      flexDirection: 'row',
      borderRadius: 6,
      justifyContent: 'space-around',
      padding: 14,
      alignItems: 'center',
    } as ViewStyle,

    SubHeading: {
      fontSize: 10,
      fontFamily: fonts.regular,
      color: colors.palette.black80,
    } as TextStyle,

    Heading: {
      fontSize: 14,
      fontFamily: fonts.semibold,
      color: colors.palette.black21,
      marginLeft: 4,
    } as TextStyle,

    TargetCoinImage: {
      width: 16,
      height: 16,
    } as ImageStyle,

    ImageContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
    } as ViewStyle,

    Divider: {
      height: 30,
      width: 0,
      borderRightColor: colors.palette.greyA6A,
      borderRightWidth: 1,
      marginTop: 5,
    },
    DateDivider: {
      height: 3,
      width: 25,
      borderTopColor: colors.palette.blueF4,
      borderTopWidth: 1,
    },

    DateContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginLeft: 2,
    } as ViewStyle,

    Blinds: {
      fontSize: 12.5,
      fontFamily: fonts.semibold,
      color: colors.palette.black21,
      marginLeft: 4,
    } as TextStyle,

    CoinsContainer: {
      flexBasis: '45%',
      alignItems: 'center',
    } as ViewStyle,
  })
