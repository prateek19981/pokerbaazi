import { Dimensions, ImageStyle, Platform, StyleSheet, TextStyle, View, ViewStyle } from 'react-native'
// import { safeAreaInsetsBottom, safeAreaInsetsTop, TABLE_BASE, tableDimensions } from '../../adjuster'
import { colors } from "../../../app/theme"
import React from 'react'
import { fonts } from '../../../app/theme'

const absolute = { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 }
const screen = Dimensions.get('window')

export const tableStatsModalStyles = StyleSheet.create({
  Wrapper: {
    justifyContent: 'flex-end',
    margin: 0,
  },
  BgContainer: {
    backgroundColor: colors.palette.black_e6,
    borderColor: colors.palette.black_1a,
    height: screen.height,
    width: '80%',
    left: '20%',
    justifyContent: 'space-between'
  },
  HeaderContainer: {
    // flex: 1,
    flexDirection: 'row',
    marginVertical: 20,
    justifyContent: 'center'
  },
  topButtonIcon: {
    height: 20, // * tableDimensions.ratio,
    width: 20, // * tableDimensions.ratio,
    marginRight: 5
  },
  HeaderText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 16,
    textAlign: 'center'
  },
  AntiBankingTimeContainer:{
    marginVertical: 10,
    marginLeft: 10
  },
  AntiBankingTimeText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 10,
    lineHeight: 12
  },
  ListHeaderContainer: {
    backgroundColor: colors.palette.black_46,
    flexDirection: 'row',
    paddingHorizontal: 10,
    justifyContent: 'flex-start'
  },
  ListHeaderTextLeft: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 16,
    textAlign: 'left',
    marginLeft: 5
  },
  ListHeaderTextRight: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 16,
    textAlign: 'center',
    marginLeft: 5
  },
  ContentListItem: {
    flexDirection: 'row',
    marginHorizontal: 10,
    justifyContent: 'space-between'
  } as ViewStyle,
  ContentListItemText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 14,
    textAlign: 'left',
    marginLeft: 5
    // alignSelf: 'center'
  },
  ContentTextForMe: {
    color: colors.palette.yellow_85,
  },
  ContentListCenterItemText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 14,
    textAlign: 'center',
    // alignSelf: 'center'
  },
  ContentListRightItemText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 14,
    textAlign: 'center',
    // alignSelf: 'center'
  },
  PieChartDiscriptionText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 11,
  },
  HandsPlayedText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 14,
  },
  StatsContainer: {
    height: screen.height / 2
  },
  gauge: {
    position: 'absolute',
    width: 68,
    height: 68,
    alignItems: 'center',
    justifyContent: 'center',
  },
  gaugeText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 19,
  },
})
