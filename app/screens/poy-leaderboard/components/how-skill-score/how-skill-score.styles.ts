import { createStyleSheet, fonts } from '@theme'
import { ImageStyle, TextStyle, ViewStyle } from 'react-native'

export const makeStyles = createStyleSheet((colors) => ({
  HowSkillScore: {
    marginVertical: 12,
    paddingTop: 24,
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: colors.palette.blueF4
  } as ViewStyle,

  SkillPointerRow: {
    flexDirection: 'row',
    marginBottom: 4
  } as ViewStyle,

  SkillDotStyle: {
    height: 5,
    width: 5,
    borderRadius: 5,
    backgroundColor: colors.palette.black80,
    marginTop: 8,
    marginRight: 8
  } as ViewStyle,

  SkillPointerRules: {
    position: 'relative',
    marginTop: 16,
    paddingVertical: 12,
    paddingHorizontal: 12,
    backgroundColor: colors.palette.white,
    borderRadius: 16,
    overflow: 'hidden'
  } as ViewStyle,

  MaskView: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 60
  } as ViewStyle,

  RuleCard: {
    flexDirection: 'row',
    overflow: 'hidden'
  } as ViewStyle,

  RuleCardImg: {
    width: 56,
    height: 56,
    marginRight: 8
  } as ImageStyle,

  RuleCardBorder: {
    paddingBottom: 12,
    marginBottom: 12,
    borderBottomWidth: 1,
    borderColor: colors.palette.blueF4
  } as ViewStyle,

  WeightView: { flex: 1 },

  WeightRow: {
    flexDirection: 'row',
    marginTop: 4,
    alignItems: 'flex-end',
    justifyContent: 'space-between'
  } as ViewStyle,

  NameRow: {
    flexDirection: 'row',
    alignItems: 'flex-end'
  } as ViewStyle,

  RuleCardTitle: {
    fontSize: 14,
    lineHeight: 16,
    fontFamily: fonts.semibold,
    color: colors.palette.black212
  } as TextStyle,

  RuleCardSubTitle: {
    marginLeft: 2,
    fontSize: 12,
    lineHeight: 14,
    fontFamily: fonts.medium,
    color: colors.palette.black212
  } as TextStyle,

  RuleCardWeight: {
    fontSize: 12,
    lineHeight: 14,
    fontFamily: fonts.semibold,
    color: colors.palette.green4E
  } as TextStyle,

  RuleCardDescription: {
    marginRight: 10,
    marginTop: 4,
    fontSize: 12,
    lineHeight: 14,
    color: colors.palette.gre7A7
  } as TextStyle,

  NoMarginViewButton: {
    marginTop: 0
  } as ViewStyle,

  ViewButton: {
    borderColor: colors.palette.blue04,
    borderWidth: 0.5,
    backgroundColor: colors.palette.white,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    marginTop: 16
  } as ViewStyle,

  ViewButtonText: {
    color: colors.palette.blue67,
    fontSize: 14,
    fontFamily: fonts.medium,
    lineHeight: 24
  } as TextStyle,

  TitleText: {
    fontSize: 16,
    lineHeight: 24,
    fontFamily: fonts.semibold,
    color: colors.palette.black212,
    paddingBottom: 4
  } as TextStyle,

  SubText: {
    flex: 1,
    marginRight: 10,
    fontSize: 14,
    lineHeight: 20,
    color: colors.palette.black212
  } as TextStyle
}))
