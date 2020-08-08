import { Dimensions, ImageStyle, Platform, StyleSheet, TextStyle, View, ViewStyle } from 'react-native'
import { colors, fonts } from '../../../app/theme'
import React from 'react'

const screen = Dimensions.get('window')

export const modalGameTableStatsStyles = StyleSheet.create({
  Wrapper: {
    justifyContent: 'flex-end',
    margin: 0,
  },
  BgContainer: {
    backgroundColor: colors.palette.blue_112,
    borderColor: colors.palette.black_13,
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
    height: 20, //  * tableDimensions.ratio,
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
    width: 68*2,
    height: 68*2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  gaugeText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 19,
  },
})
