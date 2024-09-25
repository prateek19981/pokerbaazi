import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    SkillScoreContainer: {
      backgroundColor: colors.palette.black00,
      borderWidth: 1,
      borderRadius: 24,
      width: 72,
      borderColor: colors.palette.white,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center'
    } as ViewStyle,

    SkillScoreContainerSelf: {
      borderColor: colors.palette.blueC9
    } as ViewStyle,

    SkillScoreContainerOpponent: {
      borderColor: colors.palette.redAE3
    } as ViewStyle,

    SkillScoreTextContainer: {
      padding: 4
    } as TextStyle,

    SkillScoreTextContainerBorder: {
      borderRightWidth: 0.5,
      borderColor: colors.palette.grey7A
    } as TextStyle,

    SkillScoreText: {
      textAlign: 'center',
      fontSize: 16,
      fontFamily: fonts.bold,
      color: colors.palette.whiteFF
    } as TextStyle
  })
