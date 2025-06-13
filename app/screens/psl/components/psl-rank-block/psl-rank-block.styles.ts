import { colors, fonts } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
const BORDER_RADIUS = 12
export const styles = StyleSheet.create({
  BlockContainer: {
    borderRadius: BORDER_RADIUS,
    backgroundColor: colors.palette.white,
    borderWidth: 0.5,
    borderColor: colors.palette.grayDA,
    marginHorizontal: 16,
    padding: 12
  } as ViewStyle,
  TopWrap: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  DateText: {
    fontFamily: fonts.regular,
    fontSize: 10,
    lineHeight: 12,
    color: colors.palette.grey7C
  } as TextStyle,

  BadgeWrap: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    gap: 4,
    backgroundColor: colors.palette.greenF1F,
    borderRadius: 16
  } as ViewStyle,

  BadgeLabel: {
    paddingVertical: 6,
    paddingRight: 8,
    fontFamily: fonts.medium,
    fontSize: 10,
    lineHeight: 12,
    color: colors.palette.green39
  } as TextStyle,

  TickIcon: {
    paddingLeft: 8
  } as ViewStyle,

  Title: {
    paddingVertical: 8,
    fontFamily: fonts.semibold,
    fontSize: 14,
    lineHeight: 16,
    color: colors.palette.black
  } as TextStyle,

  ScoreWrap: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 16
  } as ViewStyle,

  ScoreItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 0.5,
    borderRadius: BORDER_RADIUS,
    borderColor: colors.palette.grayDA,
    paddingHorizontal: 8,
    paddingVertical: 7,
    gap: 8
  } as ViewStyle,

  ScoreImageWrap: {
    height: 32,
    width: 32,
    borderRadius: 50,
    backgroundColor: colors.palette.green08,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  ScoreImage: {
    width: 12,
    overflow: 'visible',
    aspectRatio: 1,
    objectFit: 'cover'
  } as ImageStyle,
  ScoreLabelWrap: {
    gap: 2
  } as ViewStyle,
  ScoreLabel: {
    fontFamily: fonts.medium,
    fontSize: 10,
    lineHeight: 12,
    color: colors.palette.grey7C
  } as TextStyle,

  ScoreValue: {
    fontFamily: fonts.semibold,
    fontSize: 14,
    lineHeight: 16,
    color: colors.palette.black
  } as TextStyle,

  Button: {
    marginTop: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.palette.blue04,
    padding: 8
  } as ViewStyle,

  ButtonText: {
    fontFamily: fonts.medium,
    fontSize: 14,
    lineHeight: 16,
    color: colors.palette.blue04,
    textAlign: 'center'
  } as TextStyle

})
