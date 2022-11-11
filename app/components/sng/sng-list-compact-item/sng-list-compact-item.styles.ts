import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  IconPosition: {
    paddingBottom: 22,
  } as ViewStyle,

  ContentIconPosition: {
    top: 0
  } as ViewStyle,

  Container: {
    flex: 1,
  } as ViewStyle,

  CenterSpacedRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  Footer: {
    backgroundColor: isDark ? colors.palette.black11 : colors.palette.blue2SK,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    height: 30,
    paddingHorizontal: 9
  } as ViewStyle,

  FooterInfoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  } as ViewStyle,

  UserInfoContainer: {
    flex: 1,
    paddingHorizontal: 14,
    paddingTop: 12,
    borderRadius: 8,
    // flexDirection: 'row',
    // justifyContent: 'space-between',
    // alignItems: 'center',
    // paddingVertical: 12,
    // overflow: 'visible',
    // paddingRight: 15,
    // borderWidth: 1
  } as ViewStyle,

  Flex: {
    flex: 1,
  } as ViewStyle,

  FirstPrizeContainer: {
    minWidth: '40%'
  } as ViewStyle,

  ShadowWrapper: {
    marginHorizontal: 16,
    marginVertical: 8,
    height: 130,
    width: 200,
    backgroundColor: colors.cardViewBackgroundColor,
    marginBottom: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: isDark ? colors.palette.black0E : colors.palette.greyE9E,
  } as ViewStyle,

  ContentPadding: {
    paddingHorizontal: 16,
  } as ViewStyle,

  ContentPosition: {
    justifyContent: 'space-between',
  } as ViewStyle,

  ContentLineHeight: {
    lineHeight: 16,
  } as ViewStyle,

  IconRowWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  IconRowWrapperEntry: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.palette.green04,
    borderRadius: 4,
    width: 54,
    height: 20,
    justifyContent: 'center',
  } as ViewStyle,

  TopMargin: {
    marginTop: 5
  } as ViewStyle,

  TicketIconPaddings: {
    top: -1,
    left: -4,
  } as ViewStyle,

  ArrowWrapper: {
    justifyContent: 'center',
  } as ViewStyle,

  ArrowPosition: {
    top: 2,
    bottom: 5,
    left: 5,
    right: 5,
  },

  RibbonLower: {
    height: 5,
    width: 6,
    backgroundColor: colors.palette.black20,
    position: 'absolute',
    bottom: 11,
    left: 9,
    transform: [{ rotate: '13deg' }],
  } as ViewStyle,

  RibbonUpper: {
    height: 34,
    width: 84
  } as ViewStyle,

  GameTypeBadge: {
    zIndex: 9,
    backgroundColor: colors.palette.redA80,
    height: 16,
    width: 60,
    justifyContent: 'center',
    borderRadius: 2
  } as ViewStyle,

  GameTypeBadgeText: {
    textAlign: 'center',
    color: colors.palette.white,
    fontSize: 10,
    fontFamily: fonts.medium,
    textTransform: 'uppercase'
  } as TextStyle,

  FeaturedText: {
    lineHeight: 8,
    marginLeft: 25,
    color: colors.palette.greyF2,
    fontSize: 8,
    fontFamily: fonts.medium,
  } as TextStyle,

  Ribbon: {
    position: 'absolute',
    top: 11,
    left: -8,
  } as ViewStyle,

  MainContent: {
    width: '60%'
  } as ViewStyle,

  ContentHeader: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.black27,
    width: '130%'
  } as ViewStyle,

  ContentContainer: {
    // width: '100%',
    // flexDirection: 'row',
    // justifyContent: 'space-between',
    // borderWidth: 1
  } as ViewStyle,

  BuyInContainer: {
    // borderWidth: 1,
    alignItems: 'flex-end'
  } as ViewStyle,

  BuyIn: {
    marginRight: 8
  } as ViewStyle,

  RibbonIcon: {
    width: 34,
    height: 34,
    marginHorizontal: 16,
  } as ImageStyle,

  NPSIcon: {
    width: 12,
    height: 12,
    marginRight: 3,
    alignSelf: 'center'
  } as ImageStyle,

  TournamentName: {
    flexDirection: 'row',
  } as ViewStyle,

  ProgressContainer: {
    flex: 1,
    justifyContent: 'center'
  } as ViewStyle,

  ContentIcon: {
    opacity: 0.9,
    width: 20,
    height: 20,
  } as ViewStyle,

  TicketAlignment: {
    marginTop: -3,
    marginLeft: 5,
    marginRight: 5
  } as ViewStyle,

  PlayerIcon: {
    width: 14,
    height: 14,
    marginRight: 4
  } as ViewStyle,

  SpeedIcon: {
    width: 14,
    height: 14,
    marginRight: 0
  } as ViewStyle,

  CashIcon: {
    width: 16,
    height: 16,
  } as ViewStyle,

  ContentValue: {
    fontSize: 18,
    fontFamily: fonts.medium,
    color: colors.inverseBlackWhiteColor,
    marginTop: -2,
    marginLeft: 3
  } as TextStyle,

  FooterValueText: {
    fontSize: 11,
    fontFamily: fonts.regular,
    color: isDark ? colors.inverseBlackWhiteColor : colors.palette.greyD4D,
  } as TextStyle,

  ToolTipText: {
    fontSize: 11,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  } as TextStyle,

  ContentText: {
    fontSize: 13,
    fontFamily: fonts.regular,
    color: colors.palette.grey50,
  } as TextStyle,

  EntryTitle: {
    color: isDark ? colors.inverseBlackWhiteColor : colors.palette.grey79,
    fontSize: 11,
    lineHeight: 16,
    fontFamily: fonts.regular,
    maxWidth: Device.screenWidth - 100
  } as TextStyle,

  RedText: {
    color: isDark ? colors.inverseBlackWhiteColor : colors.palette.red104
  } as TextStyle,

  BuyInValue: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 14,
    marginLeft: 3
  } as TextStyle,

  BuyInTicketValue: {
    color: isDark ? colors.inverseBlackWhiteColor : colors.palette.blackF3F,
    fontFamily: fonts.regular,
    fontSize: 12,
    marginLeft: 3
  } as TextStyle,

  CurrentDate: {
    color: colors.palette.grey70,
    fontSize: 10,
    paddingLeft: 30,
  } as ViewStyle,

  CurrentTimeGradient: {
    marginLeft: 25,
  } as ViewStyle,

  CurrentTime: {
    color: colors.palette.black24,
    fontSize: 16,
    fontFamily: fonts.regular,
    lineHeight: 20,
    textAlign: 'center',
  } as TextStyle,

  RegistrationTextContainer: {
    borderTopLeftRadius: 8,
    borderBottomRightRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
    width: 111,
    flexDirection: 'row',
    justifyContent: 'space-around',
  } as ViewStyle,

  RegistrationText: {
    fontSize: 14,
    color: colors.palette.white,
  } as TextStyle,

  Arrow: {
    borderColor: colors.palette.white,
    borderTopWidth: 0,
    borderRightWidth: 1,
    borderBottomWidth: 1,
    borderLeftWidth: 0,
    padding: 3,
    transform: [{ rotate: '-45deg' }],
  } as TextStyle,

  ToolTipContainer: {
    display: 'none',
    position: 'absolute',
    top: 17,
    left: -5,
    width: 130,
    borderRadius: 5,
    justifyContent: 'flex-end',
    backgroundColor: colors.palette.black,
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
    zIndex: 999,
  },

  ToolTipContent: {
    width: '100%',
    alignSelf: 'flex-start',
  },

  ToolTipArrow: {
    display: 'none',
    position: 'relative',
    top: 10,
    left: 9,
    borderLeftWidth: 7,
    borderRightWidth: 7,
    borderBottomWidth: 7,
    borderLeftColor: colors.palette.transparent,
    borderRightColor: colors.palette.transparent,
    borderBottomColor: colors.palette.black,
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.10,
    shadowRadius: 1.84,
    // elevation: 4.5,
  },

  Row: {
    flexDirection: 'row'
  } as ViewStyle,

  CenterRow: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle
})
