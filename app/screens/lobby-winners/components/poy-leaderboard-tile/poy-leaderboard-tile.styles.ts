import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { ImageStyle, StyleSheet } from 'react-native'

export const makeStyles = () =>
  StyleSheet.create({
    Avatar: {
      width: 56,
      height: 56,
      marginRight: 12
    },
    FlexRow: {
      flexDirection: 'row',
      alignItems: 'center'
    },
    JustifyInBetween: {
      justifyContent: 'space-between'
    },
    UserNameText: {
      color: colors.palette.white,
      fontSize: 12,
      lineHeight: 16,
      fontFamily: fonts.medium,
      paddingBottom: 2
    },
    StateText: {
      fontSize: 11,
      lineHeight: 14,
      color: colors.palette.greyA6A
    },
    RankIcon: {
      width: 32,
      height: 32,
      marginRight: 4
    },
    RankBackground: {
      padding: 4,
      borderWidth: 0.5,
      borderRadius: 8,
      backgroundColor: colors.palette.black008,
      borderColor: colors.palette.white006
    },
    RankChangeText: {
      fontSize: 16,
      lineHeight: 24,
      fontFamily: fonts.bold
    },
    RankChangeSubText: {
      fontSize: 10,
      lineHeight: 14,
      fontFamily: fonts.medium,
      color: colors.palette.grey646
    },
    Container: {
      marginHorizontal: 16,
      borderRadius: 16
    },
    TopSubContainer: {
      paddingBottom: 16,
      borderRadius: 16,
      overflow: 'hidden'
    },
    MsgContainer: {
      borderRadius: 8,
      backgroundColor: colors.palette.yellow247,
      flexDirection: 'row',
      padding: 8,
      marginTop: 16,
      justifyContent: 'space-between'
    },
    BottomText: {
      fontSize: 10,
      lineHeight: 16,
      color: colors.palette.greyA6A
    },
    PrizeAmount: {
      fontSize: 12,
      lineHeight: 16,
      color: colors.palette.yellowF7,
      fontFamily: fonts.bold
    },
    PrizeText: {
      color: colors.palette.grayBE,
      fontSize: 10,
      lineHeight: 16,
      fontFamily: fonts.medium
    },
    Sparkle: {
      width: 4,
      height: 4,
      marginHorizontal: 4
    },
    BottomContainer: {
      flexDirection: 'row',
      padding: 16,
      justifyContent: 'space-between',
      alignItems: 'center'
    },
    PointsText: {
      color: colors.palette.greyD3D,
      fontSize: 14,
      lineHeight: 20
    },
    PointsValue: {
      color: colors.palette.white,
      fontSize: 14,
      lineHeight: 20,
      fontFamily: fonts.medium
    },
    RankValue: {
      color: colors.palette.white,
      fontSize: 14,
      lineHeight: 16,
      fontFamily: fonts.bold,
      textAlign: 'center'
    },
    MainContainer: {
      backgroundColor: colors.palette.white,
      paddingTop: 24
    },
    EndOnContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      paddingVertical: 8,
      borderBottomRightRadius: 24,
      borderBottomLeftRadius: 24,
      marginBottom: 12
    },

    EndOnClock: {
      height: 12,
      width: 12,
      marginRight: 4
    },

    EndOnDot: {
      width: 2,
      height: 2,
      borderRadius: 2,
      marginRight: 2,
      backgroundColor: colors.palette.grayBE
    },

    EndOnText: {
      color: colors.palette.greyD3D,
      fontSize: 10,
      lineHeight: 14,
      marginRight: 2
    },

    EndOnTextMedium: {
      fontFamily: fonts.medium
    },
    TopText: {
      fontSize: 16,
      lineHeight: 24,
      paddingTop: 4,
      color: colors.palette.greyF2,
      fontFamily: fonts.semibold,
      textAlign: 'center'
    },
    HeaderGradient: {
      height: 32,
      width: Device.screenWidth - 32,
      position: 'absolute'
    },
    Bold: {
      fontFamily: fonts.bold
    },
    UserNameContainer: {
      flex: 1,
      marginLeft: 30
    },
    FlexEnd: { flex: 1, justifyContent: 'flex-end' },
    SecondaryText: {
      color: colors.palette.white,
      fontSize: 12,
      lineHeight: 16,
      fontFamily: fonts.medium,
      paddingBottom: 2,
      textAlign: 'right'
    }
  })
