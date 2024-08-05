import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

import { Device } from '@utils'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
    width: '100%',
    backgroundColor: colors.palette.blackT85
  } as ViewStyle,

  PaginationActiveDot: {
    backgroundColor: colors.background,
    height: 10,
    width: 10,
    borderRadius: 10,
    marginHorizontal: 3
  } as ViewStyle,

  PaginationInActiveDot: {
    backgroundColor: colors.palette.grey71,
    height: 10,
    width: 10,
    borderRadius: 10,
    marginHorizontal: 3
  } as ViewStyle,

  PaginationContainer: {
    flexDirection: 'row'
  } as ViewStyle,

  ModalContainer: {
    width: '100%',
    height: Device.horizontalScreenScale(314 + 100),
    alignItems: 'center'
  } as ViewStyle,

  CloseButton: {
    alignSelf: 'flex-end',
    paddingHorizontal: 15
  } as ViewStyle,

  CloseImage: {
    height: Device.horizontalScreenScale(24),
    width: Device.horizontalScreenScale(24),
    alignSelf: 'flex-end'
  } as ImageStyle,

  BackgroundImage: {
    width: Device.horizontalScreenScale(328),
    height: Device.horizontalScreenScale(314),
    marginTop: Device.horizontalScreenScale(10),
    alignItems: 'center',
    zIndex: 1
  } as ImageStyle,

  BlindsText: {
    fontFamily: fonts.medium,
    color: colors.palette.white,
    fontSize: Device.horizontalScreenScale(10),
    alignSelf: 'flex-end',
    marginTop: Device.horizontalScreenScale(20),
    marginRight: Device.horizontalScreenScale(16),
    textTransform: 'capitalize',
    textAlign: 'right',
    width: '50%'
  } as TextStyle,

  RingContainer: {
    alignItems: 'center'
  } as ViewStyle,

  RankRingImage: {
    height: Device.horizontalScreenScale(126),
    width: Device.horizontalScreenScale(124)
  } as ImageStyle,

  AvatarImage: {
    position: 'absolute',
    top: Device.horizontalScreenScale(9),
    width: Device.horizontalScreenScale(66),
    height: Device.horizontalScreenScale(66)
  } as ImageStyle,

  UsernameText: {
    position: 'absolute',
    color: colors.palette.white,
    top: Device.horizontalScreenScale(81),
    width: Device.horizontalScreenScale(100),
    fontSize: Device.horizontalScreenScale(11),
    textAlign: 'center'
  } as TextStyle,

  RankTextContainer: {
    position: 'absolute',
    top: Device.horizontalScreenScale(98),
    width: Device.horizontalScreenScale(110),
    height: Device.horizontalScreenScale(28),
    alignItems: 'center',
    justifyContent: 'center'
  } as TextStyle,

  RankText: {
    color: colors.palette.white,
    fontSize: Device.horizontalScreenScale(16),
    fontFamily: fonts.bold,
  } as TextStyle,

  CongratulationsImage: {
    height: Device.horizontalScreenScale(52),
    width: Device.horizontalScreenScale(193),
    marginTop: Device.horizontalScreenScale(16)
  } as ImageStyle,

  StatusTextContainer: {
    height: Device.horizontalScreenScale(52),
    marginTop: Device.horizontalScreenScale(16),
    justifyContent: 'center'
  } as TextStyle,

  StatusText: {
    color: colors.palette.white,
    fontSize: Device.horizontalScreenScale(18),
    textAlign: 'center',
    fontFamily: fonts.bold,
  } as TextStyle,

  FooterContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: Device.horizontalScreenScale(10),
    marginTop: Device.horizontalScreenScale(15)
  } as ViewStyle,

  FooterItemContainer: {
    flex: 1,
    backgroundColor: colors.palette.white004,
    borderWidth: 0.5,
    borderColor: colors.palette.white03,
    borderRadius: Device.horizontalScreenScale(8),
    borderCurve: 'continuous',
    marginHorizontal: Device.horizontalScreenScale(5),
    paddingHorizontal: Device.horizontalScreenScale(12),
    paddingVertical: Device.horizontalScreenScale(8),
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  FooterImage: {
    width: Device.horizontalScreenScale(32),
    height: Device.horizontalScreenScale(32)
  } as ImageStyle,

  FooterValueContainer: {
    justifyContent: 'center',
    marginLeft: Device.horizontalScreenScale(8)
  } as ImageStyle,

  FooterValue: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: Device.horizontalScreenScale(15)
  } as ImageStyle,

  FooterLabel: {
    color: colors.palette.greyA6A,
    fontSize: Device.horizontalScreenScale(11),
    marginTop: Device.horizontalScreenScale(2)
  } as ImageStyle,

  NoteContainer: {
    position: 'absolute',
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderBottomLeftRadius: Device.horizontalScreenScale(16),
    borderBottomRightRadius: Device.horizontalScreenScale(16),
    backgroundColor: colors.palette.blue030D,
    bottom: Device.horizontalScreenScale(15),
    width: Device.horizontalScreenScale(328),
    padding: Device.horizontalScreenScale(16)
  } as ViewStyle,

  NoteQuote: {
    height: Device.horizontalScreenScale(24),
    width: Device.horizontalScreenScale(24),
    marginEnd: Device.horizontalScreenScale(12)
  } as ImageStyle,

  NoteText: {
    flex: 1,
    fontSize: Device.horizontalScreenScale(12),
    color: colors.palette.white,
    fontFamily: fonts.medium
  } as TextStyle
})
