import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

const width = Device.screenWidth

export const styles = StyleSheet.create({

  Container: {
    flex: 1,
    backgroundColor: colors.palette.greyF2,
  },

  LeaderboardInfoSection: {
    paddingVertical: 16,
    alignContent: 'center',
    borderBottomWidth: 0.5,
    borderColor: colors.palette.grey
  } as ViewStyle,

  LeaderboardInfoText: {
    textAlign: 'center',
    fontSize: 12,
    lineHeight: 17,
    color: colors.palette.grey70
  } as TextStyle,

  LeaderboardUpdateText: {
    textAlign: 'center',
    fontSize: 10,
    lineHeight: 15,
    color: colors.palette.black5F
  } as TextStyle,

  SelectLeaderboard: {
    textAlign: 'center',
    fontSize: 12,
    lineHeight: 17,
    fontFamily: fonts.medium,
    color: colors.palette.blue04,
    marginTop: 13
  } as TextStyle,

  ListHeaderConatiner: {
    flex: 1,
    marginBottom: 15
  } as ViewStyle,

  LinearGradientContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
  } as ViewStyle,

  LinearGradientContentContainer: {
    flexDirection: 'row',
  } as ViewStyle,

  FistItemRowContent: {
    flex: 0.4,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  SecondItemRowContent: {
    flex: 1,
    alignItems: 'center',
    marginRight: 30,
    // marginLeft: 30,
    marginLeft: 10,
    justifyContent: 'center'
  } as ViewStyle,

  ThirdItemRowContent: {
    flex: 0.5,
    marginRight: 30,
    // marginLeft: 10,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  FourthItemRowContent: {
    minWidth: '20%',
    alignItems: 'center',
    paddingEnd: 2,
    justifyContent: 'flex-start',
    flexDirection: 'row',
    overflow: 'hidden'
  },

  LinearGradientText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 14,
  } as TextStyle,

  PrizeIcon: {
    width: 16,
    height: 16,
    marginRight: 5,
  },

  floatView: {
    height: 56,
    borderRadius: 6,
    alignSelf: 'center',
  } as ViewStyle,

  ModalIcon: {
    alignItems: 'center',
    position: 'absolute',
    right: 0,
    left: 0,
    zIndex: 1
  } as ViewStyle,

  ModalInfoContainer: {
    marginTop: 38,
    backgroundColor: colors.palette.white,
    marginHorizontal: 16,
    borderRadius: 16
  } as ViewStyle,

  ModalInfoInnerConatiner: {
    marginTop: 50,
    marginBottom: 30,
    marginHorizontal: 24,
    minHeight: Device.verticalScale(100),
    justifyContent: 'space-between'
  } as ViewStyle,

  ModalHeading: {
    fontFamily: fonts.medium,
    color: colors.palette.black00,
    fontSize: 18,
    lineHeight: 21,
    marginBottom: 12,
    textAlign: 'center'
  } as TextStyle,

  ModalFD: {
    flexDirection: 'row'
  },

  ButtonContainer: {
    marginTop: 24,
    height: 41,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    backgroundColor: colors.palette.blue04
  } as ViewStyle,

  OkText: {
    fontFamily: fonts.regular,
    color: colors.palette.white,
    fontSize: 16,
  } as TextStyle,

  infoTextView: {
    marginTop: 16,
    width: 268
  } as ViewStyle,

  ModalLabel: {
    fontSize: 12,
    lineHeight: 17,
    color: colors.palette.greyB3,
    fontFamily: fonts.regular,
    textAlign: 'left'
  } as TextStyle,

  ModalValue: {
    fontSize: 15,
    lineHeight: 21,
    color: colors.palette.greyFC,
    fontFamily: fonts.regular,
    textAlign: 'left'
  } as TextStyle,

  IosPickerContainer: {
    backgroundColor: colors.palette.white,
    position: 'absolute',
    bottom: 0,
    width: '100%'
  } as ViewStyle,

  IosPickerHeaderContainer: {
    backgroundColor: colors.palette.whiteF8,
    height: 44,
    justifyContent: 'space-between',
    padding: 9,
    flexDirection: 'row',
  } as ViewStyle,

  PickerType: {
    fontSize: 15,
    color: colors.palette.grey8B,
    paddingLeft: 11,
  } as TextStyle,

  DoneButton: {
    fontSize: 15,
    color: colors.palette.blueAFF
  } as TextStyle,

  DatePickerContainer: {
    padding: 15,
    paddingBottom: 0
  } as ViewStyle,

  DatePickerModalStyle: {
    justifyContent: 'center'
  } as ViewStyle,

  ErrorMessageImageSize: {
    height: 72,
    width: 72
  } as ViewStyle

})
