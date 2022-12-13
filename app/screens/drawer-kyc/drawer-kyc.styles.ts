import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1
  } as ViewStyle,

  Loader: {
    zIndex: 1,
    ...StyleSheet.absoluteFillObject,
  } as ViewStyle,

  imageContainer: {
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
    alignSelf: 'center',
    fontSize: 10,
    lineHeight: 15,
    color: colors.palette.redD5,
    padding: 4,
  } as TextStyle,

  KycFallBack: {
    height: 119,
    justifyContent: 'center',
    paddingHorizontal: 30
  } as ViewStyle,

  KycFallBackText: {
    lineHeight: 21,
    fontSize: 15,
    textAlign: 'center',
    color: colors.palette.greyFC,
  } as TextStyle,

  TopIconContainer: {
    marginHorizontal: 24,
    marginTop: 19,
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
    backgroundColor: colors.palette.white,
    borderWidth: 16,
    borderRadius: 36,
    marginBottom: 11,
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
    fontFamily: fonts.regular,
    lineHeight: 15
  } as TextStyle,

  IconDivider: {
    bottom: 10,
    borderColor: colors.palette.grey,
    borderWidth: 1,
    flex: 1,
    borderStyle: 'solid'
  } as ViewStyle,

  Dashed: {
    flex: 1,
    bottom: 10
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

  KycSteps: {
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 17,
    color: colors.palette.greyFC,
    marginBottom: 5,
  } as TextStyle,

  ContactInfoButtonContainer: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    paddingHorizontal: 30
  } as ViewStyle,

  ContactInfoButton: {
    borderRadius: 5,
    alignItems: 'center',
    borderWidth: 1,
    height: 35,
    width: Device.horizontalScale(150),
    borderColor: isDark ? colors.palette.white : colors.palette.blue04
  } as ViewStyle,

  ContactInfoButtonTitle: {
    fontSize: 12,
    lineHeight: 14,
    textAlign: 'center',
    fontFamily: fonts.regular,
    marginRight: 3,
    color: isDark ? colors.palette.white : colors.palette.blue04
  } as ViewStyle
})
