import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '../../../app/theme'
import device from '../../../app/utils/device'

const width = device.screenWidth

export default StyleSheet.create({
  MainContainer: {
    backgroundColor: colors.palette.white,
    flex: 1,
  } as ViewStyle,

  ActionsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: -8,
  } as ViewStyle,

  LargeIcon: {
    width: 24,
    height: 24,
  } as ImageStyle,

  IconStyle: {
    height: 32,
    width: 32,
    marginHorizontal: 8,
    justifyContent: 'center',
    alignItems: 'center',
  } as ImageStyle,

  TriangleTourneyDetailView: {
    position: 'absolute',
    top: -8,
    right: 8,
    borderWidth: 8,
    borderTopColor: colors.palette.transparent,
    borderRightColor: colors.palette.transparent,
    borderBottomColor: colors.palette.white,
    borderLeftColor: colors.palette.transparent,
  } as ViewStyle,

  DropDownParentTourneyDetailView: {
    alignSelf: 'flex-end',
    backgroundColor: colors.palette.white,
    borderRadius: 4,
    justifyContent: 'center',
    marginTop: 6,
  } as ViewStyle,

  TourneyDetailText: {
    color: colors.palette.grey_4F,
    lineHeight: 14,
    fontSize: 12,
    fontFamily: fonts.regular,
    marginHorizontal: 10,
    textAlign: 'center',
  } as TextStyle,

  HitSlop: {
    top: 4,
    bottom: 4,
    left: 4,
    right: 4,
  },

  BuyInIconStyle: {
    height: 16,
    width: 16,
    marginTop: 1,
  } as ImageStyle,

  //--------- balance-popup ----------- //

  WrapperPopup: {
    justifyContent: 'flex-end',
    margin: 0,
  } as ViewStyle,

  NudgeContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingBottom: 6,
    paddingTop: 15,
  } as ViewStyle,

  Nudge: {
    backgroundColor: colors.palette.grey_9D,
    height: 4,
    width: 32,
    borderRadius: 5,
    alignSelf: 'center',
  } as ViewStyle,

  Container: {
    height: 312,
    backgroundColor: colors.palette.white,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
  } as ViewStyle,

  Title: {
    marginTop: 39,
    color: colors.palette.black,
    fontSize: 16,
    lineHeight: 19,
    textAlign: 'center',
    fontFamily: fonts.regular,
  } as TextStyle,

  ButtonText: {
    color: colors.palette.white,
    fontSize: 16,
    lineHeight: 19,
    fontFamily: fonts.regular,
  } as TextStyle,

  Button: {
    position: 'absolute',
    right: 30,
    left: 30,
    borderRadius: 5,
    backgroundColor: colors.palette.blue_04,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',

  } as ViewStyle,

  BalanceView: {
    height: 35,
    width: 185,
    marginTop: 57,
    alignSelf: 'center',
    flexDirection: 'row',
  } as ViewStyle,

  BuyInContainer: {
    flex: 0.5,
    alignItems: 'flex-start',
  } as ViewStyle,

  BalanceContainer: {
    flex: 0.5,
    alignItems: 'flex-end',
  } as ViewStyle,

  StaticText: {
    color: colors.palette.grey_9D,
    fontFamily: fonts.regular,
    fontSize: 10,
    lineHeight: 12,
    marginLeft: 11,
  } as TextStyle,

  BuyInRow: {
    flexDirection: 'row',
  } as ViewStyle,

  BalanceRow: {
    flexDirection: 'row',
  } as ViewStyle,

  AmountText: {
    color: colors.palette.black,
    fontFamily: fonts.regular,
    fontSize: 16,
    lineHeight: 20,
    marginLeft: 4,
  } as TextStyle,


  // ------- footer -------- //

  Footer: {
    height: 76,
    paddingTop: 10,
    backgroundColor: colors.palette.white,
    shadowColor: colors.palette.shadowColor,

    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,

    elevation: 4.5,
  } as ViewStyle,

  FooterContentContainer: {
    flex: 1,
    flexDirection: 'row',
    paddingLeft: 20,
    paddingRight: 20,
  } as ViewStyle,

  SatellitesButton: {
    flex: 1,
    alignSelf: 'flex-start',
  } as ViewStyle,

  SatellitesContainer: {
    height: 35,
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  satellitesIconStyle: {
    height: 16,
    width: 16,
    marginRight: 5,
  } as ImageStyle,

  SatellitesText: {
    fontSize: 12,
    color: colors.palette.grey_9D,
    fontFamily: fonts.regular,
  } as TextStyle,

  ButtonTriggerTableContainer: {
    flex: 1,
  } as ViewStyle,

  ButtonTriggerTable: {
    alignSelf: 'stretch',
    flexDirection: 'row',
    paddingVertical: 4,
    paddingHorizontal: 4,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.red_D5,
    height: 35,
  } as ViewStyle,

  ButtonTriggerTableText: {
    fontSize: 16,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    paddingHorizontal: 0,
    paddingVertical: 0,
  } as TextStyle,

  //----------- table-row --------- //

  TableItem: {
    height: 50,
    flexDirection: 'row',
    borderBottomColor: colors.palette.grey_EB,
    borderBottomWidth: 1,
  } as ViewStyle,

  TableColumn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
  } as ViewStyle,

  TableColumnText: {
    fontSize: 14,
    fontFamily: fonts.regular,
  } as TextStyle,

  //----------- table-header --------- //

  TableHeader: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: colors.palette.grey_A2,
  } as ViewStyle,

  TableColumnWithIcon: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
  } as ViewStyle,

  TableHeaderText: {
    fontSize: 10,
    color: colors.palette.grey_71,
    fontFamily: fonts.regular,
  } as TextStyle,

  //------- modal --------- //

  ModalMainContainer: {
    justifyContent: 'flex-end',
    margin: 0,
  } as ViewStyle,

  ModalCloseButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingBottom: 6,
    paddingTop: 15,
  } as ViewStyle,

  ModalCloseHandleContainer: {
    backgroundColor: colors.palette.grey_9D,
    height: 4,
    width: 32,
    borderRadius: 5,
    alignSelf: 'center',
  } as ViewStyle,

  ModalContainer: {
    height: '82%',
    backgroundColor: colors.palette.white,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
  } as ViewStyle,

  ModalHeader: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  } as ViewStyle,

  ModalHeaderTitle: {
    fontSize: 16,
    fontFamily: fonts.medium,
    color: colors.palette.black_27,
  } as TextStyle,

  ModalErrorText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.black_27,
    alignSelf: 'center',
  } as TextStyle,

  //----- main-content ------//

  MainContentContainer: {
    flex: 1,
    backgroundColor: colors.palette.grey_F5,
  } as ViewStyle,

  ModalStyle: {
    justifyContent: 'flex-start',
  } as ViewStyle,

  TriangleTourneyDetailViewContainer: {
    position: 'absolute',
    right: -9,
  } as ViewStyle,

  DropDownParentTourneyDetailViewWithShadow: {
    alignSelf: 'flex-end',
    backgroundColor: colors.palette.white,
    borderRadius: 4,
    justifyContent: 'center',
    marginTop: 6,

    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 4.5,
  } as ViewStyle,

  //-------- navigator --------//

  NavigatorContainer: {
    flex: 1,
  } as ViewStyle,

  InitialLayout: {
    width,
    height: 100,
  },

  TabBarStyle: {
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 4.5,
  },

  IndicatorStyle: {
    height: 3,
    width: 52,
    backgroundColor: colors.palette.blue_04,
    marginHorizontal: (width / 4 - 52) / 2,
  },

  LabelStyle: {
    fontSize: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },

  NavigatorIconStyle: {
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
})
