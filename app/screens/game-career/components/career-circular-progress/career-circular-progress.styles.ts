import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  StatContainer: {
    width: 80,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  ProgressBar: {
    width: 64,
    height: 60
  } as ViewStyle,

  LabelContainer: {
    position: 'absolute',
    top: 18,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  LabelInfoContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    marginTop: 5,
  } as ViewStyle,

  LabelText: {
    color: colors.palette.black00,
    fontSize: 16,
    fontFamily: fonts.semibold
  } as TextStyle,

  CategoryText: {
    textAlign: 'center',
    color: colors.palette.grey4F,
    fontSize: 10,
    fontFamily: fonts.medium,
    marginRight: 3,
  } as TextStyle,
})
