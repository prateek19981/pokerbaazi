import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    flexGrow: 1,
    backgroundColor: colors.palette.white,
  } as ViewStyle,

  HeaderContainer: {
    zIndex: 2,
    backgroundColor: colors.palette.white,
    borderBottomColor: colors.palette.grey4E4,
    borderBottomWidth: 1,
  } as ViewStyle,

  AbsoluteLoader: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 1
  } as ViewStyle,

  InnerContainer: {
    flex: 1,
  } as ViewStyle,

  VideoContainer: {
    backgroundColor: colors.palette.black00,
    height: Device.horizontalScale(211)
  } as ViewStyle,

  VideoErrorMessage: {
    backgroundColor: colors.palette.white,
    ...StyleSheet.absoluteFillObject,
    zIndex: 1,
  } as ViewStyle,

  ContentContainer: {
    flex: 1,
    paddingHorizontal: 17,
    marginTop: 22
  } as ViewStyle,

  Title: {
    fontSize: 16,
    lineHeight: 20,
    fontFamily: fonts.medium,
    color: colors.palette.grey41
  } as TextStyle,

  DescriptionHeading: {
    fontFamily: fonts.medium,
    opacity: 0.5,
    fontSize: 12,
    lineHeight: 20,
    marginTop: 24,
    color: colors.palette.grey41,
  } as TextStyle,

  Description: {
    lineHeight: 20,
    fontSize: 12,
    color: colors.palette.grey41
  } as TextStyle,

  ReadMore: {
    lineHeight: 20,
    fontSize: 12,
    color: colors.palette.blue28
  } as TextStyle,

  PostVideoHeader: {
    lineHeight: 20,
    fontSize: 12,
    color: colors.palette.grey41,
    marginTop: 24,
    marginBottom: 16
  } as TextStyle,

  QuizTile: {
    borderRadius: 10
  } as ViewStyle,

  PromotionalCard: {
    marginHorizontal: 0.5,
    marginVertical: 29,
  } as ViewStyle,

  ThankYou: {
    lineHeight: 21.6,
    fontWeight: '500',
    fontSize: 18,
    textAlign: 'center',
    marginTop: 23.5
  } as TextStyle,

  ThankYouPromotionalCard: {
    marginHorizontal: 17.5,
    marginVertical: 29,
  } as ViewStyle,

  StarContainer: {
    flexDirection: 'row',
    marginHorizontal: 76,
    justifyContent: 'space-between',
    marginVertical: 21,
  } as ViewStyle,

  IconStyle: {
    height: 25,
    width: 25
  } as ViewStyle,

  NextHeading: {
    marginHorizontal: 25,
    color: colors.palette.grey41,
    fontSize: 12,
    lineHeight: 20,
    fontWeight: '500',
    marginBottom: 16,
  } as TextStyle,

  NextItemContainer: {
    marginHorizontal: 22.5,
    marginBottom: 20,
  } as ViewStyle,

  ContainerProgress: {
    height: 4,
    borderRadius: 20,
    width: '100%',
    backgroundColor: colors.palette.grayE4,
    marginBottom: 4,
    marginTop: 12,
  } as ViewStyle,

  Progress: {
    backgroundColor: colors.palette.blue06,
  } as ViewStyle,

  ScrollContainer: {
    marginBottom: 10
  } as ViewStyle

})
