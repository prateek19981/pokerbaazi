import { createStyleSheet, fonts } from '@theme'
import { ImageStyle, TextStyle, ViewStyle } from 'react-native'

export const makeStyles = createStyleSheet((colors) => ({
  MyPerformance: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    marginVertical: 12,
    backgroundColor: colors.palette.blueF4
  } as ViewStyle,

  TitleText: {
    fontSize: 16,
    lineHeight: 24,
    fontFamily: fonts.semibold,
    color: colors.palette.black212
  } as TextStyle,

  SubText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 18,
    fontFamily: fonts.medium,
    color: colors.palette.gre7A7
  } as TextStyle,

  ArrowImages: {
    width: 61,
    height: 42,
    position: 'absolute',
    right: 16,
    top: 16
  },

  StatsTile: {
    marginTop: 16,
    marginBottom: 12
  },

  TitleTextView: {
    flexDirection: 'row',
    alignItems: 'center'
  },

  IconStyle: {
    marginLeft: 4
  },

  TitleText2: {
    marginVertical: 12,
    fontSize: 16,
    lineHeight: 20,
    fontFamily: fonts.semibold,
    color: colors.palette.black212
  } as TextStyle,

  FlexRowStyle: {
    flexDirection: 'row'
  } as ViewStyle,

  MarginRight: {
    marginRight: 8
  } as ViewStyle,

  CardsColumn: {
    flex: 1,
    flexDirection: 'column'
  } as ViewStyle,

  CardsStyle: {
    flexDirection: 'row',
    padding: 8,
    marginBottom: 8,
    borderRadius: 8,
    backgroundColor: colors.palette.white
  } as ViewStyle,

  ExtraPadding: {
    paddingBottom: 12
  } as ViewStyle,

  RuleCardImg: {
    height: 32,
    width: 32
  } as ImageStyle,

  TextBoxStyle: {
    flex: 1
  },
  RuleCardTitle: {
    fontSize: 12,
    lineHeight: 16,
    width: 90,
    color: colors.palette.grey646
  } as TextStyle,

  RuleCardDesc: {
    fontSize: 12,
    color: colors.palette.black212,
    fontFamily: fonts.medium,
    textAlign: 'center',
    paddingHorizontal: 35,
    paddingTop: 8
  } as TextStyle,

  RuleCardSubTitle: {
    fontSize: 14,
    lineHeight: 20,
    fontFamily: fonts.bold,
    color: colors.palette.black212
  } as TextStyle
}))
