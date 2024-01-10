import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  ProgressBackground: {
    borderRadius: 6,
    backgroundColor: colors.palette.blue385,
    paddingBottom: 10,
    height: 12,
  } as ViewStyle,

  ProgressText: {
    position: 'absolute',
    width: 80,
    textAlign: 'center',
    fontSize: 10,
    marginTop: 3,
    fontFamily: fonts.medium,
    color: colors.palette.yellowFFC0,
  } as TextStyle,

  Progress: {
    borderRadius: 6,
    paddingBottom: 10,
    height: 12,
    width: '50%'
  } as ViewStyle,

  ProgressBalloon: {
    borderRadius: 6,
    paddingBottom: 10,
    height: 100,
  } as ViewStyle,

})
