import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  CardView: {
    marginHorizontal: 16,
    marginBottom: 30,
    borderWidth: 1,
    borderColor: isDark ? colors.palette.black0E : colors.palette.greyE9E,
    borderRadius: 16,
    borderCurve: 'continuous',
  } as ViewStyle,

  AnimationContainer: {
    paddingHorizontal: 16,
    borderColor: isDark ? colors.palette.gre7A7 : colors.palette.greyE9E,
    borderTopWidth: 1,
  } as ViewStyle,

  SettingsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 70,
    paddingHorizontal: 16
  } as ViewStyle,

  SettingsHeaderText: {
    color: colors.palette.gre7A7,
    fontFamily: fonts.medium,
    fontSize: 14,
  } as TextStyle,

  Arrow: {
    color: isDark ? colors.palette.white : colors.palette.grey9E
  },

})
