import { HEADER_HEIGHT, PSL_HOME_BANNER_HEIGHT, PSL_HOME_TAB_INNER_HEIGHT, PSL_HOME_TAB_OUTER_HEIGHT } from '@constants'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
export const carousalWidth = Device.windowWidth - 70
export const topOffset = PSL_HOME_TAB_OUTER_HEIGHT + HEADER_HEIGHT + PSL_HOME_TAB_INNER_HEIGHT
export const styles = StyleSheet.create({
  ContentContainer: {
    paddingTop: PSL_HOME_BANNER_HEIGHT + PSL_HOME_TAB_OUTER_HEIGHT + PSL_HOME_TAB_INNER_HEIGHT
  } as ViewStyle,

  Container: {
    backgroundColor: colors.palette.blueEFF6
  },
  BackButton: {
    height: 60,
    borderRadius: 20,
    zIndex: 1,
    position: 'absolute',
    top: Device.statusBarHeight,
    left: 20,
    alignItems: 'center',
    justifyContent: 'center'
  },
  HeaderView: {
    width: '100%',
    justifyContent: 'center'
  },
  InnerContainer: {
    margin: 20
  },
  Description: {
    fontSize: 16,
    color: colors.palette.gray,
    textAlign: 'justify'
  },

  ScrollContainer: {
    paddingBottom: 120,
    height: 1200
  } as ViewStyle,

  ScrollStyle: {
    backgroundColor: colors.palette.white,
    zIndex: 99,
    marginTop: 80
  } as ViewStyle,

  WidgetContainer: {
    padding: 16,
    paddingTop: 8,
    marginHorizontal: -16,
    marginTop: -12,
    marginBottom: 16,
    backgroundColor: colors.palette.white
  } as ViewStyle,

  TimeLineWrap: {
    paddingVertical: 12,
    justifyContent: 'center',
    paddingHorizontal: 16
  } as ViewStyle,

  OverViewContainer: {
    backgroundColor: colors.palette.blueEFF6,
    gap: 24
  } as ViewStyle,

  //TabItem
  TabWrap: {
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 26,
    paddingBottom: 16,
    paddingHorizontal: 16,
    backgroundColor: colors.palette.white
  } as ViewStyle,

  TabItem: {
    height: 32,
    padding: 8,
    alignItems: 'center',
    borderRadius: 8,
    borderColor: colors.palette.grayDA,
    borderWidth: 0.5
  } as ViewStyle,

  TabItemSelected: {
    borderColor: colors.palette.blue04,
    borderWidth: 0.5
  } as ViewStyle,

  TabText: {
    color: colors.palette.grey7C,
    fontSize: 12,
    lineHeight: 16,
    fontFamily: fonts.regular,
    textAlign: 'center',
    paddingHorizontal: 8
  } as TextStyle,

  TabTextSelected: {
    color: colors.palette.blue04,
    fontFamily: fonts.medium
  } as TextStyle,

  // Qualifire
  EmptyListWrap: {
    flex: 1,
    gap: 4,
    justifyContent: 'center',
    alignItems: 'center',
    flexGrow: 1,
    marginTop: PSL_HOME_BANNER_HEIGHT * 0.4
  } as ViewStyle,

  EmptyListImage: {
    width: 55,
    height: 84
  } as ImageStyle,

  EmptyTextTitle: {
    fontFamily: fonts.semibold,
    fontSize: 14,
    lineHeight: 16,
    textAlign: 'center',
    color: colors.palette.black
  } as TextStyle,

  EmptyTextSubTitle: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 16,
    textAlign: 'center',
    color: colors.palette.grey7C
  } as TextStyle,

  GradientWrap: {
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    borderWidth: 0.5,
    borderBottomWidth: 0,
    borderColor: colors.palette.white32
  } as ViewStyle,

  QualifierHeadContainer: {
    gap: 5
  } as ViewStyle,

  QualifierHeadingText: {
    fontFamily: fonts.semibold,
    fontSize: 14,
    lineHeight: 16,
    color: colors.palette.black
  } as TextStyle,

  QualifierDescriptionText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 16,
    color: colors.palette.grey7C
  } as TextStyle,

  // Qualifier
  QualifierContainer: {
    paddingHorizontal: 16,
    flexDirection: 'column',
    gap: 12,
    flexGrow: 1,
    paddingBottom: topOffset + Math.max(Device.insetBottom, 34)
  } as ViewStyle,

  QualifierListContainer: {
    paddingTop: topOffset
  } as ViewStyle,

  QualifierItemWrap: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.palette.grayDA,
    overflow: 'hidden'
  } as ViewStyle,

  QualifierItemTimeContainer: {
    flexDirection: 'row',
    paddingHorizontal: 11,
    paddingVertical: 4
  } as ViewStyle,

  QualifierItemTimeBgView: {
    backgroundColor: colors.palette.blueF4
  } as ViewStyle,

  QualifierItemTimeContainerSpace: {
    height: 4
  } as ViewStyle,

  QualifierItemTimePrefix: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 24,
    color: colors.palette.grey5B5,
    marginRight: 2
  } as TextStyle,

  QualifierItemTimeText: {
    fontFamily: fonts.semibold,
    fontSize: 12,
    lineHeight: 24
  } as TextStyle,

  QualifierItemTimeLabel: {
    fontFamily: fonts.semibold,
    fontSize: 10,
    lineHeight: 24
  } as TextStyle,

  QualifierItemBg: {
    borderRadius: 12
  } as ImageStyle,

  QualifierItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 12,
    paddingBottom: 8
  } as ViewStyle,

  QualifierItemTextWrap: {
    flexDirection: 'column',
    justifyContent: 'center',
    gap: 8
  } as ViewStyle,

  QualifierItemTitle: {
    fontFamily: fonts.semibold,
    fontSize: 14,
    lineHeight: 16,
    color: colors.palette.black
  } as TextStyle,

  QualifierTextDisabled: {
    color: colors.palette.grey9D
  } as TextStyle,

  QualifierItemSubTitle: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 16,
    color: colors.palette.grey9D
  } as TextStyle,

  QualifierBadge: {
    paddingHorizontal: 4,
    height: 20,
    borderRadius: 24,
    alignSelf: 'center'
  } as ViewStyle,

  QualifierBadgeLabel: {
    fontSize: 12,
    fontFamily: fonts.medium,
    lineHeight: 16,
    textTransform: 'capitalize'
  } as TextStyle,

  //Aution

  AutionContainer: {
    paddingTop: topOffset,
    paddingHorizontal: 16,
    paddingBottom: Device.insetBottom
  } as ViewStyle,

  AutionHeadWrap: {
    padding: 12,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: colors.palette.greyDA,
    borderWidth: 1
  } as ViewStyle,

  Flex: {
    flex: 1
  } as ViewStyle,

  AuctionHeaderImage: {
    width: 72,
    height: 72,
    marginRight: 8
  } as ImageStyle,

  AuctionTeamTitle: {
    fontFamily: fonts.semibold,
    fontSize: 14,
    lineHeight: 16,
    textAlign: 'center',
    color: colors.palette.black,
    marginTop: 20,
    marginBottom: 13,
    alignSelf: 'flex-start'
  } as TextStyle,

  AuctionItemContainer: {
    flex: 1,
    flexWrap: 'wrap',
    flexDirection: 'row',
    gap: 16,
    marginBottom: 20
  } as ViewStyle,

  AuctionItemWrap: {
    borderRadius: 20,
    flexBasis: '47%',
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.palette.grayF6
  },

  AuctionItemBg: {
    borderRadius: 20
  } as ImageStyle,

  AuctionItemBgView: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 156,
    borderRadius: 20
  } as ImageStyle,

  LockImageWrap: {
    alignItems: 'center'
  } as ViewStyle,

  TeamImage: {
    height: 88,
    width: 88,
    justifyContent: 'center',
    alignItems: 'center'
  } as ImageStyle,

  LockImageBg: {
    height: 48,
    width: 48,
    backgroundColor: colors.palette.white,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center'
  } as ImageStyle,

  LockImage: {
    height: 24,
    width: 24
  } as ImageStyle,

  //About
  AboutWrap: {
    paddingTop: 16,
    paddingHorizontal: 16
  } as ViewStyle,

  AboutSecondaryWrap: {
    paddingTop: 24,
    paddingHorizontal: 16,
    backgroundColor: colors.palette.white
  } as ViewStyle,

  AboutTitle: {
    fontFamily: fonts.semibold,
    fontSize: 16,
    lineHeight: 24,
    color: colors.palette.black212
  } as TextStyle,

  AboutDesc: {
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 18,
    marginTop: 4,
    color: colors.palette.gre7A7
  } as TextStyle,

  WhyTitleSpace: {
    marginTop: 12
  } as TextStyle,

  DisclaimerTitle: {
    fontFamily: fonts.semibold,
    fontSize: 12,
    lineHeight: 16,
    color: colors.palette.black212
  } as TextStyle,

  Disclaimer: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 16,
    color: colors.palette.grey7C,
    marginVertical: 4,
    marginBottom: Device.insetBottom + 16
  } as TextStyle,

  AboutUspContainer: {
    marginTop: 4,
    marginBottom: 24
  } as ViewStyle,

  AboutUspTile: {
    padding: 12,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.palette.white
  } as ViewStyle,

  AboutUspSecondaryTile: {
    padding: 12,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.palette.blueEFF6
  } as ViewStyle,

  AboutUspImage: {
    height: 56,
    width: 56,
    borderRadius: 12,
    overflow: 'hidden'
  } as ImageStyle,

  AboutUspTitleContent: {
    flex: 1,
    marginLeft: 16
  } as ViewStyle,

  AboutUspTitle: {
    fontSize: 14,
    lineHeight: 17,
    fontFamily: fonts.semibold,
    color: colors.palette.black212
  } as TextStyle,

  AboutUspDesc: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.gre7A7,
    lineHeight: 15,
    marginTop: 4
  } as TextStyle,

  AboutUspDivider: {
    height: 12
  } as ViewStyle,

  AboutWhyTile: {
    flexDirection: 'row',
    marginTop: 12
  } as ViewStyle,

  AboutWhyPointer: {
    height: 6,
    width: 6,
    borderRadius: 4,
    backgroundColor: colors.palette.black212,
    marginRight: 8,
    top: 7
  } as ViewStyle,

  AboutWhyPointerTitle: {
    fontFamily: fonts.bold,
    fontSize: 14,
    lineHeight: 21,
    color: colors.palette.grey7C
  } as TextStyle,

  AboutWhyPointerText: {
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 18,
    color: colors.palette.grey7C
  } as TextStyle
})
