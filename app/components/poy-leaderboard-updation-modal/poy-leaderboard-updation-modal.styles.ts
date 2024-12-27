import { StyleSheet, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const makeStyles = () =>
  StyleSheet.create({
    InfoModalContainer: {
      justifyContent: 'flex-end'
    } as ViewStyle,
    MainContainer: {
      backgroundColor: colors.palette.blueF4,
      paddingHorizontal: 16,
      paddingVertical: 16,
      borderTopLeftRadius: 24,
      borderTopRightRadius: 24
    },
    PrimaryHeader: {
      fontSize: 16,
      fontFamily: fonts.semibold,
      lineHeight: 24
    },
    SecondaryHeader: {
      fontSize: 12,
      fontFamily: fonts.medium,
      lineHeight: 16,
      paddingBottom: 16,
      color: colors.palette.gre7A7
    },
    LightBulbIcon: {
      width: 24,
      height: 24,
      marginRight: 8
    },
    MsgContainer: {
      padding: 16,
      flexDirection: 'row',
      backgroundColor: colors.palette.grey427,
      borderRadius: 16,
      marginBottom: 16
    },
    MsgHeader: {
      fontSize: 14,
      fontFamily: fonts.medium,
      lineHeight: 17,
      marginBottom: 8
    },
    MsgText: {
      fontSize: 12,
      color: colors.palette.gre7A7,
      lineHeight: 15,
      marginBottom: 8
    },
    ButtonTitleStyle: {
      fontSize: 16,
      fontFamily: fonts.medium,
      lineHeight: 24,
      paddingVertical: 12,
      color: colors.palette.white,
      textAlign: 'center'
    },
    ButtonStyle: {
      backgroundColor: colors.palette.blue04,
      borderRadius: 8,
      marginBottom: 24,
      alignItems: 'center'
    },
    MsgTextContainer: {
      flex: 1
    },
    StatsTile: {
      marginBottom: 16
    },
    ArrowImages: {
      width: 61,
      height: 42,
      position: 'absolute',
      right: 16,
      top: 16
    }
  })
