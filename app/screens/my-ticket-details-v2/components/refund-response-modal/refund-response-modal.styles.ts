import { colors, fonts } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

const IMAGE_SIZE = 44

export const styles = StyleSheet.create({

  InfoModalContainer: {
    justifyContent: 'flex-end'
  } as ViewStyle,

  Container: {
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    backgroundColor: colors.palette.white,
    borderColor: colors.palette.whiteO1,
    borderWidth: 1,
    paddingVertical: 24,
    paddingHorizontal: 16,
    paddingBottom: 48,
    gap: 20
  } as ViewStyle,

  ResponseStatus: {
    flexDirection: 'column',
    alignItems: 'center',
    gap: 20
  } as ViewStyle,

  StatusImage: {
    width: IMAGE_SIZE,
    height: IMAGE_SIZE
  } as ImageStyle,

  TitleSection: {
    flexDirection: 'column',
    alignItems: 'center',
    gap: 6
  } as ViewStyle,

  RefundTitle: {
    fontSize: 16,
    fontFamily: fonts.bold
  } as TextStyle,

  SubTitle: {
    color: colors.palette.grey7C,
    fontSize: 14,
    fontFamily: fonts.medium
  } as TextStyle,

  RefundDetailsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 8
  } as ViewStyle,

  LeftSection: {
    gap: 6
  } as ViewStyle,

  RefundStatus: {
    fontSize: 14,
    fontFamily: fonts.medium
  } as TextStyle,

  TimeStamp: {
    color: colors.palette.grey909,
    fontSize: 12,
    fontFamily: fonts.regular
  } as TextStyle,

  TotalAmount: {
    fontSize: 14,
    fontFamily: fonts.bold
  } as TextStyle,

  CTA: {
    paddingVertical: 16,
    borderRadius: 8
  } as ViewStyle,

  CTATitle: {
    color: colors.palette.white,
    fontSize: 16,
    fontFamily: fonts.medium
  } as TextStyle

})