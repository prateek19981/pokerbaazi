import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

const RunMeterImageSize = 25
export const styles = StyleSheet.create({
  Container: {
    marginHorizontal: 12,
    marginVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  } as ViewStyle,

  UserAvatarInfoContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  LocationDeviceContainer: {
    justifyContent: 'center',
    alignItems: 'flex-end'
  } as ViewStyle,

  AvatarContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  PlayerIconStyle: {
    width: 60,
    height: 60,
    zIndex: 3,
  } as ImageStyle,

  EditAvatarContainer: {
    position: 'absolute',
    zIndex: 4,
    bottom: 0,
    right: 0,
  } as ViewStyle,

  EditAvatar: {
    width: 24,
    height: 24,
  } as ViewStyle,

  UserInfoContainer: {
    marginLeft: 6,
  } as ViewStyle,

  StakesContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    marginVertical: 4,
  } as ViewStyle,

  BadgesContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
  } as ViewStyle,

  UsernameContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  UserDetailText: {
    color: colors.palette.white,
    fontSize: 13,
    fontFamily: fonts.medium,
  } as TextStyle,

  RunMeterImageContainer: {
    height: RunMeterImageSize,
  } as ViewStyle,

  RunMeterImage: {
    width: RunMeterImageSize,
    height: RunMeterImageSize,
  },

  VerifiedImage: {
    marginLeft: 10,
    width: RunMeterImageSize,
    height: RunMeterImageSize,
  },

  LbRankImage: {
    marginLeft: 10,
    width: RunMeterImageSize,
    height: RunMeterImageSize,
  },

  StakeText: {
    color: colors.palette.yellow08,
    fontSize: 14,
  } as TextStyle,

  StakeInBBText: {
    marginLeft: 4,
    fontSize: 14,
    color: colors.palette.blueE3,
  } as TextStyle,

  DeviceText: {
    marginTop: 4,
    color: colors.palette.white,
    fontSize: 10,
    fontFamily: fonts.medium,
  } as TextStyle,
})
