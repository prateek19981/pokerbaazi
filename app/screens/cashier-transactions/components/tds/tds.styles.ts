import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
  } as ViewStyle,

  LoaderContainer: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 9,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  CardContainer: {
    paddingVertical: 12,
    marginTop: 7,
    marginBottom: 10,
    marginHorizontal: 15
  } as ViewStyle,

  TextContainer: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    borderBottomColor: colors.palette.greyF0,
    borderBottomWidth: 1,
    paddingBottom: 12
  } as ViewStyle,

  LeftTextType: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.black00,
  } as TextStyle,

  LeftText: {
    fontSize: 11,
    lineHeight: 16,
    fontFamily: fonts.regular,
    color: colors.palette.greyB3,
  } as TextStyle,

  RightText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.greyFC,
  } as TextStyle,

  StatusContainer: {
    backgroundColor: colors.palette.green22,
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginTop: 6,
  } as ViewStyle,

  TextStatus: {
    color: colors.palette.white,
  } as TextStyle,

  RightTextSubText: {
    fontSize: 12,
    lineHeight: 16,
    fontFamily: fonts.regular,
    color: colors.palette.greyFC,
    marginTop: 8,
  } as TextStyle,

  CardContent: {
    paddingHorizontal: 15,
    paddingTop: 15,
    paddingBottom: 3,
    width: '100%',
    justifyContent: 'flex-start'
  } as ViewStyle,

  Content: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between'
  } as ViewStyle,

  BalanceText: {
    color: colors.palette.black27,
    fontSize: 14,
    lineHeight: 20,
    fontFamily: fonts.medium,
  } as TextStyle,

  ActivityIndicator: {
    marginVertical: 20
  } as ViewStyle,
})
