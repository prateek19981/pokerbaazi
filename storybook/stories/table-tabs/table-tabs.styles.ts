import { StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    paddingBottom: 50
  } as ViewStyle,

  TabsContainer: {
    height: 80,
    backgroundColor: colors.palette.black1A,
  } as ViewStyle,

  TabsSubContainer: {
    position: 'absolute',
    top: 20,
    left: 55,
    right: 55,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  UseContainer: {
    paddingVertical: 5,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  JoinSimilarContainer: {
    paddingVertical: 5,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center'
  } as ViewStyle,

  ButtonContainer: {
    flex: 1,
    marginHorizontal: 1,
    borderRadius: 5,
    paddingVertical: 10,
    backgroundColor: colors.palette.blue2F,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  ButtonTitle: {
    fontSize: 12,
  } as ViewStyle,
})
