import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  TimeContainer: {
    borderRadius: 6,
    marginBottom: 20,
    padding: 20,
    backgroundColor: colors.cardViewBackgroundColor,
  } as ViewStyle,

  TimeContentContainer: {
    alignItems: 'center',
  } as ViewStyle,

  TimeTitle: {
    color: isDark ? colors.cardViewSecondaryLabelColor : colors.palette.grey4F,
    fontFamily: fonts.regular,
    fontSize: 12,
  } as TextStyle,

  RowContainer: {
    flexDirection: 'row',
  } as ViewStyle,

  RowContainerCentered: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  RowContainerSpaced: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
    alignItems: 'center',
  },

  TimeItem: {
    alignItems: 'center',
    padding: 5,
  } as ViewStyle,

  TimeName: {
    alignItems: 'center',
    color: colors.palette.grey4F,
    fontFamily: fonts.medium,
    fontSize: 10,
  } as TextStyle,

  TimeDaysText: {
    alignItems: 'center',
    color: colors.palette.brownD4,
    flexDirection: 'row',
    fontFamily: fonts.regular,
    fontSize: 45,
  } as TextStyle,

  TimeHourText: {
    alignItems: 'center',
    color: colors.palette.cyan37,
    flexDirection: 'row',
    fontFamily: fonts.regular,
    fontSize: 45,
  } as TextStyle,

  TimeMinutesText: {
    alignItems: 'center',
    color: colors.palette.grey4F,
    flexDirection: 'row',
    fontFamily: fonts.regular,
    fontSize: 45,
  } as TextStyle,

  Circle: {
    borderRadius: 2,
    height: 4,
    width: 4,
    backgroundColor: colors.palette.greyA2,
  } as ViewStyle,

  TimeCircleRed: {
    borderRadius: 2,
    height: 4,
    width: 4,
    backgroundColor: colors.palette.redD5,
    marginRight: 10,
  } as ViewStyle,

  TimeBottomContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    margin: 20,
  } as ViewStyle,

  TimeSecondItem: {
    flex: 1,
    alignItems: 'center',
  } as ViewStyle,

  TextMinion: {
    fontSize: 10,
    color: isDark ? colors.cardViewSecondaryLabelColor : colors.palette.grey9D,
    fontFamily: fonts.regular,
  } as TextStyle,

  TextParagraph: {
    fontSize: 13,
    color: colors.inverseBlackWhiteColor,
    fontFamily: fonts.regular,
  } as TextStyle,

  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorLow,
  } as ViewStyle,

  ContentContainer: {
    padding: 20,
  } as ViewStyle,

  IconStyleContainer: {
    marginRight: 5,
  } as ViewStyle,

  IconStyle: {
    width: 16,
    height: 16,
  } as ImageStyle,

  PrizeTicketIcon: {
    width: 16,
    height: 16,
    marginLeft: 5,
  } as ImageStyle,

  FirstCardContainer: {
    flexDirection: 'row',
    backgroundColor: colors.cardViewBackgroundColor,
    borderRadius: 6,
    marginBottom: 20,
    padding: 20,
    zIndex: 100,
  } as ViewStyle,

  SecondCardContainer: {
    backgroundColor: colors.cardViewBackgroundColor,
    borderRadius: 6,
    marginBottom: 20,
    padding: 20,
  } as ViewStyle,

  TextHeadline: {
    fontSize: 16,
    lineHeight: 20,
    color: colors.inverseBlackWhiteColor,
    fontFamily: fonts.regular,
  } as TextStyle,

  TextTicketHeadline: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.palette.inverseBlackWhiteColor,
    fontFamily: fonts.regular,
  } as TextStyle,

  ContainerItemsFlexStart: {
    flex: 1,
    alignItems: 'flex-start',
  } as ViewStyle,

  ContainerItemsCenter: {
    flex: 1,
    alignItems: 'center',
  } as ViewStyle,

  ContainerItemsFlexEnd: {
    flex: 1,
    alignItems: 'flex-end',
  } as ViewStyle,

  CircleContainer: {
    width: 20,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  BreakInContainer: {
    margin: 20,
    alignItems: 'center',
  } as ViewStyle,

  InsertView: {
    width: 20,
    alignItems: 'center',
  } as ViewStyle,

  LargeIcon: {
    width: 24,
    height: 24,
  },

  LinkText: {
    fontSize: 12,
    color: isDark ? colors.palette.whiteEA : colors.palette.grey50,
    fontFamily: fonts.regular,
  } as TextStyle,

  FirstBottomButton: {
    marginBottom: 20,
  } as ViewStyle,

  FirstBottomButtonContentContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  SecondBottomButtonContentContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  } as ViewStyle,

  InfoIconContainer: {
    marginLeft: 4,
  } as ViewStyle,

  InfoIcon: {
    width: 12,
    height: 12,
  },

  ToolTipContainer: {
    display: 'none',
    position: 'relative',
    top: 28,
    left: -5,
    width: 130,
    borderRadius: 5,
    justifyContent: 'flex-end',
    backgroundColor: colors.palette.white,
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 2.84,
    elevation: 4.5,
    padding: 6,
    paddingBottom: 0,
  },

  ToolTipContent: {
    width: '100%',
    alignSelf: 'flex-start',
  },

  ToolTipTextType: {
    fontSize: 11,
    color: colors.palette.grey9D,
    fontFamily: fonts.regular,
  },
  ToolTipTextValue: {
    fontSize: 13,
    fontFamily: fonts.regular,
    color: colors.palette.black00,
  },

  ToolTipArrow: {
    display: 'none',
    position: 'relative',
    top: 21,
    left: 9,
    borderLeftWidth: 7,
    borderRightWidth: 7,
    borderBottomWidth: 7,
    borderLeftColor: colors.palette.transparent,
    borderRightColor: colors.palette.transparent,
    borderBottomColor: colors.palette.white,
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.10,
    shadowRadius: 1.84,
    // elevation: 4.5,
  },

  DealBadgeContainer: {
    height: 20,
    alignItems: 'flex-start',
    position: 'absolute',
  } as ViewStyle,

  DealBadgeText: {
    marginLeft: 7,
    fontSize: 10,
    textAlign: 'center',
    lineHeight: 15,
    color: colors.palette.white,
  } as TextStyle,

  DealBadgeTooltipContainer: {
    backgroundColor: colors.palette.white,
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 4.5,
    padding: 6,
  } as ViewStyle,

  DealBadgeTooltipText: {
    fontSize: 10,
    textAlign: 'center',
    lineHeight: 15,
    color: colors.palette.grey3B
  } as TextStyle,

  DealBadgeIconContainer: {
    height: 20,
    flexDirection: 'row',
    backgroundColor: colors.palette.redEB,
    alignItems: 'center',
    borderBottomRightRadius: 6,
    borderTopLeftRadius: 6,
    paddingHorizontal: 5
  } as ViewStyle,

  ProgressContainer: {
    marginBottom: 25,
    marginTop: 8,
    justifyContent: 'center'
  } as ViewStyle,

  CenterSpacedRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  EntryTitle: {
    color: colors.palette.grey79,
    fontSize: 11,
    lineHeight: 16,
    fontFamily: fonts.regular,
  } as TextStyle,

  TopMargin: {
    marginTop: 5
  } as ViewStyle,

  RedText: {
    color: colors.palette.red104
  } as TextStyle,
})
