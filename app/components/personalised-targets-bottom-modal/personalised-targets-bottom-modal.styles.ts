import { StyleSheet, ViewStyle } from "react-native"
import { fonts } from "@theme"
import { Device } from '@baazi-games/rn-utils-device'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  ModalContainer: {
    maxHeight: Device.screenHeight * 0.7,
    width: Device.screenWidth,
    backgroundColor: colors.palette.blue04,
    borderTopRightRadius: 32,
    borderTopLeftRadius: 32,
    alignItems: 'center',
  } as ViewStyle,

  HeaderImage: {
    height: 120,
    width: Device.screenWidth,
    marginTop: 18
  },
  TargetImage: {
    flex: 1,
  },
  TargetImageContainer: {
    height: 113,
    width: 153,
    position: 'absolute',
    top: -60
  } as ViewStyle,
  StarImage: {
    flex: 1,
    alignItems: 'center',
  },
  StarImageContainer: {
    marginTop: 43,
    minHeight: Device.screenHeight * 0.30,
    minWidth: Device.screenWidth - 48,
    alignItems: 'center',
    flexDirection: 'column',
    justifyContent: 'flex-start',
  } as ViewStyle,
  TargetView: {
    borderRadius: 5,
    height: 40,
    width: '100%',
    borderWidth: 1,
    alignContent: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  TargetCash: {
    borderColor: colors.palette.yellowFFD5,
    backgroundColor: colors.palette.blue0B3,
  },
  TargetTicket: {
    borderColor: colors.palette.pinkFFA,
    backgroundColor: colors.palette.purple512,
  },
  PrizeText: {
    marginTop: 45,
    fontSize: 14,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    marginBottom: 12
  },
  TargetText: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    textTransform: 'uppercase',
    fontSize: 14,
    flex: 1
  },
  ExpiryContainer: {
    borderBottomRightRadius: 8,
    borderBottomLeftRadius: 8,
    backgroundColor: colors.palette.blue3B4,
    height: 20,
    width: Device.screenWidth - 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24
  },
  DescriptionText: {
    color: colors.palette.white,
    fontSize: 12,
    fontFamily: fonts.regular,
  },
  HighlightedText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.redFF8
  },
  ButtonBackground: {
    height: 80,
    width: Device.screenWidth - 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10
  },
  ButtonText: {
    fontSize: 16,
    color: colors.palette.white,
    fontFamily: fonts.medium,
    paddingBottom: 10
  },
  IconContainer: {
    height: 24,
    width: 24,
    margin: 10,
  },
  ScrollContainer: {
    flex: 1,
    marginTop: 12,
    width: Device.screenWidth - 48,
    paddingHorizontal: 24,
  },
  ContainerStyle: {
    justifyContent: 'flex-end'
  }
})
