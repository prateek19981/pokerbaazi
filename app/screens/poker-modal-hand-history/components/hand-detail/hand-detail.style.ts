import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  ScrollView: {
    flex: 1,
    backgroundColor: colors.palette.black18,
  } as ViewStyle,

  ScrollContentContainer: {
    // flex: 1
  } as ViewStyle,

  Container: {
    flex: 1,
    backgroundColor: colors.palette.black18,
  } as ViewStyle,

  ItemContainer: {
    //
  } as ViewStyle,

  Center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  NoHandText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 17,
    color: colors.palette.white,
    textAlign: 'center'
  } as TextStyle,

  ItemHeader: {
    backgroundColor: colors.palette.black46,
    height: 40,
    width: '100%',
    paddingLeft: 8,
    alignItems: 'center',
    flexDirection: 'row'
  } as ViewStyle,

  HeaderItemEventContainer: {
    width: 60,
  } as ViewStyle,

  ItemInfoContainer: {
    marginBottom: 7,
  } as ViewStyle,

  cardIcon: {
    width: 23.5,
    height: 32.5,
    borderRadius: 3,
    marginRight: 2
  } as ViewStyle,

  LastCardsMargin: {
    marginLeft: 26
  } as ViewStyle,

  ThirdCardMargin: {
    marginRight: 14
  } as ViewStyle,

  ItemHeaderText: {
    fontFamily: fonts.regular,
    fontSize: 11,
    lineHeight: 16,
    color: colors.palette.white
  } as TextStyle,

  ItemText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 17,
    color: colors.palette.white
  } as TextStyle,

  InfoRowLeftBox: {
    width: 55
  } as ViewStyle,

  InfoRowRightBox: {
    flexDirection: 'row',
    // flex: 1,
    // justifyContent: 'space-between'
  } as ViewStyle,

  PlayerEventInfo: {
    flexDirection: 'row',
    width: 140
  } as ViewStyle,

  PlayerNameConatiner: {
    width: 90,
    paddingRight: 15,
  } as ViewStyle,

  EventTextContainer: {
    width: 33,
    height: 15,
    marginVertical: 2,
    backgroundColor: colors.palette.black46,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  ActionTextContainer: {
    width: 33,
    height: 15,
    backgroundColor: colors.palette.black46,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  PlayerEventSpace: {
  } as ViewStyle,

  EventText: {
    fontFamily: fonts.regular,
    fontSize: 10,
    lineHeight: 13,
    color: colors.palette.white
  } as TextStyle,

  ItemHeaderCardContainer: {
    flexDirection: 'row'
  } as ViewStyle,

  ItemInfoRow: {
    marginLeft: 12,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  } as ViewStyle
})
