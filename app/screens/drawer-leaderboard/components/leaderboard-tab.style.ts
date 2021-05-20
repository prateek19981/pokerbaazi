import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '../../../utils/device'

export const styles = StyleSheet.create({
  Container: {
    flexGrow: 1, backgroundColor: colors.palette.greyF2,
  } as ViewStyle,

  FilterContainer: {
    marginLeft: 20,
    marginTop: 20,
    marginBottom: 5
  } as ViewStyle,

  FilterContainerBanners: {
    marginTop: 0,
  } as ViewStyle,

  FlatListContainer: {
    flex: 1,
    paddingTop: 16,
  } as ViewStyle,

  CardConatiner: {
    paddingVertical: 16,
    paddingHorizontal: 8,
    marginHorizontal: 16,
    marginBottom: 16,
  } as ViewStyle,

  CashCardContainer: {
    paddingTop: 25,
    paddingHorizontal: 0,
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 8
  } as ViewStyle,

  CardName: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  CardNameText: {
    fontFamily: fonts.medium,
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'left'
  } as TextStyle,

  CashCardNameText: {
    marginLeft: 8
  },

  Description: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 17,
    textAlign: 'left',
    color: colors.palette.grey70
  } as TextStyle,

  CashDescription: {
    marginLeft: 8,
    marginTop: 4
  } as ViewStyle,

  ValueText: {
    fontFamily: fonts.regular,
    fontSize: 16,
    lineHeight: 20,
    textAlign: 'left'
  } as TextStyle,

  PrizeText: {
    color: colors.palette.yellowE8,
  } as TextStyle,

  ItemText: {
    fontFamily: fonts.regular,
    fontSize: 10,
    lineHeight: 15,
    textAlign: 'center',
    color: colors.palette.grey70
  } as TextStyle,

  ValueConatiner: {
    justifyContent: 'space-around',
    flexDirection: 'row',
    marginTop: 30
  } as ViewStyle,

  CashValueContainer: {
    flexDirection: 'row',
    height: 32,
    marginTop: 14,
    alignItems: 'center',
    borderBottomRightRadius: 8,
    borderBottomLeftRadius: 8
  } as ViewStyle,

  ItemContainer: {
    flexDirection: 'row',
    alignSelf: 'center',
    alignItems: 'center'
  } as ViewStyle,

  CashItemContainer: {
    width: 130,
    flexDirection: 'row',
    alignSelf: 'center',
    alignItems: 'center',
    paddingHorizontal: 10
  } as ViewStyle,

  EmptyList: {
    justifyContent: 'center',
    alignItems: 'center',
    width: Device.screenWidth,
    position: 'absolute'
  } as ViewStyle,

  GameTypeBadge: {
    minWidth: 64,
    minHeight: 20,
    position: 'absolute',
    top: -10,
    left: 14,
    borderRadius: 2,
    overflow: 'hidden',
    elevation: 1000,
  } as ViewStyle,

  GameTypeBadgeText: {
    lineHeight: 19,
    textAlign: 'center',
    color: colors.palette.white,
    fontSize: 10,
    fontFamily: fonts.medium,
  } as TextStyle,

  ActiveTextContainer: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    borderTopLeftRadius: 8,
    borderBottomRightRadius: 8,
    paddingHorizontal: 10,
    // paddingVertical: 4,
    width: 120,
    flexDirection: 'row',
    justifyContent: 'space-around',
    height: 32,
    alignItems: 'center',
    backgroundColor: colors.palette.green0F
  } as ViewStyle,

  ActiveText: {
    fontSize: 14,
    color: colors.palette.white,
  } as TextStyle,

  Arrow: {
    borderColor: colors.palette.white,
    borderTopWidth: 0,
    borderRightWidth: 1,
    borderBottomWidth: 1,
    borderLeftWidth: 0,
    padding: 3,
    transform: [{ rotate: '-45deg' }],
  } as TextStyle,

  ArrowWrapper: {
    justifyContent: 'center',
  } as ViewStyle,

  ArrowPosition: {
    top: 2,
    bottom: 5,
    left: 5,
    right: 5,
  },

  InActiveArrow: {
    marginLeft: 'auto',
    marginRight: 13
  },

  PB: {
    paddingBottom: 20
  }

})
