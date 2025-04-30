import { HEADER_HEIGHT } from '@constants'
import { colors, fonts, palette } from '@theme'
import { Device } from '@utils'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  ScreenContainer: {
  } as ViewStyle,
  HeaderCenterText: {
    color: palette.white,
    fontSize: 16
  } as ViewStyle,
  HeaderText: {
    color: colors.palette.white,
    fontSize: 24,
    fontWeight: '800',
    lineHeight: 28
  } as TextStyle,
  DescriptionText: {
    color: colors.palette.gre7A7,
    fontSize: 11,
    fontFamily: fonts.regular,
    lineHeight: 16,
    marginTop: 4
  } as TextStyle,
  DescriptionContainer: {
    backgroundColor: colors.palette.black0F,
    padding: 16,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16
  } as ViewStyle,
  SeriesSelectionContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 12
  } as ViewStyle,
  SeriesSelectionText: {
    color: colors.palette.greyE9E,
    fontSize: 12,
    fontFamily: fonts.medium,
    lineHeight: 16
  } as TextStyle,
  SeriesSelection: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,
  ShareView: {
    flexDirection: 'row',
    borderRadius: 8,
    alignItems: 'center',
    marginLeft: 16
  } as ViewStyle,
  VideoCountText: {
    color: colors.palette.grey909,
    fontSize: 12,
    fontFamily: fonts.medium,
    lineHeight: 16,
    alignSelf: 'center'
  } as TextStyle,
  ArrowDownIcon: { marginLeft: 4, transform: [{ rotate: '90deg' }] } as ImageStyle,
  ArrowUpIcon: { marginLeft: 4, transform: [{ rotate: '270deg' }] } as ImageStyle,
  HeaderContainer: {
    padding: 16,
    justifyContent: 'center'
  } as ViewStyle,

  Header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  Title: {
    fontSize: 16,
    lineHeight: 24,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    alignSelf: 'center'
  } as TextStyle,

  HeaderArrow: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 24,
    height: 24,
    borderRadius: 24,
    backgroundColor: colors.palette.white008
  } as ViewStyle,
  BackArrow: { transform: [{ rotate: '180deg' }] } as ImageStyle,
  HeaderView: {
    height: HEADER_HEIGHT,
    width: Device.screenWidth,
    justifyContent: 'center',
    top: 0
  } as ViewStyle,
  BackArrowContainer: {
    position: 'absolute',
    bottom: 10,
    left: 14
  } as ViewStyle,
  LikeContainer: {
    alignItems: 'center',
    flexDirection: 'row'
  } as ViewStyle,
  LikeLottie: {
    height: 60,
    width: 60,
    position: 'absolute',
    bottom: -4,
    left: -17,
    zIndex: 10
  } as ImageStyle,
  LikeCountText: {
    color: colors.palette.white,
    fontSize: 14,
    fontFamily: fonts.medium,
    lineHeight: 20,
    marginLeft: 4
  } as TextStyle,
  LikeShareParentContainer: {
    flexDirection: 'row'
  } as ViewStyle
})
