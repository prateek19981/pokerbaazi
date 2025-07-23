import { colors, fonts } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  SpecificationsContainer: {
    marginVertical: 12
  } as ViewStyle,

  SectionContainerStyle: {
    justifyContent: 'center',
    paddingHorizontal: 10
  } as ViewStyle,

  FlexRow: {
    flexDirection: 'row',
    gap: 10,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  BottomBorderStyle: {
    borderBottomWidth: 0.5,
    borderBottomColor: colors.palette.white14
  } as ViewStyle,

  FeatureItemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 6,
    paddingVertical: 12
  } as ViewStyle,

  FeatureIconContainer: {
    height: 20,
    width: 20,
    backgroundColor: colors.palette.grey744,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  FeatureIcon: {
    height: 240,
    width: 12
  } as ImageStyle,

  FeatureNameText: {
    color: colors.palette.greyF2,
    textAlign: 'center',
    fontSize: 12,
    fontFamily: fonts.regular
  } as TextStyle,

  FeatureStatus: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 6,
    minWidth: 60,
    borderRadius: 4,
    height: 20
  } as ViewStyle,

  ActiveFeatureStatus: {
    backgroundColor: colors.palette.green0F
  } as ViewStyle,

  InActiveFeatureStatus: {
    backgroundColor: colors.palette.grey9D33
  } as ViewStyle,

  FeatureStatusText: {
    fontSize: 10,
    fontFamily: fonts.medium
  } as TextStyle,

  ActiveStatusText: {
    color: colors.palette.white
  } as TextStyle,

  InActiveStatusText: {
    color: colors.palette.grey9D
  } as TextStyle,

  DownArrow: {
    justifyContent: 'center',
    alignItems: 'center'
  },

  ActiveFeatureItemContainer: {
    backgroundColor: colors.palette.blue02F,
    borderTopEndRadius: 12,
    borderTopStartRadius: 12
  } as ViewStyle,

  ActiveSectionInfoContainer: {
    backgroundColor: colors.palette.black252,
    borderRadius: 12,
    paddingHorizontal: 12
  } as ViewStyle,

  ActiveSectionContainer: {
    backgroundColor: colors.palette.blue02F,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12
  } as ViewStyle,

  ContentsContainer: {
    gap: 10,
    paddingVertical: 8
  } as ViewStyle,

  ActiveSectionInfoHeader: {
    fontFamily: fonts.bold
  } as TextStyle,

  ActiveSectionInfoText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.white06
  } as TextStyle,

  SectionExtraInfoContainer: {
    gap: 8,
    paddingVertical: 8,
    borderBottomWidth: 0.5,
    borderBottomColor: colors.palette.white14
  } as ViewStyle,

  ExtraInfoMarginTop: {
    marginTop: 4
  } as ViewStyle,

  ExtraInfoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  CombinedInfoKey: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  ExtraInfoView: {
    padding: 6,
    maxWidth: 300,
    height: 'auto'
  } as ViewStyle,

  ExtraInfoText: {
    color: colors.palette.greyE6E,
    fontSize: 10,
    fontFamily: fonts.medium
  } as TextStyle,

  ExtraInfoIcon: {
    marginHorizontal: 6
  } as ViewStyle,

  ExtraInfoKey: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.greyF2
  } as TextStyle,

  NewDot: {
    height: 5,
    width: 5,
    borderRadius: 2.5,
    backgroundColor: colors.palette.redD5,
    left: -5
  } as ViewStyle,

  NewTagLottieContainer: {
    height: 16,
    width: 32,
    overflow: 'hidden'
  } as ViewStyle,

  NewTagLottie: {
    width: 44,
    height: 44,
    left: -8,
    top: -14
  } as ViewStyle,

  ExtraInfoValue: {
    fontSize: 12,
    fontFamily: fonts.semibold,
    color: colors.palette.greyF2
  } as TextStyle,

  SectionKnowMoreContainer: {
    paddingBottom: 6,
    alignItems: 'flex-end'
  } as ViewStyle,

  KnowMoreText: {
    color: colors.palette.white,
    textDecorationLine: 'underline',
    fontSize: 11,
    lineHeight: 14,
    fontFamily: fonts.regular
  } as TextStyle

})
