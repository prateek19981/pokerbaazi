import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  ModalContainer: {
    height: 500,
    justifyContent: 'flex-end'
  } as ViewStyle,

  ItemContainer: {
    padding: 16,
    paddingBottom: Device.insetBottom + 16,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    overflow: 'hidden',
    backgroundColor: colors.palette.white
  } as ViewStyle,

  Title: {
    fontFamily: fonts.semibold,
    fontSize: 16,
    lineHeight: 24,
    color: colors.palette.black00
  } as TextStyle,

  BgImage: {
    height: 144,
    aspectRatio: 2.52,
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0
  } as ImageStyle,

  CardContainer: {
    marginVertical: 16,
    padding: 16,
    borderRadius: 16,
    backgroundColor: colors.palette.white,
    borderWidth: 0.5,
    borderColor: colors.palette.greyShadow,
    elevation: 4,
    shadowColor: colors.palette.greyShadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 10
  } as ViewStyle,

  CardRow: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  UserImage: {
    height: 56,
    width: 56
  } as ImageStyle,

  UserContent: {
    flex: 1,
    marginHorizontal: 12
  } as ViewStyle,

  UserName: {
    fontFamily: fonts.semibold,
    fontSize: 14,
    lineHeight: 21,
    color: colors.palette.black212
  } as TextStyle,

  UserCity: {
    fontFamily: fonts.medium,
    fontSize: 12,
    lineHeight: 16,
    color: colors.palette.grey646
  } as TextStyle,

  RankChangeBgImage: {
    padding: 4,
    flexDirection: 'row',
    alignItems: 'center',
    right: -16
  } as ImageStyle,

  RankIcon: {
    width: 32,
    height: 32,
    marginRight: 4
  } as ImageStyle,

  RankChangeText: {
    fontSize: 16,
    fontFamily: fonts.bold,
    color: colors.palette.black212
  } as TextStyle,

  RankChangeSubText: {
    fontSize: 10,
    lineHeight: 14,
    fontFamily: fonts.medium,
    color: colors.palette.grey646,
    paddingRight: 8
  } as TextStyle,

  ItemGridRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 16
  } as ViewStyle,

  GridItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.palette.white,
    padding: 8,
    borderRadius: 12,
    borderWidth: 0.5,
    borderColor: colors.palette.greyDA
  } as ViewStyle,

  GridImage: {
    height: 32,
    width: 32,
    marginRight: 8
  } as ImageStyle,

  GridItemTitle: {
    fontFamily: fonts.medium,
    fontSize: 10,
    lineHeight: 12,
    color: colors.palette.grey7C
  } as TextStyle,

  GridItemDescRow: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  GridItemDesc: {
    fontFamily: fonts.semibold,
    fontSize: 14,
    lineHeight: 16
  } as TextStyle,

  MessageContiner: {
    flexDirection: 'row',
    backgroundColor: colors.palette.blueF4,
    borderRadius: 16,
    padding: 16,
    marginBottom: 26
  } as ViewStyle,

  MessageIcon: {
    width: 24,
    height: 24,
    marginRight: 8
  } as ImageStyle,

  Flex: {
    flex: 1
  } as ViewStyle,

  MessageTitle: {
    fontFamily: fonts.medium,
    fontSize: 14,
    lineHeight: 16,
    color: colors.palette.black00,
    marginBottom: 8
  } as TextStyle,

  MessageSubText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 16,
    color: colors.palette.grey7C
  } as TextStyle,

  ButtonStyle: {
    backgroundColor: colors.palette.blue04,
    borderRadius: 8,
    alignItems: 'center'
  } as ViewStyle,

  ButtonTitleStyle: {
    fontSize: 16,
    fontFamily: fonts.medium,
    lineHeight: 24,
    paddingVertical: 12,
    color: colors.palette.white,
    textAlign: 'center'
  } as TextStyle
})
