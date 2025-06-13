import { colors, fonts } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

const PROGRESS_BAR_HEIGHT = 26
const BUTTON_HEIGHT = 40

export const styles = StyleSheet.create({
  ItemContainer: {
    backgroundColor: colors.palette.white
  } as ViewStyle,

  ImageBackground: {
    padding: 16
  } as ImageStyle,

  TitleText: {
    fontFamily: fonts.semibold,
    fontSize: 16,
    lineHeight: 24,
    color: colors.palette.black00,
    textAlign: 'center'
  } as TextStyle,

  SubtitleText: {
    fontSize: 14,
    lineHeight: 16,
    fontFamily: fonts.regular,
    color: colors.palette.grey5B5,
    textAlign: 'center',
    marginTop: 4
  } as TextStyle,

  ProgressContainer: {
    marginVertical: 16,
    padding: 12,
    borderRadius: 12,
    elevation: 4,
    shadowColor: colors.palette.greyShadow,
    shadowOffset: {
      width: 0,
      height: 4
    },
    shadowOpacity: 0.4,
    backgroundColor: colors.palette.white
  } as ViewStyle,

  ProgressBar: {
    height: PROGRESS_BAR_HEIGHT,
    borderRadius: 4,
    backgroundColor: colors.palette.greyF3F,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 0,
    overflow: 'hidden'
  } as ViewStyle,

  ProgressItem: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2
  } as ViewStyle,

  ProgressText: {
    fontSize: 12,
    lineHeight: 16,
    fontFamily: fonts.semibold,
    color: colors.palette.black00
  } as TextStyle,

  ProgressDoneMask: {
    backgroundColor: colors.palette.blue06,
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0
  } as ViewStyle,

  ProgressDoneText: {
    fontSize: 12,
    lineHeight: 16,
    fontFamily: fonts.semibold,
    color: colors.palette.white
  } as TextStyle,

  DescRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12
  } as ViewStyle,

  ProgressDescText: {
    fontFamily: fonts.regular,
    fontSize: 10,
    lineHeight: 12,
    marginLeft: 4,
    color: colors.palette.blue7C8
  } as TextStyle,

  Button: {
    height: BUTTON_HEIGHT,
    backgroundColor: colors.palette.blue04,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  ButtonText: {
    fontSize: 14,
    lineHeight: 16,
    fontFamily: fonts.medium,
    color: colors.palette.white
  } as TextStyle
})
