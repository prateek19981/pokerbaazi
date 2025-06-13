import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const BANNER_ITEM_WIDTH = Device.screenWidth - 32
export const BANNER_ITEM_HEIGHT = 100

export const styles = StyleSheet.create({
  ItemContainer: {
    backgroundColor: colors.palette.white
  } as ViewStyle,

  BannerItem: {
    flexDirection: 'row',
    padding: 16
  } as ViewStyle,

  BannerTextView: {
    flex: 1
  } as ViewStyle,

  BannerTitle: {
    fontSize: 16,
    fontFamily: fonts.bold,
    color: colors.palette.black00
  } as TextStyle,

  BannerDesc: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.grey5B5,
    marginTop: 4
  } as TextStyle,

  BannerImage: {
    width: 64,
    height: 52
  } as ImageStyle,

  PaginationView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    columnGap: 6,
    marginBottom: 16
  } as ViewStyle,

  ActivePage: {
    backgroundColor: colors.palette.white,
    borderWidth: 0.5,
    borderColor: colors.palette.greyDC,
    borderRadius: 16,
    paddingHorizontal: 10,
    paddingVertical: 6
  } as ViewStyle,

  ActivePageText: {
    fontFamily: fonts.medium,
    fontSize: 10,
    color: colors.palette.grey7C,
    letterSpacing: 0.8
  } as TextStyle,

  PaginationDot: {
    height: 6,
    width: 6,
    backgroundColor: colors.palette.greyDC,
    borderRadius: 4
  } as TextStyle,

  ButtonRow: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: 16,
    paddingHorizontal: 16
  } as ViewStyle,

  ButtonStyle: {
    flex: 1,
    backgroundColor: colors.palette.blue04,
    borderRadius: 8,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    marginBottom: 16
  } as ViewStyle,

  ButtonText: {
    fontFamily: fonts.medium,
    color: colors.palette.white,
    fontSize: 14,
    lineHeight: 16
  } as TextStyle,

  SecondaryButton: {
    borderWidth: 1,
    borderColor: colors.palette.blue04,
    backgroundColor: colors.palette.white
  } as ViewStyle,

  SecondaryButtonText: {
    color: colors.palette.blue04
  } as TextStyle
})
