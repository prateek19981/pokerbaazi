import { StyleSheet, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    margin: 10,
  } as ViewStyle,
  innerContainer: {
    margin: 1,
    padding: 5,
    paddingVertical: 10,
    paddingRight: 20,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.palette.black18,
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
    color: colors.white,
    fontSize: 18,
  },
  subTitle: {
    fontFamily: fonts.regular,
    color: colors.palette.grey84,
    fontSize: 12,
    lineHeight: 18,
  },
})
