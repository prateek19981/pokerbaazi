import { StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@theme'
import { fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    margin: 10,
  } as ViewStyle,
  innerContainer: {
    margin: 1,
    padding: 30,
    paddingBottom: 20,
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
    fontSize: 16,
  },
  subTitle: {
    fontFamily: fonts.regular,
    color: '#6E7A84',
    fontSize: 12,
    lineHeight: 18,
  },
})
