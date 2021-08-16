import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    margin: 20,
  } as ViewStyle,

  CardContainer: {
    paddingHorizontal: 10,
    paddingVertical: 15,
    backgroundColor: colors.palette.blue2SK
  } as ViewStyle,

  HeaderText: {
    fontFamily: fonts.bold,
    fontSize: 13,
    textAlign: 'center',
  } as TextStyle,

  HeaderTextContainer: {
    marginVertical: 10
  } as ViewStyle,

  SubText: {
    textAlign: 'center',
    fontFamily: fonts.regular,
    fontSize: 13,
    marginRight: 5
  } as TextStyle,

  SubTextContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  NormalText: {
    fontSize: 13,
    fontFamily: fonts.regular,
    textAlign: 'center'
  } as TextStyle,

  SupportEmailText: {
    color: colors.palette.blue0C,
    fontSize: 13,
    fontFamily: fonts.regular,
    textAlign: 'center',
    textDecorationLine: 'underline',
    marginVertical: 10
  }

})
