import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Background: {
    height: 127,
    width: 277,
    overflow: 'hidden',
  } as ViewStyle,

  MainContainer: {
    flexDirection: 'row',
    height: '100%',
  } as ViewStyle,

  NotchGap: {
    width: 14,
  } as ViewStyle,

  ContentContainer: {
    width: 277 - 14,
    justifyContent: 'space-between',
  } as ViewStyle,

  TimerContainer: {
    paddingTop: 4,
  } as ViewStyle,

  Timer: {
    fontSize: 12,
    color: colors.palette.redF27,
    fontFamily: fonts.medium,
    alignSelf: 'center'
  } as TextStyle,

  CrossIcon: {
    position: 'absolute',
    right: 8,
    top: 22,
    zIndex: 1
  } as ViewStyle,

  TitleContainer: {
    paddingHorizontal: 16,
    marginVertical: 4
  } as ViewStyle,

  Title: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    letterSpacing: 0.24
  } as TextStyle,

  ProgressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginTop: -4,
  } as ViewStyle,

  ProgressTextStyle: {
    marginTop: 6,
    fontSize: 12,
    fontFamily: fonts.medium,
    marginLeft: 20,
    color: colors.palette.white
  } as TextStyle,

  BottomContainer: {
    height: 32,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.palette.black111,
    paddingHorizontal: 16,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    margin: 2,
    marginTop: 5
  } as ViewStyle,

  RewardText: {
    fontSize: 12,
    letterSpacing: 0.018,
    color: colors.palette.greyD3D,
    marginLeft: 5
  } as TextStyle,

  Amount: {
    fontSize: 14,
    fontFamily: fonts.bold,
    color: colors.palette.redF27,
    marginLeft: 5,
    letterSpacing: 0.021
  } as TextStyle,

  Shimmer: {
    width: 74,
    height: 16,
    alignSelf: 'center',
    borderTopRightRadius: 8,
    borderTopLeftRadius: 8
  } as ViewStyle,
})
