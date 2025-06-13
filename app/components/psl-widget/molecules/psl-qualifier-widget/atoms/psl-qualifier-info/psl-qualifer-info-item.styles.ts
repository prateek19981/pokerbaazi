import { colors, fonts } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

const TIME_RING_IMAGE_HEIGHT = 52
const TIME_RING_IMAGE_RATIO = 196 / 52

export const styles = StyleSheet.create({
  CenteredView: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    marginBottom: 20,
  } as ViewStyle,

  TimeRingViewMaskedView: {
    height: TIME_RING_IMAGE_HEIGHT / 2,
    marginBottom: 16
  } as ViewStyle,

  TimeRingImage: {
    position: 'absolute',
    top: -TIME_RING_IMAGE_HEIGHT / 2,
    height: TIME_RING_IMAGE_HEIGHT,
    aspectRatio: TIME_RING_IMAGE_RATIO,
    alignItems: 'center',
    justifyContent: 'center'
  } as ImageStyle,

  TimeRingStatusView: {
    height: 16,
    paddingHorizontal: 10,
    justifyContent: 'center',
    alignItems: 'center',
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
    backgroundColor: colors.palette.lightblue,
    position: 'absolute',
    top: -12,
    zIndex: 4
  } as ViewStyle,

  TimeRingStatusText: {
    fontFamily: fonts.bold,
    fontSize: 10,
    lineHeight: 12,
    color: colors.palette.white
  } as TextStyle,

  TimeRingText: {
    fontFamily: fonts.bold,
    fontSize: 22,
    color: colors.palette.lightblue
  } as TextStyle,

  TitleText: {
    fontFamily: fonts.semibold,
    fontSize: 16,
    lineHeight: 24,
    color: colors.palette.black00,
    textAlign: 'center'
  } as TextStyle,

  SubTitleText: {
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 16,
    color: colors.palette.grey5B5,
    marginVertical: 4
  } as TextStyle,

  TicketBadge: {
    backgroundColor: colors.palette.blueEFF6,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginTop: 12,
    alignSelf: 'center',
    borderRadius: 24
  } as ViewStyle,

  TicketBadgeText: {
    fontFamily: fonts.medium,
    fontSize: 12,
    lineHeight: 16,
    color: colors.palette.blue04
  } as TextStyle
})
