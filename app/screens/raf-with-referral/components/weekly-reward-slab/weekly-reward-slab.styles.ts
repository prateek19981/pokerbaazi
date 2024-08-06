import { Device } from '@utils'
import { colors, fonts } from '@theme'
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  MaxLimitTextContainer: {
    width: Device.windowWidth - 32,
    backgroundColor: colors.palette.redD515,
    marginHorizontal: 16,
    marginTop: 16,
    padding: 8,
    paddingHorizontal: 16,
    borderRadius: 24
  },

  MaxLimitText: {
    fontFamily: fonts.regular,
    fontSize: 10,
    lineHeight: 12,
    textAlign: 'center',
    color: colors.palette.redD5
  },

  Container: {
    marginTop: 24
  },

  BgDashContainer: {
    position: 'absolute',
    left: 16,
    height: 14,
    width: Device.windowWidth - 96,
    top: 40,
    justifyContent: 'center',
    alignItems: 'center'
  },

  BgDashSoloContainer: {
    position: 'absolute',
    height: 14,
    width: Device.windowWidth - 200,
    top: 40,
    justifyContent: 'center',
    alignItems: 'center'
  },

  TitleContainer: {
    paddingHorizontal: 16,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center'
  },

  TitleSlabStyle: {
    fontFamily: fonts.bold,
    fontSize: 20,
    lineHeight: 24,
    marginRight: 4,
    color: colors.palette.blue04
  },

  DropDownContainer: {
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 2
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 4.5,
    borderRadius: 8
  },

  ToolTipIconContainer: {
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 4,
    marginTop: 2
  },

  ToolTipContentContainer: {
    marginTop: Device.isAndroid ? 10 : 0,
    justifyContent: 'flex-start',
    alignItems: 'flex-start'
  },

  ToolTipContent: {
    fontSize: 11,
    color: colors.palette.white,
    letterSpacing: 0.4
  },

  LastWeekEarnedText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 18,
    color: colors.palette.black80
  },

  LastWeekEarnedValueText: {
    fontFamily: fonts.bold,
    fontSize: 12,
    lineHeight: 18,
    color: colors.palette.green0F
  },

  ProgressParentBlockContainerBlue: {
    borderWidth: 1,
    backgroundColor: colors.palette.white,
    padding: 4,
    borderRadius: 8,
    alignSelf: 'flex-start',
    borderColor: colors.palette.blue04
  },

  ProgressParentBlockContainerRed: {
    borderWidth: 1,
    backgroundColor: colors.palette.white,
    padding: 4,
    borderRadius: 8,
    alignSelf: 'flex-start',
    borderColor: colors.palette.redF27
  },

  ProgressChildBlockContainerBlue: {
    borderRadius: 8,
    justifyContent: 'center',
    paddingVertical: 4,
    paddingHorizontal: 16,
    backgroundColor: colors.palette.blueF4
  },

  ProgressChildBlockContainerRed: {
    borderRadius: 8,
    justifyContent: 'center',
    paddingVertical: 4,
    paddingHorizontal: 16,
    backgroundColor: colors.palette.red4ED
  },

  RowText: {
    flexDirection: 'row',
    alignItems: 'center'
  },

  ActiveUserValueTextBlue: {
    marginBottom: 4,
    fontFamily: fonts.semibold,
    fontSize: 14,
    lineHeight: 20,
    color: colors.palette.blue04
  },

  ActiveUserValueTextRed: {
    marginBottom: 4,
    fontFamily: fonts.semibold,
    fontSize: 14,
    lineHeight: 20,
    color: colors.palette.redF27
  },

  ActiveUserText: {
    marginLeft: 4,
    fontFamily: fonts.medium,
    fontSize: 9,
    lineHeight: 11,
    color: colors.palette.black80
  },

  RewardValueTextBlue: {
    marginBottom: 4,
    fontFamily: fonts.semibold,
    fontSize: 14,
    lineHeight: 20,
    color: colors.palette.blue04
  },

  RewardValueTextRed: {
    marginBottom: 4,
    fontFamily: fonts.semibold,
    fontSize: 14,
    lineHeight: 20,
    color: colors.palette.redF27
  },

  RewardText: {
    marginLeft: 4,
    fontFamily: fonts.medium,
    fontSize: 9,
    lineHeight: 11,
    color: colors.palette.black80
  },

  ProgressBlockInfoBlue: {
    fontFamily: fonts.medium,
    fontSize: 10,
    lineHeight: 15,
    alignSelf: 'center',
    color: colors.palette.blue04
  },

  ProgressBlockInfoRed: {
    fontFamily: fonts.medium,
    fontSize: 10,
    lineHeight: 15,
    alignSelf: 'center',
    color: colors.palette.redF27
  },

  BlockContainer: {
    alignSelf: 'flex-start',
    alignItems: 'center'
  },

  CaretDownIcon: {
    marginTop: -3
  },

  RewardsProgressBlockContainer: {
    paddingBottom: 16
  },

  ProgressBlockContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16
  },

  ProgressBlockMaxContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    padding: 16
  },

  RewardsProgressHeadingContainer: {
    height: 32,
    justifyContent: 'center',
    paddingLeft: 16
  },

  RewardProgressCustomStyle: {
    marginTop: 12,
    marginHorizontal: 16,
    width: Device.windowWidth - 32,
    backgroundColor: colors.palette.grey427
  },

  BringMoreContainer: {
    borderRadius: 16,
    padding: 6,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.blueF4,
    marginHorizontal: 16
  },

  BringMoreText: {
    fontFamily: fonts.medium,
    fontSize: 10,
    lineHeight: 16,
    color: colors.palette.blue04
  },

  ConnectorContainer: { height: 14, top: 24, flex: 1 },

  ConnectorContainerSolo: { position: 'absolute', height: 14, top: 40, width: '100%' }
})
