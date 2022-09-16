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
    flexDirection: 'column',
    justifyContent: 'space-between'
  } as ViewStyle,

  HeaderImage: {
    height: 120,
    width: Device.screenWidth,
    marginTop: 18
  },
  TargetImage: {
    position: 'absolute',
    height: 113,
    width: 153,
    zIndex: 1,
    top: -60,
  },
  StarImage: {
    marginTop: 43,
    minHeight: Device.screenHeight * 0.34,
    width: Device.screenWidth - 48,
    alignItems: 'center',
    flexDirection: 'column',
    justifyContent: 'flex-start',
  },
  TargetView: {
    borderRadius: 5,
    height: 40,
    width: '100%',
    borderColor: colors.palette.yellowFFD5,
    borderWidth: 1,
    alignContent: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.palette.blue0B3,
    marginBottom: 16,
  },
  TargetViewTicket: {
    borderRadius: 5,
    height: 40,
    width: '100%',
    borderColor: colors.palette.pinkFFA,
    borderWidth: 1,
    alignContent: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.palette.purple512,
    marginBottom: 16,
  },
  PrizeText: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    marginTop: 58,
    letterSpacing: 0.25,
    lineHeight: 17
  },
  TargetText: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    textTransform: 'uppercase',
    fontSize: 14,
    letterSpacing: 0.4,
    lineHeight: 16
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
    letterSpacing: 0.4
  },
  HighlightedText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    letterSpacing: 0.4,
    color: colors.palette.redFF8
  },
  ButtonBackground: {
    height: 85,
    width: Device.screenWidth - 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 30,
  },
  ButtonText: {
    fontSize: 16,
    color: colors.palette.white,
    fontFamily: fonts.medium,
    marginBottom: 10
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
    paddingHorizontal: 24
  },
  ContainerStyle: {
    justifyContent: 'flex-end'
  }
})
