import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

import { fonts } from "@theme"
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  ModalContainer: {
    backgroundColor: colors.palette.blue04,
    borderTopRightRadius: 32,
    borderTopLeftRadius: 32,
    alignItems: 'center',
    paddingBottom: 50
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
    alignItems: 'center',
    paddingBottom: 20,
    maxHeight: 278
  },

  StarImageContainer: {
    marginTop: 43,
    alignItems: 'center',
    flexDirection: 'column',
    justifyContent: 'flex-start',
  } as ViewStyle,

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
  ExpiryContainer: {
    borderBottomRightRadius: 8,
    borderBottomLeftRadius: 8,
    backgroundColor: colors.palette.blue3B4,
    height: 20,
    width: Device.screenWidth - 48,
    alignItems: 'center',
    justifyContent: 'center',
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
    marginTop: 20,
    marginBottom: 10
  },
  ButtonText: {
    fontSize: 16,
    color: colors.palette.white,
    fontFamily: fonts.medium,
    paddingBottom: 10
  },
  ScrollContainer: {
    width: Device.screenWidth - 48,
    paddingHorizontal: 24,
  },
  ContainerStyle: {
    justifyContent: 'flex-end'
  },

  PrizeViewContainer: {
    paddingVertical: 5,
    flexDirection: 'row',
  } as ViewStyle,

  PrizeViewImage: {
    height: 24,
    width: 24,
  } as ImageStyle,

  PrizeViewText: {
    fontFamily: fonts.medium,
    textTransform: 'uppercase',
    fontSize: 14,
  } as TextStyle,
  TournamentContainer: {
    backgroundColor: colors.palette.purple512,
    borderColor: colors.palette.pinkFFA,
    paddingVertical: 5,
    flexDirection: 'row',
  } as ViewStyle
})
