import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { StyleSheet } from 'react-native'

export const makeStyles = () =>
  StyleSheet.create({
    Avatar: {
      marginTop: 15,
      width: 56,
      height: 56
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
      textAlign: 'center'
    },
    StateText: {
      fontSize: 10,
      lineHeight: 14,
      color: colors.palette.greyA6A,
      textAlign: 'center'
    },
    RankIcon: {
      width: 32,
      height: 32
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
    Prize: {
      fontSize: 14,
      lineHeight: 20,
      fontFamily: fonts.bold,
      color: colors.palette.white,
      textAlign: 'center'
    },
    Points: {
      fontSize: 16,
      lineHeight: 24,
      fontFamily: fonts.bold,
      color: colors.palette.white,
      textAlign: 'center'
    },
    Container: {
      width: (Device.screenWidth - (32 + 35 + 16)) / 3,
      alignItems: 'center',
      marginRight: 8,
      padding: 8,
      overflow: 'visible'
    },
    ChangeIcon: {
      width: 16,
      height: 16
    },
    PointsContainer: {
      borderRadius: 88,
      borderColor: colors.palette.white24,
      borderWidth: 1,
      flexDirection: 'row',
      paddingRight: 6,
      paddingLeft: 10,
      justifyContent: 'center',
      alignItems: 'center',
      position: 'relative',
      top: -10
    },
    Seperator: {
      height: 8,
      width: '60%',
      paddingBottom: 4
    },
    AvatarContainer: {
      alignItems: 'center'
    },
    MarginLeft: {
      marginLeft: 16
    },
    OuterArrow: {
      position: 'absolute',
      left: 3,
      top: 14
    },
    MoreIcon: {
      width: 76,
      height: 64
    },
    ImageContainer: {
      position: 'absolute',
      top: '40%'
    }
  })
