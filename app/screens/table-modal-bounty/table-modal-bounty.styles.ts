import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const crossIconWidth = 48

export const styles = StyleSheet.create({
  ModalStyle: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  DescriptionText: {
    fontSize: 20,
    fontFamily: fonts.regular,
    lineHeight: 24,
    color: colors.palette.white,
    textAlign: 'center',
  },

  Container: {
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
    width: Device.windowWidth,
  } as ViewStyle,

  PopupContainer: {
    height: '45%',
    width: '90%',
    justifyContent: 'flex-end',
    alignItems: 'center',
    backgroundColor: colors.palette.black57,
    borderRadius: 15,
  } as ViewStyle,

  BlastRaysImage: {
    position: 'absolute',
    top: '0%',
  } as ImageStyle,

  VictoryImage: {
    position: 'absolute',
    height: '70%',
    top: '-30%',
  } as ImageStyle,

  CongratulationsImage: {
    marginTop: 20,
  } as ImageStyle,

  CrossIconContainer: {
    position: 'absolute',
    bottom: '10%',
    left: (Device.windowWidth / 2) - (crossIconWidth / 2),
    zIndex: 10000,
  } as ViewStyle,

  AmountContainer: {
    shadowColor: colors.palette.yellow255,
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.37,
    shadowRadius: 7.49,

    elevation: 12,

    height: '40%',
    width: '90%',
    marginBottom: '5%',
    justifyContent: 'space-between',
    backgroundColor: colors.palette.yellow250,
    borderRadius: 15,
  } as ViewStyle,

  TopLine: {
    width: '100%',
    height: '20%',
    borderTopStartRadius: 15,
    borderTopEndRadius: 15,
    backgroundColor: colors.palette.yellow255,
  } as ViewStyle,

  Bottomline: {
    width: '100%',
    height: '15%',
    borderBottomStartRadius: 15,
    borderBottomEndRadius: 15,
    backgroundColor: colors.palette.yellow255,
  } as ViewStyle,

  MiddleContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  RowContainer: {
    flexDirection: 'row',
  } as ViewStyle,

  DecorationLine: {
    height: 6,
    width: 50,
    marginLeft: '15%',
    marginVertical: 5,
    backgroundColor: colors.palette.yellow255,
  } as ViewStyle,

  AmountValue: {
    width: '70%',
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.yellow255,
    borderRadius: 5,
  } as ViewStyle,

  TextAmount: {
    fontSize: 26,
    fontFamily: fonts.medium,
    color: colors.palette.grey98,
    textShadowColor: colors.palette.white,
    textShadowOffset: { width: 2, height: 1 },
    textShadowRadius: 2,
  } as TextStyle,

  // ------------------ Bounty Popup ------------------- //
  BountyPopupContainer: {
    height: '50%',
    width: '90%',
    justifyContent: 'flex-end',
    alignItems: 'center',
    backgroundColor: colors.palette.black57,
    borderRadius: 15,
  } as ViewStyle,

  CoinsImage: {
    position: 'absolute',
    height: '70%',
    top: '-50%',
  } as ImageStyle,

  TitleCardText: {
    position: 'absolute',
    top: '31%',
    fontSize: 24,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    textShadowColor: colors.palette.yellow255,
    textShadowOffset: { width: 2, height: 1 },
    textShadowRadius: 2,
  } as TextStyle,

  KOBlankText: {
    fontSize: 82,
    fontFamily: fonts.medium,
    color: colors.palette.redFF3,
    textShadowColor: colors.palette.black,
    textShadowOffset: { width: 4, height: 1 },
    textShadowRadius: 2,
  } as TextStyle,

  BountyDecorationLine: {
    height: 3,
    width: '40%',
    backgroundColor: colors.palette.grey62,
  } as ViewStyle,

  TotalKOText: {
    fontSize: 22,
    marginTop: '2%',
    marginBottom: '20%',
    fontFamily: fonts.medium,
    color: colors.palette.yellowFF,
    textShadowColor: colors.palette.black,
    textShadowOffset: { width: 4, height: 1 },
    textShadowRadius: 2,
  } as TextStyle,

  KOBlankImage: {
    height: Device.windowHeight / 4.5,
    width: Device.windowWidth / 2,
    marginTop: '-20%',
    justifyContent: 'flex-start',
    alignItems: 'center',
  } as ImageStyle,

  CardBounty: {
    position: 'absolute',
    height: '100%',
    width: '100%',
    top: '-5%',
    justifyContent: 'center',
    alignItems: 'center',
  } as ImageStyle,
})
