import { ImageStyle, StyleSheet, TextStyle, ViewStyle, Dimensions } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flex: 1
  } as ViewStyle,

  Loader: {
    zIndex: 1,
    ...StyleSheet.absoluteFillObject,
  } as ViewStyle,

  imageContainer: {
    marginVertical: 15,
    marginHorizontal: 15,
    height: 232
  } as ViewStyle,

  Image: {
    width: '100%',
    height: '100%'
  } as ImageStyle,

  KycStatusText: {
    marginTop: 19,
    lineHeight: 28,
    fontSize: 20,
    fontFamily: fonts.medium,
    textAlign: 'center'
  } as TextStyle,

  KycStatusErrorMessage: {
    fontFamily: fonts.regular,
    textAlign: 'center',
    lineHeight: 15,
    color: colors.palette.redD5,
    marginHorizontal: 47
  } as TextStyle,

  TopIconContainer: {
    marginHorizontal: 24,
    marginTop: 41,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around'
  } as ViewStyle,

  IconContainer: {
    alignItems: 'center',
  } as ViewStyle,

  Icon: {
    width: 72,
    height: 72,
    borderColor: colors.palette.white,
    borderWidth: 16,
    borderRadius: 36,
    marginBottom: 11
  } as ViewStyle,

  IconText: {
    color: colors.palette.greyFC,
    fontSize: 12,
    fontFamily: fonts.regular,
    lineHeight: 17
  } as TextStyle,

  IconSubText: {
    color: colors.palette.greyFC,
    fontSize: 10,
    fontFamily: fonts.light,
    lineHeight: 15
  } as TextStyle,

  IconDivider: {
    bottom: 20,
    borderColor: colors.palette.grey,
    borderWidth: 1,
    flex: 1,
    borderStyle: 'solid'
  } as ViewStyle,

  Dashed: {
    flex: 1,
    bottom: 20
  } as TextStyle,

  DashedText: {
    color: colors.palette.grey,
    fontSize: 16
  } as TextStyle,

  ChangeButtonContainer: {
    marginTop: 36,
    marginHorizontal: 30
  } as ViewStyle,

  ChangeButtonText: {
    fontSize: 16,
    color: colors.palette.white,
    fontFamily: fonts.regular,
    textAlign: 'center',
    lineHeight: 23
  } as TextStyle,

  ChangeButton: {
    paddingTop: 9,
    paddingBottom: 8,
    backgroundColor: colors.palette.blue04,
    borderRadius: 5,
    height: 50
  } as ViewStyle,

  ButtonRadius: {
    borderRadius: 5
  } as ViewStyle,

})
