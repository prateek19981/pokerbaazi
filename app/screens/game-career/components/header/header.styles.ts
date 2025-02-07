import { fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const CAREER_HEADER_HEIGHT = 63

export const makeStyles = (colors: any) => StyleSheet.create({
  HeaderContainer: {
    backgroundColor: colors.palette.blue04,
    paddingHorizontal: 16,
    height: CAREER_HEADER_HEIGHT,
    justifyContent: 'center',
    paddingTop: 17,
    paddingBottom: 12
  } as ViewStyle,

  HeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4
  } as ViewStyle,

  UserName: {
    fontFamily: fonts.medium,
    fontSize: 16,
    color: colors.palette.white
  } as TextStyle,

  PhoneNoContainer: {
    flexDirection: 'row',
  } as ViewStyle,

  PhoneNo: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.palette.white,
    marginLeft: 6
  } as TextStyle,

  LoadingDetails: {
    color: colors.palette.white,
    marginLeft: 10,
    height: 14,
    width: 14,
  } as ViewStyle,

  LocationContainer: {
    flexDirection: 'row',
  } as ViewStyle,

  Location: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.palette.white,
    marginLeft: 6
  } as TextStyle,

  PlayingStatusContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    alignContent: 'center'
  } as ViewStyle,

  PlayingStatus: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.palette.white,
    marginLeft: 6
  } as TextStyle,
})
