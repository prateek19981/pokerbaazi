import { Dimensions, ImageStyle, Platform, StyleSheet, TextStyle, View, ViewStyle } from 'react-native'
import { color } from '../../../../theme'
import { safeAreaInsetsBottom, safeAreaInsetsTop, TABLE_BASE, tableDimensions } from '../../adjuster'
import { Color } from '../../../../utils/colors'
import React from 'react'

const absolute = { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 }
const screen = Dimensions.get('window')

export const tableStatsModalStyles = StyleSheet.create({
  Wrapper: {
    justifyContent: 'flex-end',
    margin: 0,
  },
  BgContainer: {
    backgroundColor: '#11242EE6',
    borderColor: '#13181A',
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
    height: 20 * tableDimensions.ratio,
    width: 20 * tableDimensions.ratio,
    marginRight: 5
  },
  HeaderText: {
    color: Color.WHITE,
    fontFamily: 'FiraSans-Regular',
    fontSize: 16,
    textAlign: 'center'
  },
  AntiBankingTimeContainer:{
    marginVertical: 10,
    marginLeft: 10
  },
  AntiBankingTimeText: {
    color: Color.WHITE,
    fontFamily: 'FiraSans-Regular',
    fontSize: 10,
    lineHeight: 12
  },
  ListHeaderContainer: {
    backgroundColor: '#163646',
    flexDirection: 'row',
    paddingHorizontal: 10,
    justifyContent: 'flex-start'
  },
  ListHeaderTextLeft: {
    color: Color.WHITE,
    fontFamily: 'FiraSans-Regular',
    fontSize: 16,
    textAlign: 'left',
    marginLeft: 5
  },
  ListHeaderTextRight: {
    color: Color.WHITE,
    fontFamily: 'FiraSans-Regular',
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
    color: Color.WHITE,
    fontFamily: 'FiraSans-Regular',
    fontSize: 12,
    lineHeight: 14,
    textAlign: 'left',
    marginLeft: 5
    // alignSelf: 'center'
  },
  ContentTextForMe: {
    color: '#FDD885',
  },
  ContentListCenterItemText: {
    color: Color.WHITE,
    fontFamily: 'FiraSans-Regular',
    fontSize: 12,
    lineHeight: 14,
    textAlign: 'center',
    // alignSelf: 'center'
  },
  ContentListRightItemText: {
    color: Color.WHITE,
    fontFamily: 'FiraSans-Regular',
    fontSize: 12,
    lineHeight: 14,
    textAlign: 'center',
    // alignSelf: 'center'
  },
  PieChartDiscriptionText: {
    color: Color.WHITE,
    fontFamily: 'FiraSans-Regular',
    fontSize: 11,
  },
  HandsPlayedText: {
    color: Color.WHITE,
    fontFamily: 'FiraSans-Regular',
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
    color: Color.WHITE,
    fontFamily: 'FiraSans-Regular',
    fontSize: 19,
  },
})
