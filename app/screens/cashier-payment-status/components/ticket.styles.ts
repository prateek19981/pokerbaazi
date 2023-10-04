import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  TicketContainer: {
    marginRight: 15,
    paddingVertical: 8,
    paddingHorizontal: 5,
    borderRadius: 8
  } as ViewStyle,

  Rectangle: {
    height: 65,
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    position: 'relative'
  } as ViewStyle,

  IconContainer: {
    marginRight: 10
  } as ViewStyle,

  RightContainer: {
    flex: 1,
    paddingLeft: 10
  } as ViewStyle,

  BottomPanel: {
    display: 'none',
    backgroundColor: colors.palette.green22,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomRightRadius: 8,
    borderBottomLeftRadius: 8
  } as ViewStyle,

  BottomText: {
    color: colors.palette.white,
    margin: 6,
    fontSize: 12,
    lineHeight: 16,
    fontFamily: fonts.medium
  } as TextStyle,

  TournamentName: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: isDark ? colors.palette.white : colors.palette.black212,
    marginBottom: 6,
  } as TextStyle,

  TournamentDate: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: isDark ? colors.palette.greyD3D : colors.palette.black80,
    marginRight: 8
  } as TextStyle,

  TournamentTime: {
    fontFamily: fonts.regular,
    lineHeight: 16,
    fontSize: 12,
    color: isDark ? colors.palette.white : colors.palette.black2E,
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
