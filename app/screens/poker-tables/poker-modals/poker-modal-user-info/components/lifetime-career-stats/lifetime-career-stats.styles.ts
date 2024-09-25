import { colors, fonts } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 16
  } as ViewStyle,

  InfoDataRowWrapper: {
    height: 54,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start'
  } as ViewStyle,

  DataItemContainer: {
    width: '50%',
    justifyContent: 'flex-start',
    alignItems: 'center',
    flexDirection: 'row',
    borderColor: colors.palette.transparent
  } as ViewStyle,

  DataContainer: {
    paddingLeft: 10,
    alignItems: 'flex-start',
    justifyContent: 'space-between'
  } as ViewStyle,

  StatsImageContainer: {
    height: 32,
    width: 32,
    borderRadius: 8,
    backgroundColor: colors.palette.grey744,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  StatsImage: {
    height: 24,
    width: 24
  } as ImageStyle,

  StatsImageWon: {
    height: 20,
    width: 20
  } as ImageStyle,

  PercentageText: {
    textAlign: 'left',
    color: colors.palette.white,
    fontSize: 14,
    fontFamily: fonts.semibold
  } as TextStyle,

  PercentageTextITM: {
    color: colors.palette.grey808
  } as TextStyle,

  CategoryText: {
    marginTop: 2,
    color: colors.sideDrawerLabelColorV2,
    fontSize: 10,
    textAlign: 'left',
    fontFamily: fonts.medium
  } as TextStyle,

  SkillTextContainer: {
    flexDirection: 'row'
  } as ViewStyle,

  ArrowStyle: {
    position: 'absolute',
    transform: [{ rotate: '180deg' }],
    left: 64,
    top: -1.5
  } as ViewStyle
})
