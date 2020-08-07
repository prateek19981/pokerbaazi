import { TextStyle, ViewStyle, ImageStyle, StyleSheet } from 'react-native'
import { colors, fonts } from '../../../../../app/theme'

export const GameTableTablesListStyles = StyleSheet.create({
  CardWrapper: {
    borderBottomWidth: 0.5,
    borderColor: colors.palette.black_45,
  },
  CardContainer: {
    flexDirection: 'row',
    height: 40,
    backgroundColor: colors.palette.black_2d,
  },
  HeaderContainer: {
    flexDirection: 'row',
    height: 40,
    backgroundColor: colors.palette.black_46,
  },
  Wrapper: {
    flexGrow: 1,
    justifyContent: 'center',
    backgroundColor: colors.palette.black_2d,
    paddingBottom: 35
  },
  TableCircle: {
    backgroundColor: colors.palette.black_2a,
    borderRadius: 15,
    height: 18,
    width: 38,
    justifyContent: 'center',
    alignItems: 'center',
  },
  TablesTextContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },

  TableContentIcon: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  TableDetailsContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 0.3,
  },

  TableDetails: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  },

  TableDetailsValues: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  },

  Arrow: {
    color: colors.palette.white,
    borderTopWidth: 0,
    borderRightWidth: 1,
    borderBottomWidth: 1,
    borderLeftWidth: 0,
    padding: 3,
    transform: [{ rotate: '-45deg' }],
    borderBottomColor: colors.palette.white,
    borderRightColor: colors.palette.white,
  },

  MainContainer: {
    backgroundColor: colors.palette.black_2d
  }
})
