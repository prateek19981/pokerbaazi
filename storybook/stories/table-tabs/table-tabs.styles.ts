import { StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    paddingBottom: 50
  } as ViewStyle,

  TabsContainer: {
    height: 120,
    backgroundColor: colors.palette.black1A,
  } as ViewStyle,

  UseContainer: {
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
