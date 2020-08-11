import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '../../../../theme'

export const styles = StyleSheet.create({
  TimeContainer: {
    borderRadius: 6,
    marginBottom: 20,
    padding: 20,
    backgroundColor: colors.palette.white,

    // shadowColor: colors.palette.shadowColor,
    // shadowOffset: {
    //   width: 0,
    //   height: 2,
    // },
    // shadowOpacity: 0.25,
    // shadowRadius: 3.84,
    // elevation: 4.5,
  } as ViewStyle,

  TimeContentContainer: {
    alignItems: 'center',
  } as ViewStyle,

  TimeTitle: {
    color: colors.palette.grey4F,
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
    color: colors.palette.grey9D,
    fontFamily: fonts.regular,
  } as TextStyle,

  TextParagraph: {
    fontSize: 14,
    color: colors.palette.black,
    fontFamily: fonts.regular,
  } as TextStyle,

  MainContainer: {
    flex: 1,
  } as ViewStyle,

  ContentContainer: {
    padding: 20,
  } as ViewStyle,

  IconStyle: {
    width: 16,
    height: 16,
    marginRight: 5,
  } as ImageStyle,

  FirstCardContainer: {
    flexDirection: 'row',
    backgroundColor: colors.palette.white,
    borderRadius: 6,
    marginBottom: 20,
    padding: 20,

    // shadowColor: colors.palette.shadowColor,
    // shadowOffset: {
    //   width: 0,
    //   height: 2,
    // },
    // shadowOpacity: 0.25,
    // shadowRadius: 3.84,
    // elevation: 4.5,
  } as ViewStyle,

  SecondCardContainer: {
    backgroundColor: colors.palette.white,
    borderRadius: 6,
    marginBottom: 20,
    padding: 20,

    // shadowColor: colors.palette.shadowColor,
    // shadowOffset: {
    //   width: 0,
    //   height: 2,
    // },
    // shadowOpacity: 0.25,
    // shadowRadius: 3.84,
    // elevation: 4.5,
  } as ViewStyle,

  TextHeadline: {
    fontSize: 16,
    color: colors.palette.black27,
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
    width: 40,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  BreakInContainer: {
    margin: 20,
    alignItems: 'center',
  } as ViewStyle,

  InsertView: {
    width: 40,
    alignItems: 'center',
  } as ViewStyle,

  ArrowForwardIconStyle: {
    width: 24,
    height: 24,
    color: colors.palette.grey70,
  },

  LargeIcon: {
    width: 24,
    height: 24,
  },

  LinkText: {
    fontSize: 12,
    color: colors.palette.grey50,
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
})
