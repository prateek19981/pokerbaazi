import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  AlignSelf: {
    alignSelf: 'flex-end',
  },

  Wrapper: {
    flex: 1,
    backgroundColor: colors.palette.green22,
  } as ViewStyle,

  Container: {
    flex: 1,
    height: '100%',
    width: '100%',
    margin: 0,
    backgroundColor: colors.screenBackgroundColorLow,
    zIndex: 3,
  } as ViewStyle,

  HeaderCenter: {
    justifyContent: 'center'
  } as ViewStyle,

  HeaderContainer: {
    backgroundColor: colors.headerColor,
  } as ViewStyle,

  ContentContainer: {
    height: '100%',
    backgroundColor: isDark ? colors.palette.black42 : colors.palette.white,
  } as ViewStyle,

  ModalWrapper: {
    flex: 1,
  } as ViewStyle,

  ModalCustom: {
    backgroundColor: colors.palette.transparent,
    zIndex: 3,
  } as ViewStyle,

  TablesTextContainer: {
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  Gradient: {
    height: 20,
    zIndex: 100,
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  } as ViewStyle,

  FlatListStyle: {} as ViewStyle,

  FooterContainer: {
    height: Device.isIphoneX ? 100 : 80,
  } as ViewStyle,

  FlatListContentContainer: {
    paddingBottom: 0,
  } as ViewStyle,

  FlatListContainerHeight: {
    height: '100%',
  } as ViewStyle,

  EmptyList: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  TextCaption: {
    fontSize: 12,
    color: colors.palette.grey9D,
    fontFamily: fonts.regular,
    marginHorizontal: 15,
    textAlign: 'center',
  } as TextStyle,

  CloseHandleContainer: {
    backgroundColor: colors.palette.grey9D,
    height: 4,
    width: 32,
    borderRadius: 5,
    alignSelf: 'center',
  } as ViewStyle,

  // ------- Header Styles --------- //
  GameVariantBadge: {
    minWidth: 64,
    height: 20,
    position: 'absolute',
    left: 30,
    top: -8,
    borderRadius: 2,
    overflow: 'hidden',
  } as ViewStyle,

  ModalHeaderContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 23,
    marginHorizontal: 35,
    height: 55,
  } as ViewStyle,

  ModalHeaderContainerNewGame: {
    marginTop: 10,
    marginBottom: 10,
  } as ViewStyle,

  GameVariantGradient: {
    position: 'absolute',
    width: 'auto',
    height: 'auto',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  } as ViewStyle,

  ModalHeaderContent: {
    justifyContent: 'center',
  } as ViewStyle,

  ModalHeaderContentValues: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  } as ViewStyle,

  GameVariantContent: {
    color: colors.palette.white,
    fontSize: 10,
    fontFamily: fonts.medium,
    lineHeight: 19,
    textAlign: 'center',
  } as TextStyle,

  Content1: {
    flex: 1,
    justifyContent: 'center',
  } as ViewStyle,

  Content2: {
    flex: 1,
    justifyContent: 'center',
  } as ViewStyle,

  Content3: {
    flex: 1,
    justifyContent: 'center',
    marginLeft: 16,
  } as ViewStyle,

  ContentIcon: {
    width: 14,
    height: 14,
  } as ImageStyle,

  ContentIconSvg: {
    right: 2,
    width: 14,
    height: 14,
  } as ImageStyle,

  ContentIconSvgRow: {
    right: 5,
    top: 1,
    width: 16,
    height: 16,
  } as ImageStyle,

  ContentValue: {
    fontSize: 16,
    fontFamily: fonts.medium,
    marginLeft: 4,
    color: isDark ? colors.inverseBlackWhiteColor : colors.palette.black27,
  } as TextStyle,

  ContentText: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.palette.grey9E,
    marginLeft: 3,
  } as TextStyle,
  TitleText: {
    fontSize: 16,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    paddingLeft: 4,
  } as TextStyle,
  ItemLeftHeaderContainer: {
    height: 55,
  } as ViewStyle,

  RightComponent: {
    fontSize: 14,
    color: colors.palette.white,
    fontFamily: fonts.regular,
  },

  CenterComponent: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    alignContent: 'center',
  } as ViewStyle,

  CenterComponentText: {
    fontSize: 16,
    lineHeight: 20,
    color: colors.palette.white,
    fontFamily: fonts.regular,
  } as TextStyle,

  RITBadge: {
    width: 46,
    height: 20,
    marginLeft: 8,
    paddingVertical: 1,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: isDark ? colors.palette.black46 : colors.palette.greyCC,
    backgroundColor: isDark ? colors.palette.black27 : colors.palette.whiteEA,
  } as ViewStyle,

  ItemCenterHeaderContainer: {
    height: 45,
  } as ViewStyle,

  // -------- Filter buttons Styles ----------//

  FilterButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    height: 65,
  } as ViewStyle,

  ButtonContainer: {
    justifyContent: 'center',
    marginHorizontal: 4,
  } as ViewStyle,

  ButtonBackground: {
    borderRadius: 7,
    overflow: 'hidden',
    backgroundColor: colors.filtersButtonBackgroundColor,
  } as ViewStyle,

  ButtonBackgroundChecked: {
    backgroundColor: colors.filterActiveBorderColor,
  } as ViewStyle,

  ButtonBorder: {
    borderWidth: 1,
    borderRadius: 6.35,
    borderColor: colors.filterInactiveBorderColor,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 7,
  } as ViewStyle,

  ButtonBorderChecked: {
    borderColor: colors.filterActiveBorderColor,
  } as ViewStyle,

  TableButtonTitle: {
    fontFamily: fonts.regular,
    color: colors.filterInactiveTextColor,
    lineHeight: 22,
    fontSize: 12,
    marginVertical: 2,
  } as TextStyle,

  ButtonTitleChecked: {
    color: colors.filterActiveTextColor,
  } as TextStyle,

  IconContainer: {
    width: 16,
  } as ViewStyle,

  TableRoundButton: {
    marginLeft: 3,
  },

  // ---------- FlatList Styles ---------//

  FlatListContainer: {
    flex: 1,
    paddingBottom: 4,
  } as ViewStyle,

  ListHeaderComponent: {
    height: 5,
    // borderBottomWidth: 3,
    // borderColor: colors.palette.greyA2,
  } as ViewStyle,

  // ---------- FlatListCard Styles -------- //

  CardContainerWrapper: {
    // borderTopWidth: 0.5,
    marginHorizontal: 8,
    marginVertical: 6,
    backgroundColor: colors.cardViewBackgroundColor,
    borderRadius: 12,
  } as ViewStyle,

  CardContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    height: 65,
  } as ViewStyle,

  TableContentIcon: {
    alignSelf: 'center',
    marginTop: 7,
  } as ImageStyle,

  TableDetailsContainer: {
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '19%',
  } as ViewStyle,

  BottomTableDetailsContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 99,
    elevation: 99,
  } as ViewStyle,

  MinBuyinContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  MinBuyinIcon: {
    marginRight: 4,
  } as ImageStyle,

  TableDetails: {
    fontSize: 16,
    lineHeight: 19,
    marginTop: 5,
    marginBottom: 4,
    fontFamily: fonts.regular,
    color: colors.cardViewSectionHeaderValueColor,
  } as TextStyle,

  TableDetailsValues: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.palette.grey9D,
  } as TextStyle,

  TableDetailsValuesRit: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.palette.grey9D,
    marginTop: 2,
    width: 60,
    textAlign: 'center',
  } as TextStyle,

  TableDetailsValuesMiddle: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.palette.grey9D,
    marginTop: -2,
  } as TextStyle,

  HitSlop: {
    top: 20,
    bottom: 20,
    left: 50,
    right: 50,
  } as ViewStyle,

  StraddleText: {
    textAlign: 'center',
    fontSize: 16,
  } as TextStyle,

  ListContainer: {
    paddingTop: 5,
    backgroundColor: colors.screenBackgroundColorLow,
    flex: 1,
  } as ViewStyle,

  LowerStrip: {
    height: 3,
    width: 7,
    backgroundColor: colors.palette.red0F,
    position: 'absolute',
    bottom: -1,
    left: 0.25,
    transform: [{ rotate: '13deg' }],
  } as ViewStyle,

  TurboContainer: {
    position: 'absolute',
    top: -6,
    left: 2,
  } as ViewStyle,

  TurboBackgroundImg: {
    position: 'absolute',
    top: 15,
    right: 0,
    width: 24,
    height: 36,
    opacity: 0.2,
  } as ImageStyle,

})
