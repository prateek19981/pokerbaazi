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
    alignItems: 'center',
  } as ViewStyle,

  CardContainer: {
    paddingVertical: 12,
    marginHorizontal: 15,
    marginTop: 7,
    marginBottom: 10,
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

  LeftText: {
    fontSize: 11,
    lineHeight: 16,
    fontFamily: fonts.regular,
    color: colors.palette.greyB3,
  } as TextStyle,

  LeftTextType: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.black00,
  } as TextStyle,

  RightText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.greyFC,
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

  ActivityIndicator: {
    marginVertical: 20,
  } as ViewStyle,

  BalanceText: {
    color: colors.palette.black27,
    fontSize: 18,
    lineHeight: 22,
    fontFamily: fonts.medium,
  } as TextStyle,

  LeftTextStatusContainer: {
    backgroundColor: colors.palette.green22,
    marginTop: 8,
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 4,
    // flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  } as ViewStyle,

  StatusContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  LeftTextStatus: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  } as TextStyle,

  AmountContainer: {
    alignItems: 'flex-end'
  } as ViewStyle,

  RevertContainer: {
    justifyContent: 'center'
  } as ViewStyle
})
