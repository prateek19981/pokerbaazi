import { createStyleSheet, fonts } from '@theme'
import { Device } from '@utils'
import { ImageStyle, TextStyle, ViewStyle } from 'react-native'

export const makeStyles = createStyleSheet((colors) => ({
  Container: {
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 24,
    backgroundColor: colors.palette.white,
    paddingBottom: 20
  } as ViewStyle,
  Logo: { width: 46, height: 52, marginBottom: 18 } as ImageStyle,
  HeaderPrimaryText: {
    fontSize: 18,
    lineHeight: 24,
    color: colors.palette.grey373,
    fontFamily: fonts.semibold,
    marginBottom: 4
  } as TextStyle,
  HeaderSecondaryText: { fontSize: 12, fontFamily: fonts.medium, color: colors.palette.gre7A7 } as TextStyle,
  JoinText: {
    fontSize: 14,
    lineHeight: 17,
    fontFamily: fonts.medium,
    color: colors.palette.goldAE,
    textAlign: 'center',
    marginTop: 24,
    marginBottom: 16
  } as TextStyle,
  CardContainer: {
    backgroundColor: colors.palette.whiteF3,
    borderRadius: 16,
    width: Device.screenWidth - 32,
    height: 104,
    padding: 14,
    marginVertical: 8,
    borderColor: colors.palette.yellowB5,
    borderWidth: 2
  } as ImageStyle,
  CardContainerUnselected: {
    backgroundColor: colors.palette.whiteF3,
    borderRadius: 16,
    width: Device.screenWidth - 32,
    padding: 14,
    height: 104,
    marginVertical: 8,
    borderColor: colors.palette.whiteF3,
    borderWidth: 2
  } as ImageStyle,
  CardSubContainer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', flex: 1 } as ViewStyle,
  CardSubContainerBottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' } as ViewStyle,
  LeftContainer: { flexDirection: 'column', justifyContent: 'flex-end', height: '100%' } as ViewStyle,
  DiscountContainer: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 4,
    borderWidth: 0.4,
    borderColor: colors.palette.goldD8,
    flex: 0,
    alignSelf: 'flex-start',
    zIndex: 3
  } as ViewStyle,
  DiscountText: { fontSize: 10, lineHeight: 12, color: colors.palette.grey373, fontFamily: fonts.medium } as TextStyle,
  MonthsText: { fontSize: 16, lineHeight: 19, color: colors.palette.grey373, fontFamily: fonts.bold, marginTop: 12 } as TextStyle,
  PriceText: { fontSize: 14, lineHeight: 17, color: colors.palette.grey373, fontFamily: fonts.semibold } as TextStyle,
  StrikeValue: {
    textDecorationLine: 'line-through'
  } as TextStyle,
  PriceContainer: {
    paddingTop: 4
  },
  ValidText: {
    fontSize: 12,
    lineHeight: 15,
    color: colors.palette.gre7A7,
    fontFamily: fonts.medium
  },
  TopContainer: {
    flex: 1,
    justifyContent: 'flex-end'
  },
  BorderContainer: {
    borderRadius: 16,
    width: '100%',
    padding: 2,
    marginVertical: 8,
    borderWidth: 0
  },
  RecommededContainer: {
    padding: 4,
    borderBottomLeftRadius: 4,
    borderBottomRightRadius: 4,
    position: 'absolute',
    right: 20,
    top: -2
  } as ViewStyle,
  RecommendText: {
    fontSize: 10,
    lineHeight: 12,
    fontFamily: fonts.bold,
    color: colors.palette.white
  },
  HeaderBg: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 200,
    height: 100
  },
  CardBg: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 80,
    height: 90,
    zIndex: -1
  }
}))
