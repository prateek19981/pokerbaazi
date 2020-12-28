import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({

  TabsContainer: {
    height: 120,
    backgroundColor: colors.palette.black1A,
  } as ViewStyle,

  Container: {
    paddingVertical: 5,
    flexDirection: 'row',
    justifyContent: 'center'
  } as ViewStyle,

  JoinSimilarContainer: {
    paddingVertical: 5,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center'
  } as ViewStyle,

  ButtonContainer: {
    width: 120,
    marginHorizontal: 2,
  } as ViewStyle,

  ButtonTitle: {
    fontSize: 12,
  } as ViewStyle,
})
