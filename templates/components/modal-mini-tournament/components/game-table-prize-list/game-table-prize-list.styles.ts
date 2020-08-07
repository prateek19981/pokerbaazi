import { TextStyle, ViewStyle, ImageStyle, StyleSheet } from 'react-native'
import { colors, fonts } from '../../../../../app/theme'

export const gameTablePrizeListStyles = StyleSheet.create({
  CardWrapper: {
    borderBottomWidth: 0.5,
    borderColor: colors.palette.black_45,
  },
  CardContainer: {
    flexDirection: 'row',
    height: 40,
    backgroundColor: colors.palette.black_2d,
  } as ViewStyle,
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

  TablesTextContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },

  TableDetailsContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 0.5,
  },

  TableDetails: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  },

  MainContainer: {
    backgroundColor: colors.palette.black_2d
  }
})
