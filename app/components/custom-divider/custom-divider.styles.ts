import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors } from '@theme'

export const styles = StyleSheet.create({

  DividerContainer: {
    flexDirection: 'row',
    marginVertical: 14,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  DividerLine: {
    width: '100%',
    borderColor: colors.palette.grey646,
    height: 0,
    borderWidth: 0.5,
    flex: 0.2
  } as ViewStyle,

  DividerText: {
    textAlign: 'center',
    fontSize: 12,
    color: colors.palette.grey646
  } as TextStyle,

  OrTextContainer: {
    flex: 0.2,
  } as TextStyle,
})
