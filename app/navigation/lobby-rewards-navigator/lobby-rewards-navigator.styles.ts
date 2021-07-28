import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({

  IndicatorStyle: {
    backgroundColor: colors.palette.blue04,
    flex: 1
  } as ViewStyle,

  TabBarContentContainerStyle: {
    paddingVertical: 10,
    marginHorizontal: 15,
    paddingHorizontal: 5
  } as ViewStyle,

  LabelStyle: {
    fontSize: 12,
    fontFamily: fonts.regular,
    justifyContent: 'center',
    alignItems: 'center',
    textTransform: 'capitalize',
    color: colors.palette.grey9E
  } as TextStyle,

  ActiveLabelStyle: {
    color: colors.palette.blue04
  } as TextStyle,

  ActiveTabContainerStyle: {
    borderBottomWidth: 2,
    borderColor: colors.palette.blue04
  } as ViewStyle,

  TabContainerStyle: {
    marginBottom: 5,
    backgroundColor: colors.palette.white
  } as ViewStyle
})
