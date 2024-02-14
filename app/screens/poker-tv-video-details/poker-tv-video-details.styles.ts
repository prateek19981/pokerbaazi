import { StyleSheet, ViewStyle, TextStyle, ImageStyle } from 'react-native'
import { Device } from '@utils'
import { colors, fonts } from '@theme'
import { VIDEO_ASPECT_RATIO } from '@constants'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    width: '100%',
    backgroundColor: colors.palette.blue01F,
  } as ViewStyle,

  HeaderContainerStyle: {
    backgroundColor: colors.palette.blue01F,
  } as ViewStyle,

  VideoPlayerContainer: {
    height: Device.windowWidth * VIDEO_ASPECT_RATIO,
    width: Device.windowWidth,
    backgroundColor: colors.palette.transparent,
  } as ViewStyle,

  VideoDetails: {
    width: '100%',
    flex: 1,
  } as ViewStyle,

  VideoDescription: {
    width: '100%',
    paddingTop: 16,
    paddingHorizontal: 16,
    justifyContent: 'space-between',
  } as ViewStyle,

  ShareAndTranslateContainer: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
    marginBottom: 16,
    paddingHorizontal: 16,
  } as ViewStyle,

  TagsScrollContainer: {
    minHeight: 24,
    width: '100%',
    marginTop: 12,
  } as ViewStyle,

  TagsContentContainer: {
    paddingHorizontal: 16,
  } as ViewStyle,

  SingleTagContainer: {
    padding: 5,
    paddingHorizontal: 12,
    marginRight: 8,
    borderColor: colors.palette.blue1D2,
    backgroundColor: colors.palette.black00,
    borderWidth: 1,
    borderRadius: 44,
  } as ViewStyle,

  ShareContainer: {
    height: 24,
    minWidth: 40,
    borderRadius: 4,
    backgroundColor: colors.palette.black00,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  TranslateContainer: {
    height: 24,
    borderRadius: 4,
    paddingHorizontal: 8,
    backgroundColor: colors.palette.black00,
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  TitleStyle: {
    color: colors.palette.white,
    fontSize: 14,
    fontFamily: fonts.medium,
  } as TextStyle,

  DescriptionStyle: {
    color: colors.palette.grayBD,
    marginTop: 4,
    fontSize: 14,
  } as TextStyle,

  Tag: {
    color: colors.palette.greyA6A,
    fontSize: 12,
  } as TextStyle,

  Line: {
    backgroundColor: colors.palette.blue1D2,
    height: 1,
    width: '100%',
    marginBottom: 16
  } as ViewStyle,

  TranslateText: {
    color: colors.palette.grayBD,
    fontSize: 10,
    marginRight: 8,
  } as TextStyle,

  ShareIcon: {
    height: 24,
    width: 24,
  } as ImageStyle,

  TapBlocker: {
    top: 0,
    height: 50,
    width: '100%',
    position: 'absolute',
  } as ViewStyle,

  ReadMoreStyle: {
    color: colors.palette.white
  } as ViewStyle,

  ScrollContainer: {
    flex: 1,
  } as ViewStyle,

  ScrollContentContainer: {
    paddingBottom: 20
  } as ViewStyle,
})
