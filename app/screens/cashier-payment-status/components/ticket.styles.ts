import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  TicketContainer: {
    marginBottom: 35,
    backgroundColor: colors.palette.white,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    shadowColor: colors.palette.shadowColor,
    shadowOpacity: 0.6,
    shadowOffset: {
      width: 0,
      height: 2,
    },
  } as ViewStyle,
  Rectangle: {
    height: 76,
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    position: 'relative'
  } as ViewStyle,
  RightContainer: {
    marginLeft: 15,
  } as ViewStyle,
  BottomPanel: {
    backgroundColor: colors.palette.green22,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,
  BottomText: {
    color: colors.palette.white,
    margin: 6,
    fontSize: 12,
    lineHeight: 16,
    fontFamily: fonts.medium
  } as TextStyle,
  leftCircle: {
    height: 20,
    width: 20,
    backgroundColor: colors.palette.white,
    borderRadius: 10,
    position: 'absolute',
    top: 30,
    left: -30,
  },
  rightCircle: {
    height: 20,
    width: 20,
    backgroundColor: colors.palette.white,
    borderRadius: 10,
    position: 'absolute',
    top: 30,
    right: -30
  },
  TournamentName: {
    fontFamily: fonts.medium,
    lineHeight: 16,
    fontSize: 14,
    color: colors.palette.grey21,
    marginBottom: 10
  } as TextStyle,
  TournamentDate: {
    fontFamily: fonts.regular,
    lineHeight: 12,
    fontSize: 10,
    color: colors.palette.black80,
    marginRight: 8
  } as TextStyle,
  TournamentTime: {
    fontFamily: fonts.regular,
    lineHeight: 16,
    fontSize: 12,
    color: colors.palette.black2E,
  },
  Date: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  Gradient: {
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  TickIcon: {
    height: 12,
    width: 12,
    marginEnd: 5,
    tintColor: colors.palette.white
  } as ImageStyle,
})
