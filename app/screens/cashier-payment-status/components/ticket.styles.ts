import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device/index'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  TicketContainer: {
    backgroundColor: colors.palette.white,
    borderRadius: 8,
    shadowColor: colors.palette.shadowColor,
    shadowOpacity: 0.3,
    shadowRadius: 2,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    elevation: 5,
    marginRight: 15,
  } as ViewStyle,
  Rectangle: {
    height: 65,
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    position: 'relative'
  } as ViewStyle,
  IconContainer: {
    flex: 3,
  } as ViewStyle,
  RightContainer: {
    flex: 6,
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
  leftCircle: {
    height: 20,
    width: 15,
    backgroundColor: colors.palette.white,
    borderTopRightRadius: 10,
    borderBottomRightRadius: 10,
    position: 'absolute',
    top: 22,
    left: -26,
  },
  rightCircle: {
    height: 20,
    width: 15,
    backgroundColor: colors.palette.white,
    borderTopLeftRadius: 10,
    borderBottomLeftRadius: 10,
    position: 'absolute',
    top: 22,
    right: -27
  },
  TournamentName: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.palette.grey21,
    marginBottom: 9,
  } as TextStyle,
  TournamentDate: {
    fontFamily: fonts.regular,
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
  RightIconContainer: {
    flex: 1,
    alignItems: 'flex-end'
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
