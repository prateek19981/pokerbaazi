import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Card: {
    borderRadius: 16,
    marginHorizontal: 16,
    backgroundColor: colors.palette.yellow008
  } as ViewStyle,

  CardHeader: {
    height: 32,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16
  } as ViewStyle,

  RoundDateContainer: {
    flexDirection: 'row'
  } as ViewStyle,

  RoundNumber: {
    color: colors.palette.orange,
    fontSize: 12,
    fontFamily: fonts.regular,
    lineHeight: 16
  } as TextStyle,

  Date: {
    marginLeft: 4,
    color: colors.palette.grayBE,
    fontSize: 12,
    fontFamily: fonts.medium,
    lineHeight: 16
  } as TextStyle,

  EventStatusContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  EventCompleteIcon: {
    width: 16,
    height: 16
  } as ImageStyle,

  EventStatus: {
    color: colors.palette.blue4A,
    marginLeft: 2,
    fontFamily: fonts.regular,
    fontSize: 10,
    lineHeight: 12,
    textTransform: 'uppercase'
  } as TextStyle,

  CardRoundDetails: {
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: colors.palette.yellow016,
    backgroundColor: colors.palette.black15,
    borderRadius: 16
  } as ViewStyle,

  CardTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
    marginRight: 16
  } as ViewStyle,

  CardTitle: {
    fontSize: 16,
    fontFamily: fonts.semibold,
    color: colors.palette.greyD3D,
    lineHeight: 24,
    marginRight: 4
  } as TextStyle,

  InfoIcon: {
    marginTop: 2
  } as ImageStyle,

  AnimatedTopContainer: {
    height: 76,
    marginBottom: 16
  } as ViewStyle,

  AnimatedContainer: {
    height: 64,
    borderRadius: 12,
    borderWidth: 0.5,
    borderColor: colors.palette.yellow24,
    overflow: 'hidden',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginTop: 12
  } as ViewStyle,

  StartingStackContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  NpsStaringStackIcon: {
    marginRight: 8,
    width: 32,
    height: 32
  } as ImageStyle,

  NpsBlindsUpIcon: {
    marginRight: 8,
    width: 32,
    height: 32
  } as ImageStyle,

  BlindsUpContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  BlindsUpValue: {
    fontSize: 16,
    fontFamily: fonts.bold,
    color: colors.palette.greyD3D
  } as TextStyle,

  BlindsUpTitle: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.grey909
  } as TextStyle,

  StartingStackValue: {
    fontSize: 16,
    fontFamily: fonts.bold,
    color: colors.palette.greyD3D
  } as TextStyle,

  StartingStackTitle: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.grey909
  } as TextStyle,

  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10
  },

  ToggleBtnTopContainer: {
    alignItems: 'center'
  } as ViewStyle,

  ToggleBtnInnerContainer: {
    width: 132,
    height: 24
  } as ViewStyle,

  ToggleBtnContainer: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row'
  } as ImageStyle,

  ToggleBtn: {
    fontSize: 10,
    fontFamily: fonts.medium,
    lineHeight: 12,
    color: colors.palette.greyD3D,
    marginRight: 4
  } as TextStyle,

  ChillImageContainer: {
    width: 125,
    height: 56,
    position: 'absolute',
    right: 0
  } as ImageStyle,

  ChillImage: {
    width: '100%',
    height: '100%'
  } as ImageStyle
})
