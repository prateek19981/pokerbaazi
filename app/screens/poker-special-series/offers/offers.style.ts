import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

const MAIN_BANNER_WIDTH_ASPECT_RATIO = 375 / 150
const MAIN_BANNER_WIDTH = Device.screenWidth
const MAIN_BANNER_HEIGHT = MAIN_BANNER_WIDTH / MAIN_BANNER_WIDTH_ASPECT_RATIO

export const styles = StyleSheet.create({

  Container: {
    flex: 1,
    backgroundColor: colors.palette.greyF2,
  } as ViewStyle,

  ScreenHeader: {
    backgroundColor: colors.palette.transparent,
    opacity: 1,
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1000,
  } as ViewStyle,

  MainBanner: {
    resizeMode: 'contain',
    height: MAIN_BANNER_HEIGHT,
    width: MAIN_BANNER_WIDTH,
    marginBottom: 20
  } as ImageStyle,

  FlatListContentContainer: {
    flexGrow: 1,
    paddingBottom: 70
  } as ViewStyle,

  ItemContainer: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingBottom: 20,
  } as ViewStyle,

  SecondCardContainer: {
    flexDirection: 'column',
    marginLeft: 6,
    backgroundColor: colors.palette.white,
    borderRadius: 8,
    paddingVertical: 15,
  } as ViewStyle,

  RegistrationTextContainer: {
    position: 'absolute',
    right: 0,
    top: 0,
    borderBottomLeftRadius: 8,
    borderTopRightRadius: 8,
    borderBottomRightRadius: 0,
    paddingHorizontal: 10,
    paddingVertical: 4,
    width: 100,
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: colors.palette.blue04
  } as ViewStyle,

  ContainerItemsSecondFlexStart: {
    alignItems: 'center',
  } as ViewStyle,

  CouponCode: {
    alignItems: 'center',
    flexDirection: 'row',
  } as ViewStyle,

  BonusDetail: {
    flex: 1,
    marginTop: 15,
    flexDirection: 'row',
    alignSelf: 'center',
  } as ViewStyle,

  BonusDetailText: {
    fontSize: 12,
    color: colors.palette.greyFC,
    alignSelf: 'flex-start',
    justifyContent: 'flex-start',
    fontFamily: fonts.regular
  } as TextStyle,

  RowContainerCentered: {
    flexDirection: 'row',
  } as ViewStyle,

  TextHeadline: {
    lineHeight: 20,
    alignSelf: 'center',
    fontSize: 14,
    color: colors.palette.black4E,
    fontFamily: fonts.regular,
  } as TextStyle,

  TextMinion: {
    fontSize: 14,
    lineHeight: 17,
    color: colors.palette.black00,
    fontFamily: fonts.medium,
  } as TextStyle,

  CardHeader: {
    flex: 1,
    backgroundColor: colors.palette.greyED,
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 10,
    borderBottomEndRadius: 8,
    borderBottomStartRadius: 8,
  } as ViewStyle,

  FirstItemOfRowIcon: {
    position: 'absolute',
  },

  TextHead: {
    textAlign: 'center',
    color: colors.palette.grey83,
    fontSize: 10,
    lineHeight: 15,
    fontFamily: fonts.regular,
  } as TextStyle,

  Line: {
    marginBottom: 20,
    height: 1,
    backgroundColor: colors.palette.black27,
    opacity: 0.6,
  } as ViewStyle,

  TextCaption: {
    fontSize: 12,
    color: colors.palette.grey9D,
    fontFamily: fonts.regular,
  } as TextStyle,

  EmptyList: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  DropDownContainer: {
    marginLeft: 22,
    borderRadius: 4,
    backgroundColor: colors.palette.white,
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 4.5,
    zIndex: 3,
  } as ViewStyle,

  DropDownContentContainer: {
    flexGrow: 1,
    flexDirection: 'row'
  } as ViewStyle,

  DropDownItem1: {
    flexGrow: 1,
    justifyContent: 'space-between',
  } as ViewStyle,

  DropDownItem3: {
    flexGrow: 1,
    justifyContent: 'space-between',
    marginLeft: 10,
  } as ViewStyle,

  DropDownText1: {
    fontSize: 8,
    fontFamily: fonts.regular,
    color: colors.palette.grey83,
  } as TextStyle,

  DropDownText2: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.palette.black38,
  } as TextStyle,

  ApplyButtonText: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 17,
    fontFamily: fonts.medium,
  } as TextStyle,

  ApplyButton: {
    padding: 5,
    height: 30,
    width: 86,
    marginRight: 7,
    borderWidth: 1,
    borderRadius: 4,
  } as ViewStyle,

  NoDataText: {
    flex: 1,
    padding: 10,
    alignItems: 'center'
  } as ViewStyle,

  DisableStyle: {
    borderColor: colors.palette.green5F
  } as ViewStyle,

  DisableText: {
    color: colors.palette.green5F
  } as TextStyle,

  DescriptionBox: {
    flex: 1,
    marginRight: 10,
    paddingLeft: 14,
  } as ViewStyle,

  ButtonView: {
    alignItems: 'flex-end'
  } as ViewStyle,

  CouponCodeContainer: {
    alignItems: 'flex-start',
    marginLeft: 14
  } as ViewStyle,

  CouponIcon: {
    width: 15,
    height: 15,
    marginRight: 3,
    tintColor: colors.palette.black
  } as ImageStyle,

  FeaturedText: {
    fontSize: 12,
    color: colors.palette.white,
  },

  InfoIcon: {
    marginLeft: 6
  }
})
