import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '../../../../../utils/device'

export const styles = StyleSheet.create({
  MainContainer: {
    flex: 1,
    backgroundColor: colors.palette.white,
  } as ViewStyle,

  HeaderContainer: {
    zIndex: 2,
    backgroundColor: colors.palette.white,
    borderBottomColor: colors.palette.grey4E4,
    borderBottomWidth: 1,
  } as ViewStyle,

  FX: {
    flex: 1,
  },

  Scroll: {
    flex: 1,
    marginHorizontal: 17,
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
    marginTop: 12,
    color: colors.palette.blue28
  } as TextStyle,

  PostVideoHeader: {
    lineHeight: 20,
    fontSize: 12,
    color: colors.palette.grey41,
    marginTop: 24,
    marginBottom: 16
  } as TextStyle,

  StickyBottom: {
    alignItems: 'center',
    backgroundColor: colors.palette.greyE1,
    flexDirection: 'row',
    width: Device.screenWidth,
    bottom: 0,
  } as ViewStyle,

  PlaylistModal: {
    height: Device.screenHeight - Device.verticalScale(211),
    backgroundColor: colors.palette.white,
    bottom: 0,
    // justifyContent: 'center',
  } as ViewStyle,
})
