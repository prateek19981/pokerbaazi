import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'

import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  ImageBackground: {
    backgroundColor: colors.palette.white,
    flex: 1
  } as ViewStyle,

  Header: {
    backgroundColor: colors.palette.transparent,
  } as ViewStyle,

  ExpiringContainer: {
    // marginTop: 24,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  } as ViewStyle,

  CloseIcon: {
    width: 12,
    height: 12,
    marginRight: 4,
  } as ViewStyle,

  ExpiringText: {
    textAlign: 'center',
    color: colors.palette.redFEB,
  } as ViewStyle,

  ExpiryText: {
    color: colors.palette.redFFF
  } as ViewStyle,

  EligibleContainer: {
    marginTop: 18,
  } as ViewStyle,

  EligibleText: {
    fontSize: 14,
    lineHeight: 16.8,
    color: colors.palette.greyE9E,
    textAlign: 'center',
  } as ViewStyle,

  TargetCoinContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  TargetCoinImage: {
    width: 24,
    height: 24,
  } as ViewStyle,

  TargetText: {
    fontSize: 32,
    lineHeight: 38.4,
    fontFamily: fonts.semibold,
    color: colors.palette.white,
    marginLeft: 4,
  } as ViewStyle,

  ClaimContainer: {
    marginTop: 15.5,
    flexDirection: 'row',
    marginHorizontal: 17,
    paddingHorizontal: 22,
  } as ViewStyle,

  PrizeContainer: {
    flex: 1,
    paddingHorizontal: 18,
  } as ViewStyle,

  PrizeText: {
    fontSize: 18,
    lineHeight: 21.6,
    fontFamily: fonts.medium,
    color: colors.palette.white,
  } as ViewStyle,

  PrizeClaimTitle: {
    fontSize: 14,
    lineHeight: 16.8,
    color: colors.palette.greyE9E,
    marginTop: 2,
  } as ViewStyle,

  TotalClaimContainer: {
    flex: 1,
    paddingHorizontal: 18,
    borderLeftWidth: 1,
    borderColor: colors.palette.greyE9E,
  } as ViewStyle,

  ContentContainer: {
    flex: 1,
    marginBottom: 50,
  } as ViewStyle,

  ProgressContainer: {
    flexDirection: 'row',
  } as ViewStyle,

  MilestoneContainer: {
    // marginTop: 80,
    marginLeft: 4,
  } as ViewStyle,

  TermsConditionsContainer: {
    height: 54,
    width: Device.screenWidth - 32,
    left: 16,
    right: 16,
    bottom: 34,
    // position: 'absolute',
    // alignSelf: 'flex-end',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.palette.blue183,
    borderRadius: 4,
    paddingHorizontal: 15,
  } as ViewStyle,

  TncText: {
    fontFamily: fonts.medium,
    fontSize: 14,
    lineHeight: 16.8,
    color: colors.palette.greyF2,
  } as ViewStyle,

  TncIcon: {
    width: 10,
    height: 18,
  } as ViewStyle,

  ViewDetailsIcon: {
    transform: [{ rotate: '-90deg' }],
    width: 8,
    height: 4.6,
    marginLeft: 8,
  } as ViewStyle,

  ViewDetailsText: {
    fontFamily: fonts.medium,
    fontSize: 12,
    lineHeight: 16,
    color: colors.palette.white,
  } as ViewStyle,

  ViewDetailsButton: {
    borderBottomWidth: 1,
    flexDirection: 'row',
    width: 85,
    alignSelf: 'center',
    marginTop: 8,
    paddingBottom: 6,
    borderBottomColor: colors.palette.white,
    alignItems: 'center',
  } as ViewStyle,

  ProgressHead: {
    width: 42,
    height: 56,
    alignItems: 'center',
    paddingVertical: 5,
    zIndex: 4,
    marginTop: 30,
    marginLeft: 16,
    top: 10,
  } as ViewStyle,

  UserAvatar: {
    height: 28,
    width: 28,
  } as ImageStyle,

  MainBg: {
    width: Device.screenWidth - 32,
    height: 219,
    alignSelf: 'center',
    marginTop: 24,
  },

  HeaderBg: {
    width: Device.screenWidth - 44,
    justifyContent: 'center',
    alignItems: 'center',
    height: 24,
    backgroundColor: colors.palette.blue106,
    alignSelf: 'center',
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8
  },

  ArcBg: {
    width: Device.screenWidth,
    height: (73.4 *  Device.screenHeight) / 100,
    top: -90
  },
  ActiveTargetTagContainer: {
    left: 2,
    top: 8 - 18,
    position: 'absolute',
  },
  ActiveTargetTag: {
    width: 76,
    height: 22.5,
  },
})
