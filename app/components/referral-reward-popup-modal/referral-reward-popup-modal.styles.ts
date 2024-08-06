import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

import { Device } from '@utils'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flexGrow: 1,
    justifyContent: 'flex-end'
  } as ViewStyle,

  ImageCoin: {
    height: 53,
    width: Device.windowWidth - 64,
    marginTop: 15
  },

  ImageStarLeft: {
    height: 12,
    width: 12,
    marginRight: 14,
    marginLeft: 4,
    marginTop: 1
  },

  ImageStarRight: {
    height: 12,
    width: 12,
    marginLeft: 14,
    marginRight: 4,
    marginTop: 1
  },

  ModalContainer: {
    justifyContent: 'flex-end'
  } as ViewStyle,

  ContentContainer: {
    borderTopEndRadius: 35,
    borderTopStartRadius: 35,
    backgroundColor: colors.palette.white,
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 16 | Device.insetBottom
  } as ViewStyle,

  ContinueButton: {
    height: '100%',
    width: '100%',
    borderRadius: 8,
    backgroundColor: colors.palette.blue04
  } as ViewStyle,

  ContinueButtonContainer: {
    height: 45,
    width: '100%',
    alignSelf: 'center'
  } as ViewStyle,

  ContinueButtonText: {
    color: colors.palette.white,
    fontSize: 16,
    fontFamily: fonts.regular
  } as TextStyle,

  ContinueButtonDisabledTitle: {
    color: colors.palette.white
  } as ViewStyle,

  Modal: {
    width: Device.screenWidth
  } as ViewStyle,

  PriceGraphicsAndTextContainer: {
    position: 'absolute',
    alignSelf: 'center'
  } as ViewStyle,

  PriceGraphicsContainer: {
    flexDirection: 'row',
    backgroundColor: colors.palette.white,
    alignItems: 'center'
  },

  ReferralPopUpRewardInfo: {
    borderRadius: 16,
    width: Device.screenWidth - 64,
    marginTop: 32,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: colors.palette.greyE9E
  } as ViewStyle,

  TickIconContainer: {
    height: 180,
    width: 180,
    marginTop: -20,
    marginBottom: -20,
  } as ImageStyle,

  TickIcon: {
    height: '100%',
    width: '100%'
  } as ImageStyle,

  RewardPopUpInfoHeading: {
    textAlign: 'center',
    fontFamily: fonts.semibold,
    fontSize: 18,
    letterSpacing: 0.027,
    color: colors.palette.black212,
    lineHeight: 25,
  } as TextStyle,

  ReferralWinningAmount: {
    textAlign: 'center',
    fontSize: 32,
    fontWeight: '700',
    lineHeight: 48,
    color: colors.palette.green0F
  } as TextStyle,

  ReferralWinningAmountContainer: {
    alignItems: 'center',
    backgroundColor: colors.palette.yellowF729,
    marginHorizontal: 8,
    width: Device.windowWidth - 80,
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginBottom: 8,
    borderRadius: 8
  } as ViewStyle,

  ReferralRewardType: {
    color: colors.palette.grey373,
    fontSize: 14,
    lineHeight: 18,
    fontFamily: fonts.regular,
    textAlign: 'center',
    letterSpacing: -0.266
  } as TextStyle,

  ReferralRewardInfo: {
    textAlign: 'center',
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.palette.black212,
    lineHeight: 18
  } as TextStyle,

  InfoBackGroundImage: {
    width: '100%',
    height: '100%'
  } as ImageStyle
})
