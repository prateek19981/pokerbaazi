import { colors, fonts } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

const TIME_RING_IMAGE_HEIGHT = 38
const TIME_RING_IMAGE_RATIO = 146 / 38

export const styles = StyleSheet.create({
  ItemContainer: {
    backgroundColor: colors.palette.white
  } as ViewStyle,

  ImageBackground: {
    padding: 16,
    justifyContent: 'center',
    alignItems: 'center'
  },

  DateView: {
    backgroundColor: colors.palette.blueEFF6,
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 2.5,
    marginBottom: 24
  } as ViewStyle,

  DateText: {
    fontFamily: fonts.semibold,
    fontSize: 10,
    lineHeight: 12,
    color: colors.palette.blue044
  } as TextStyle,

  TimeRingImage: {
    height: TIME_RING_IMAGE_HEIGHT,
    aspectRatio: TIME_RING_IMAGE_RATIO,
    marginBottom: 12,
    justifyContent: 'center',
    alignItems: 'center'
  } as ImageStyle,

  TimeText: {
    fontFamily: fonts.bold,
    fontSize: 16,
    color: colors.palette.lightblue
  } as TextStyle,

  TimeRingStatusView: {
    height: 12,
    paddingHorizontal: 8,
    justifyContent: 'center',
    alignItems: 'center',
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
    backgroundColor: colors.palette.lightblue,
    position: 'absolute',
    top: -8,
    zIndex: 4
  } as ViewStyle,

  TimeRingStatusText: {
    fontFamily: fonts.bold,
    fontSize: 8,
    lineHeight: 10,
    color: colors.palette.white
  } as TextStyle,

  TimeUnitText: {
    fontFamily: fonts.bold,
    fontSize: 12,
    color: colors.palette.lightblue
  } as TextStyle,

  Title: {
    fontFamily: fonts.bold,
    fontSize: 16,
    color: colors.palette.black00,
    textAlign: 'center'
  } as TextStyle,

  Desc: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 16,
    color: colors.palette.grey5B5,
    marginTop: 4,
    textAlign: 'center'
  } as TextStyle
})
