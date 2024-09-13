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

  AntiBankingContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 24,
    paddingHorizontal: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.palette.white14,
    marginBottom: 12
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

  AnitBankingTitle: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.greyF2
  } as TextStyle,

  AntiBankingValue: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.white
  } as TextStyle,

  FeatureItemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 6,
    paddingVertical: 12
  } as ViewStyle,

  FeatureIconContainer: {
    height: 32,
    width: 32,
    backgroundColor: colors.palette.grey744,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  FeatureIcon: {
    height: 240,
    width: 20
  } as ImageStyle,

  FeatureNameText: {
    color: colors.palette.greyF2,
    textAlign: 'center',
    fontSize: 12,
    fontFamily: fonts.medium
  } as TextStyle,

  InfoIcon: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 1,
    marginLeft: 4,
    height: 13,
    width: 13
  },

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
    fontSize: 11,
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
    padding: 12
  } as ViewStyle,

  ActiveSectionContainer: {
    backgroundColor: colors.palette.blue02F,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12
  } as ViewStyle,

  ContentsContainer: {
    gap: 10,
    paddingVertical: 6
  } as ViewStyle,

  ActiveSectionInfoHeader: {
    color: colors.palette.white,
    fontFamily: fonts.semibold
  } as TextStyle,

  ActiveSectionInfoText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.white06
  } as TextStyle,

  ActiveSectionDescText: {
    marginTop: 4
  } as TextStyle,

  SectionExtraInfoContainer: {
    paddingBottom: 8,
    borderBottomWidth: 0.5,
    borderBottomColor: colors.palette.white14,
    marginBottom: 8
  } as ViewStyle,

  ExtraInfoMarginTop: {
    marginTop: 4
  } as ViewStyle,

  ExtraInfoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  } as ViewStyle,

  ExtraInfoKey: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.greyF2
  } as TextStyle,

  ExtraInfoValue: {
    fontSize: 12,
    fontFamily: fonts.semibold,
    color: colors.palette.greyF2
  } as TextStyle
})
