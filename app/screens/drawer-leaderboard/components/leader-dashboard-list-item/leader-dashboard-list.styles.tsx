import { StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@theme'
import { fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    margin: 10,
  } as ViewStyle,
  innerContainer: {
    margin: 1,
    padding: 15,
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
    color: 'white',
    fontSize: 18,
  },
  subTitle: {
    fontFamily: fonts.regular,
    color: '#6E7A84',
    fontSize: 12,
    lineHeight: 18,
  },
})
