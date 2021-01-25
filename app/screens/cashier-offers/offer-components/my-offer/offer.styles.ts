import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    borderTopWidth: 10,
    borderColor: colors.palette.greyF2,
  } as ViewStyle,

  FlatListContentContainer: {
    paddingBottom: 20,
  } as ViewStyle,

  ItemContainer: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
  } as ViewStyle,

  SecondCardContainer: {
    flexDirection: 'column',
    marginLeft: 6,
    backgroundColor: colors.palette.white,
    borderRadius: 8,
    paddingVertical: 20,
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
    width: 111,
    flexDirection: 'row',
    justifyContent: 'space-around',
  } as ViewStyle,

  ContainerItemsSecondFlexStart: {
    alignItems: 'center',
  } as ViewStyle,

  CouponCode: {
    // flex: 1,
    // marginLeft: 14,
    alignItems: 'center',
    flexDirection: 'row',
  } as ViewStyle,

  BonusDetail: {
    flex: 1,
    marginTop: 18,
    flexDirection: 'row',
    alignSelf: 'center',
    justifyContent: 'space-between',
  } as ViewStyle,

  BonusDetailText: {
    lineHeight: 17,
    fontSize: 12,
    color: colors.palette.greyFC,
    alignSelf: 'flex-start',
    justifyContent: 'flex-start',
  } as ViewStyle,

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
  } as ViewStyle,

  DropDownContainer: {
    // alignSelf: 'flex-end',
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
    // alignItems: 'center',
    marginRight: 7,
    marginBottom: 19,
    borderWidth: 1,
    borderRadius: 4,
  } as ViewStyle,

  NoDataText: {
    flex: 1,
    padding: 10,
    // justifyContent: 'center',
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
    marginRight: 5,
    paddingLeft: 14
  } as ViewStyle,

  ButtonView: {
    flex: 1,
    alignItems: 'flex-end'
  } as ViewStyle,

  CouponCodeContainer: {
    alignItems: 'flex-start',
    marginLeft: 14
  } as ViewStyle
})
