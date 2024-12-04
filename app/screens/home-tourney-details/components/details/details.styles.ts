import { ImageStyle, Insets, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

const BORDER_RADIUS = 12
export const ARROW_SIZE = 12
export const TOOLTIP_WIDTH = 150

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  TimeContainer: {
    borderRadius: BORDER_RADIUS,
    marginBottom: 20,
    padding: 20,
    backgroundColor: colors.cardViewBackgroundColor,
    borderWidth: 1,
    borderColor: isDark ? colors.palette.black0E : colors.palette.greyE9E
  } as ViewStyle,

  TimeContentContainer: {
    alignItems: 'center'
  } as ViewStyle,

  TimeTitle: {
    color: isDark ? colors.cardViewSecondaryLabelColor : colors.palette.grey4F,
    fontFamily: fonts.medium,
    fontSize: 12
  } as TextStyle,

  TimeSubTitle: {
    color: colors.palette.green4E,
    fontFamily: fonts.medium
  } as TextStyle,

  RowContainer: {
    flexDirection: 'row'
  } as ViewStyle,

  RowContainerCentered: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  MainContainerLabel: {
    marginTop: 4
  } as ViewStyle,

  RowContainerSpaced: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
    alignItems: 'center'
  },

  TimeItem: {
    alignItems: 'center',
    padding: 5
  } as ViewStyle,

  TimeName: {
    alignItems: 'center',
    color: colors.palette.grey4F,
    fontFamily: fonts.medium,
    fontSize: 10
  } as TextStyle,

  TimeDaysText: {
    alignItems: 'center',
    color: colors.palette.brownD4,
    flexDirection: 'row',
    fontFamily: fonts.medium,
    fontSize: 45,
    minWidth: 60,
    textAlign: 'center'
  } as TextStyle,

  TimeHourText: {
    alignItems: 'center',
    color: colors.palette.cyan37,
    flexDirection: 'row',
    fontFamily: fonts.medium,
    fontSize: 45,
    minWidth: 60,
    textAlign: 'center'
  } as TextStyle,

  TimeMinutesText: {
    alignItems: 'center',
    color: colors.palette.grey4F,
    flexDirection: 'row',
    fontFamily: fonts.medium,
    fontSize: 45,
    minWidth: 60,
    textAlign: 'center'
  } as TextStyle,

  Circle: {
    borderRadius: 2,
    height: 4,
    width: 4,
    backgroundColor: colors.palette.greyA2
  } as ViewStyle,

  TimeCircleRed: {
    borderRadius: 2,
    height: 4,
    width: 4,
    backgroundColor: colors.palette.redD5,
    marginRight: 10
  } as ViewStyle,

  TimeBottomContainer: {
    alignItems: 'center',
    margin: 20
  } as ViewStyle,

  TimeBottomRowContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  TimeSecondItem: {
    flex: 1,
    alignItems: 'center'
  } as ViewStyle,

  TextMinion: {
    fontSize: 12,
    color: isDark ? colors.cardViewSecondaryLabelColor : colors.palette.grey9D,
    fontFamily: fonts.regular
  } as TextStyle,

  ActiveLevel: {
    color: colors.palette.green4E
  } as TextStyle,

  TextMinionMainLabel: {
    fontSize: 12
  } as TextStyle,

  BreakLabelText: {
    marginBottom: 6
  } as TextStyle,

  TextParagraph: {
    fontSize: 14,
    color: colors.inverseBlackWhiteColor,
    fontFamily: fonts.medium
  } as TextStyle,

  TextParagraphBlindsUp: {
    fontSize: 22,
    minWidth: 60,
    textAlign: 'center',
    color: colors.palette.green4E,
    fontFamily: fonts.semibold
  } as TextStyle,

  TextParagraphChipStackBB: {
    color: colors.palette.green4E,
    fontFamily: fonts.medium
  } as TextStyle,

  TextParagraphBB: {
    fontSize: 9
  } as TextStyle,

  BreakTextContainer: {
    backgroundColor: colors.palette.green04,
    paddingHorizontal: 10,
    paddingVertical: 2,
    borderRadius: 100
  } as ViewStyle,

  BreakText: {
    color: colors.palette.white
  } as TextStyle,

  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorHigh
  } as ViewStyle,

  ContentContainer: {
    padding: 20,
    paddingBottom: 80
  } as ViewStyle,

  PrizeImageStyle: {
    width: 40,
    height: 40
  } as ImageStyle,

  PrizeText: {
    fontFamily: fonts.medium,
    color: colors.palette.orange805
  } as TextStyle,

  IconStyle: {
    width: 22,
    height: 22,
    marginRight: 8
  } as ImageStyle,

  AlarmClockImage: {
    width: 22,
    height: 22,
    marginRight: 5
  } as ImageStyle,

  PrizeTicketIcon: {
    width: 16,
    height: 16,
    marginLeft: 5
  } as ImageStyle,

  FirstCardContainer: {
    borderRadius: BORDER_RADIUS,
    marginBottom: 16,
    // marginHorizontal: 16,
    padding: 20,
    paddingVertical: 16,
    backgroundColor: colors.cardViewBackgroundColor,
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: isDark ? colors.palette.black0E : colors.palette.greyE9E
  } as ViewStyle,

  EntriesContainer: {
    width: '33%',
    alignItems: 'flex-end'
  } as ViewStyle,

  PrizeContainer: {
    width: '33%',
    alignItems: 'center'
  } as ViewStyle,

  SecondCardContainer: {
    backgroundColor: colors.cardViewBackgroundColor,
    borderRadius: BORDER_RADIUS,
    marginBottom: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: isDark ? colors.palette.black0E : colors.palette.greyE9E
  } as ViewStyle,

  TextHeadline: {
    fontSize: 16,
    lineHeight: 20,
    color: colors.inverseBlackWhiteColor,
    fontFamily: fonts.medium
  } as TextStyle,

  TextTicketHeadline: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.inverseBlackWhiteColor,
    fontFamily: fonts.regular
  } as TextStyle,

  BuyinContainer: {
    width: '33%',
    alignItems: 'flex-start'
  } as ViewStyle,

  ContainerItemsFlexStart: {
    flex: 1,
    alignItems: 'flex-start'
  } as ViewStyle,

  ContainerItemsFlexEnd: {
    flex: 1,
    alignItems: 'flex-end'
  } as ViewStyle,

  CircleContainer: {
    width: 20,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  BreakInContainer: {
    margin: 20,
    alignItems: 'center'
  } as ViewStyle,

  InsertView: {
    width: 20,
    alignItems: 'center'
  } as ViewStyle,

  LargeIcon: {
    width: 24,
    height: 24
  },

  FirstBottomButton: {
    marginBottom: 20
  } as ViewStyle,

  FirstBottomButtonContentContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  BlindLinkText: {
    fontSize: 11,
    color: colors.palette.white,
    fontFamily: fonts.regular
  } as TextStyle,

  SatelliteToContainer: {
    backgroundColor: colors.cardViewBackgroundColor,
    marginBottom: 20,
    height: 60,
    paddingLeft: 10,
    borderRadius: BORDER_RADIUS,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.palette.orange43
  } as ViewStyle,

  SatelliteToNameContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row'
  } as ViewStyle,

  SatelliteToImage: {
    width: 30,
    height: 30,
    marginRight: 10
  },

  LinkText: {
    fontSize: 11,
    color: colors.inverseBlackWhiteColor,
    fontFamily: fonts.regular,
    width: Device.screenWidth - 32 - 90
  } as TextStyle,

  ParentTournamentName: {
    fontFamily: fonts.medium,
    fontSize: 12
  } as TextStyle,

  BlindStructureContainer: {
    backgroundColor: colors.cardViewBackgroundColor,
    marginBottom: 20,
    height: 60,
    paddingLeft: 10,
    borderRadius: BORDER_RADIUS,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: isDark ? colors.palette.black0E : colors.palette.greyE9E
  } as ViewStyle,

  BlindStructureImage: {
    width: 30,
    height: 30,
    marginRight: 10
  },

  BlindStructureText: {
    fontSize: 12,
    color: colors.inverseBlackWhiteColor,
    fontFamily: fonts.regular
  } as TextStyle,

  Icon: {
    width: 40
  } as ViewStyle,

  IconBack: {
    height: 16,
    width: 16,
    alignItems: 'center',
    justifyContent: 'center',
    alignContent: 'center',
    transform: [{ rotate: '180deg' }]
  } as ViewStyle,

  IconBackHitSlop: {
    top: 10,
    bottom: 10,
    left: 10,
    right: 10
  } as Insets,

  InfoIcon: {
    width: 12,
    height: 12,
    marginLeft: 4
  },

  ToolTipContainer: {
    position: 'absolute'
  },

  ToolTipContentContainer: {
    borderRadius: 12,
    backgroundColor: colors.tooltipColor,
    zIndex: 99,
    padding: 12,
    justifyContent: 'center',
    alignContent: 'center',
    alignItems: 'center',
    paddingTop: ARROW_SIZE
  },

  ToolTipContent: {
    width: '100%',
    alignSelf: 'flex-start'
  },

  ToolTipTextType: {
    fontSize: 12,
    color: colors.palette.white,
    fontFamily: fonts.regular
  },
  ToolTipTextValue: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: colors.palette.white
  },

  ToolTipArrow: {
    top: ARROW_SIZE / 2,
    left: 12,
    height: ARROW_SIZE,
    width: ARROW_SIZE,
    backgroundColor: colors.tooltipColor,
    borderLeftColor: colors.palette.transparent,
    borderRightColor: colors.palette.transparent,
    borderBottomColor: colors.palette.white,
    transform: [{ rotate: '45deg' }]
  },

  DealBadgeContainer: {
    height: 20,
    alignItems: 'flex-start',
    position: 'absolute'
  } as ViewStyle,

  DealBadgeImage: {
    height: 14,
    width: 14
  } as ImageStyle,

  DealBadgeText: {
    marginLeft: 7,
    fontSize: 11,
    textAlign: 'center',
    color: colors.palette.white
  } as TextStyle,

  DealBadgeTooltipContainer: {
    backgroundColor: colors.palette.white,
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 2
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 4.5,
    padding: 6
  } as ViewStyle,

  DealBadgeTooltipText: {
    fontSize: 11,
    lineHeight: 16,
    textAlign: 'left',
    color: colors.palette.white,
    fontFamily: fonts.medium
  } as TextStyle,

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
    fontFamily: fonts.regular
  } as TextStyle,

  TopMargin: {
    marginTop: 5
  } as ViewStyle,

  RedText: {
    color: colors.palette.red104
  } as TextStyle
})
