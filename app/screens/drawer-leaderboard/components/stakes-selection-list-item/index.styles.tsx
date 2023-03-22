import { StyleSheet, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    margin: 10,
  } as ViewStyle,
  InnerGradient: {
    borderRadius: 4,
  } as ViewStyle,
  innerContainer: {
    padding: 15,
    paddingVertical: 20,
    flexDirection: 'row',
  },
  titleContainer: {
    flex: 1,
    paddingLeft: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  Title: {
    fontFamily: fonts.medium,
    color: colors.text,
    fontSize: 18,
  },
  subTitle: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 18,
  },
})
