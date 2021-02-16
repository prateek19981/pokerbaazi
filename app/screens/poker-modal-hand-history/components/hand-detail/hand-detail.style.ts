import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  ScrollView: {
    flex: 1,
    backgroundColor: colors.palette.black18,
  } as ViewStyle,

  Center: {
    height: Device.windowHeight / 2 + 80,
    justifyContent: 'center',
    alignItems: 'center',
    display: 'none'
  } as ViewStyle,

  NoHandText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 17,
    color: colors.palette.white,
    textAlign: 'center',
  } as TextStyle,

  ItemHeader: {
    backgroundColor: colors.palette.black46,
    height: 40,
    width: '100%',
    paddingLeft: 8,
    alignItems: 'center',
    flexDirection: 'row'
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
    color: colors.palette.white,
    width: 60
  } as TextStyle,

  ItemText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 17,
    color: colors.palette.white,
    width: 90,
    paddingRight: 15,
  } as TextStyle,

  InfoRowRightBox: {
    flexDirection: 'row',
  } as ViewStyle,

  PlayerEventInfo: {
    flexDirection: 'row',
    width: 140
  } as ViewStyle,

  PlayerNameConatiner: {
    width: 90,
    paddingRight: 15,
  } as ViewStyle,

  EventText: {
    fontFamily: fonts.regular,
    fontSize: 10,
    lineHeight: 15,
    color: colors.palette.white,
    width: 33,
    height: 15,
    marginVertical: 2,
    backgroundColor: colors.palette.black46,
    textAlign: 'center',
    marginRight: 22,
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
