import { Device } from '@baazi-games/rn-utils-device'
import { colors, fonts } from '@theme'
import { StyleSheet, ViewStyle, TextStyle } from 'react-native'

export const NPS_SCHEDULE_LIST_TRANSLATEX = Device.screenWidth / 2

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.black00,
    paddingBottom: 10
  } as ViewStyle,

  HeaderStyle: {
    backgroundColor: colors.palette.black00,
    paddingVertical: 10
  } as ViewStyle,

  Margin: {
    marginTop: 10
  },

  ScrollViewContainer: {
    flex: 1,
    marginTop: 20,
  },

  FlatList: {
    paddingBottom: 10 * Device.tableScale,
  } as ViewStyle,

  QuestionContainer: {
    paddingVertical: 16,
    paddingHorizontal: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 3,
    backgroundColor: colors.palette.blackFF
  } as ViewStyle,

  Title: {
    fontFamily: fonts.regular,
    color: colors.palette.grey909,
    fontSize: 15,
    marginLeft: 10
  },

  QuestionText: {
    marginLeft: 10,
    color: colors.palette.yellowF2C,
    fontSize: 15,
    width: (Device.screenWidth - 32) - 42,
  } as TextStyle,

  ExpandIcon: {
    marginRight: 16,
  },

  ItemContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: colors.palette.gray22,
    justifyContent: 'space-between',
    marginTop: 6,
    paddingTop: 14,
    paddingHorizontal: 15,
    borderRadius: 6,
  },

  Flex: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  Money: {
    marginTop: 6,
    marginRight: 5,
    marginLeft: -2
  },

  AnswerContainer: {
    paddingHorizontal: 20,
    marginBottom: 8,
    left: NPS_SCHEDULE_LIST_TRANSLATEX,
  } as ViewStyle,

  Name: {
    fontFamily: fonts.medium,
    color: colors.palette.greyBDB,
    fontSize: 13,
  } as TextStyle,

  BuyIn: {
    fontFamily: fonts.regular,
    color: colors.palette.greyBDB,
    fontSize: 11,
    marginTop: 7
  } as TextStyle,

  Date: {
    fontFamily: fonts.medium,
    color: colors.palette.grey2CB,
    fontSize: 13,
  } as TextStyle,

  BreakDay: {
    backgroundColor: colors.palette.grey313
  },

  PaddingBottom10: {
    paddingBottom: 10
  },

  PaddingBottom14: {
    paddingBottom: 14
  },

  width80: {
    width: '80%'
  },

  width100: {
    width: '100%'
  },

  LeftPosition: {
    left: NPS_SCHEDULE_LIST_TRANSLATEX,
  },
})
