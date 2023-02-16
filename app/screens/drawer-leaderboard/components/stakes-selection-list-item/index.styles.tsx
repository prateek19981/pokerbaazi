import { StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@theme'
import { fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    margin: 10,
  } as ViewStyle,
  innerContainer: {
    padding: 15,
    paddingVertical: 20,
    flexDirection: 'row',
    borderRadius: 5,
  },
  titleContainer: {
    flex: 1,
    paddingLeft: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  Title: {
    fontFamily: fonts.medium,
    color: 'white',
    fontSize: 18,
  },
  subTitle: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 18,
  },
})
