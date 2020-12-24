import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flexDirection: 'row',
    backgroundColor: colors.palette.white,
    borderRadius: 0,
  } as ViewStyle,

  ButtonContainer: {
    flex: 1,
    marginTop: 10,
    alignItems: "center",
    justifyContent: "center",
  } as ViewStyle,

  TextStyle: {
    fontSize: 12,
    marginVertical: 5,
    color: colors.palette.blue04
  } as TextStyle,

  IndicatorStyle: {
    height: 2,
    width: 94,
    marginTop: 3,
    backgroundColor: colors.palette.blue04,
  } as ViewStyle,
})
