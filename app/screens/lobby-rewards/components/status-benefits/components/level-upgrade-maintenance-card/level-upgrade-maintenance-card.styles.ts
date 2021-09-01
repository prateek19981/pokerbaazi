import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  RowCenter: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  LeverUpgradeContainer: {
    paddingBottom: 14,
    // borderWidth: 1,
    marginBottom: 5
  } as ViewStyle,

  LevelUpgradeMaintainContainer: {
    paddingVertical: 14,
    backgroundColor: colors.palette.grayF7,
  } as ViewStyle,

  LevelUpgradeTextContainer: {
    borderRadius: 4,
    alignItems: 'center',
  } as ViewStyle,

  LevelUpgradeHeading: {
    fontSize: 14,
    fontFamily: fonts.medium,
  } as TextStyle,

  MaintainPositionText: {
    fontSize: 13,
    fontFamily: fonts.regular,
    color: colors.palette.black5F,
  } as TextStyle,

  ExtraBenefitsTextContainer: {
    backgroundColor: colors.palette.blueE1,
    borderRadius: 4,
    flexDirection: 'row',
    marginHorizontal: 14,
    paddingVertical: 6,
    marginTop: 14,
  } as ViewStyle,

  ExtraBenefitsAlert: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.palette.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 6,
  } as ViewStyle,

  ExtraBenefitsAlertText: {
    alignItems: 'center',
    marginLeft: 22,
    flexDirection: 'row',
    flexWrap: 'wrap',
    flex: 0.98,
  } as ViewStyle,

  ExtraBenefitsText1: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.palette.blue0C,
  } as TextStyle,

  ExtraBenefitsText2: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.palette.blue0C,
  } as TextStyle,

  LevelUpgradeDetailsContainer: {
    paddingHorizontal: 14,
  } as ViewStyle,

  LevelBoxContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 14,
  } as ViewStyle,

  LevelInitialBox: {
    width: 99,
    height: 93,
    borderRadius: 4,
    borderWidth: 0.5,
    borderColor: colors.palette.redF9,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  LevelFinalBox: {
    width: 99,
    height: 93,
    borderRadius: 4,
    borderWidth: 0.5,
    borderColor: colors.palette.grayD1,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  TickIcon: {
    position: 'absolute',
    top: 2,
    right: 2,
  } as ImageStyle,

  LevelDate: {
    fontFamily: fonts.regular,
    fontSize: 11,
    color: colors.palette.gray8C,
  } as TextStyle,

  LevelHeading1: {
    fontFamily: fonts.medium,
    fontSize: 13,
    color: colors.palette.redF9,
  } as TextStyle,

  LevelHeading2: {
    fontFamily: fonts.medium,
    fontSize: 13,
    color: colors.palette.gray8C,
  } as TextStyle,

  LevelGradientContainer: {
    width: 58,
    height: 21,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 2,
    overflow: 'hidden',
  } as ViewStyle,

  LevelGradient: {
    ...StyleSheet.absoluteFillObject,
  } as ViewStyle,

  LevelCoinsValue1: {
    fontFamily: fonts.medium,
    fontSize: 16,
    color: colors.palette.blackFF,
    paddingRight: 2,
  } as TextStyle,

  Dashed: {
    flex: 1,
    justifyContent: 'center',
  } as TextStyle,

  DashedText: {
    color: colors.palette.grey9E,
    fontSize: 16,
  } as TextStyle,

  LevelText: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.palette.white,
  } as TextStyle,

  LevelCoinsValue2: {
    fontFamily: fonts.medium,
    fontSize: 16,
    color: colors.palette.gray8C,
    paddingRight: 3,
  } as TextStyle,

  ProgressBarContainer: {
    alignItems: 'center',
    marginBottom: 8,
  } as ViewStyle,

  LevelProgress: {
    height: 2,
  } as ViewStyle,

  UnlockMilestoneContainer: {
    flexDirection: 'row',
  } as ViewStyle,

  UnlockMilestoneText1: {
    fontFamily: fonts.medium,
    fontSize: 11,
    color: colors.palette.green4D,
  } as TextStyle,

  UnlockMilestoneText2: {
    fontFamily: fonts.medium,
    fontSize: 11,
    color: colors.palette.blackFF,
  } as TextStyle,

  UnlockMilestoneText3: {
    fontFamily: fonts.regular,
    fontSize: 11,
    color: colors.palette.black48,
  } as TextStyle,

  LevelTagBgImage: {
    width: 30,
    height: 40
  } as ImageStyle

})
