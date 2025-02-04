import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const WIDTH = Device.screenWidth
export const HEIGHT = Device.screenHeight
export const HEIGHT_SCALE  = Device.windowHeight / 800
export const WIDTH_SCALE = Device.windowWidth / 360

export const styles = StyleSheet.create({
  DescriptionContainer: {
    marginVertical: 4,
    height: 30
  } as ViewStyle,
  TitleContainer: {
    height: 36
  } as ViewStyle,
  DescriptionStyle: {
    color: colors.palette.greyA6A,
    fontSize: 11,
    fontFamily: fonts.regular,
    flexDirection: 'row'
  } as TextStyle,
  InvisibleText: { position: 'absolute', opacity: 0 } as TextStyle,
  ReadMoreStyle: {
    color: colors.palette.blue100,
  },
  Container: {
    flex: 1,
    width: '100%',
    backgroundColor: colors.palette.blue01F,
  } as ViewStyle,
  ListContentContainer: {
    paddingBottom: Device.windowHeight * 0.1,
    paddingHorizontal: 16
  } as ViewStyle,
  HeaderContainerStyle: {
    backgroundColor: colors.palette.black00,
  } as ViewStyle,
  VideoList: {
    width: '100%',
    flex: 1,
  } as ViewStyle,
  ItemContainer: {
    alignItems: 'center',
    flexDirection: 'row',
    flex: 1,
    backgroundColor: colors.palette.whiteT04,
    padding: 8,
    marginTop: 16,
    borderRadius: 12,
  } as ViewStyle,
  ThumbnailContainer: {
    width: 84,
    height: 84,
  }as ViewStyle,
  ThumbnailStyle: {
    width: '100%',
    height: '100%',
    borderRadius: 6
  } as ImageStyle,
  TextContainer: {
    marginLeft: 10,
    width: 214 * WIDTH_SCALE,
    height: 84 * WIDTH_SCALE,
    // justifyContent: 'space-around'
  } as ViewStyle,
  TitleStyle: {
    color: colors.palette.white,
    fontSize: 12,
    lineHeight: 18,
    fontFamily: fonts.semibold
  } as TextStyle,
  SubTextStyle: {
    color: colors.palette.greyA6A,
    fontSize: 11,
    lineHeight: 15,
    fontFamily: fonts.regular
  }as TextStyle,
  DateStyle: {
    color: colors.palette.grey646,
    fontSize: 10,
    fontFamily: fonts.regular
  }as TextStyle,
  SectionHeader: {
    marginTop: 24
  } as TextStyle,
  SectionHeaderText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.white
  } as TextStyle
})
