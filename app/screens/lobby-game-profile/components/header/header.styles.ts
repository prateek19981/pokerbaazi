import { fonts } from "@theme"
import { StyleSheet, TextStyle, ViewStyle, ImageStyle } from "react-native"
import { Device } from '@utils'

export const makeStyles = (colors: any) => StyleSheet.create({
  Container: {

  } as ViewStyle,

  HeaderContainer: {
    // height: 255
  } as ViewStyle,

  ImageDesign: {
    // width: 376,
    // height: 255
  } as ImageStyle,

  IconBack: {
    height: 34,
    width: 34,
    position: 'absolute',
    top: Device.insetTop || 20,
    left: 22,
    zIndex: 12
  } as ViewStyle,

  WhatAreStats: {
    height: 32,
    position: 'absolute',
    top: Device.insetTop || 20,
    right: 16,
    zIndex: 12,
    justifyContent: 'center',
    backgroundColor: colors.palette.black75,
    paddingHorizontal: 6,
    borderRadius: 100,
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  WhatAreStatsPlayContainer: {
    height: 16,
    width: 16,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.blueFD5,
    paddingLeft: 2,
  },

  WhatAreStatsText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 12,
    marginHorizontal: 5,
    marginTop: 1,
  } as TextStyle,

  BackgroundImage: {
    width: '100%',
    // height: '100%',
    // justifyContent: 'flex-end'
  } as ViewStyle,

  HeaderUserDetails: {
    height: 66,
    justifyContent: 'space-between',
    paddingTop: 8,
    paddingBottom: 6,
    zIndex: 1
  } as ViewStyle,

  UserNamePhoneDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 25
  } as ViewStyle,

  UserName: {
    fontFamily: fonts.medium,
    fontSize: 16,
    fontWeight: '500',
    lineHeight: 20,
    color: colors.palette.white
  } as TextStyle,

  PhoneNoContainer: {
    flexDirection: 'row',
  } as ViewStyle,

  PhoneNo: {
    fontFamily: fonts.regular,
    fontSize: 12,
    fontWeight: '400',
    lineHeight: 14,
    color: colors.palette.white,
    marginLeft: 6
  } as TextStyle,

  LoadingDetails: {
    color: colors.palette.white,
    marginLeft: 10,
    height: 14,
    width: 14,
  } as ViewStyle,

  UserLocationPlayingStatus: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 25
  } as ViewStyle,

  LocationContainer: {
    flexDirection: 'row',
  } as ViewStyle,

  Location: {
    fontFamily: fonts.regular,
    fontSize: 12,
    fontWeight: '400',
    lineHeight: 15,
    color: colors.palette.white,
    marginLeft: 6
  } as TextStyle,

  PlayingStatusContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    alignContent: 'center'
  } as ViewStyle,

  PlayingStatus: {
    fontFamily: fonts.regular,
    fontSize: 12,
    fontWeight: '400',
    lineHeight: 15,
    color: colors.palette.white,
    marginLeft: 6
  } as TextStyle,

  HeaderTitle: {
    fontSize: 16,
    color: colors.palette.white,
    lineHeight: 24,
    marginTop: 4,
    position: 'absolute',
    top: Device.insetTop,
    left: 0,
    right: 0,
    textAlign: 'center'
  } as TextStyle,

  BgImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    width: Device.screenWidth,
    zIndex: -1,
  },

  OverlayView: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    backgroundColor: colors.palette.black00,
  },

  IconAvatar: {
    height: 36,
    width: 36,
    borderColor: colors.palette.white,
    borderRadius: 20,
    borderWidth: 1,
  },
})
