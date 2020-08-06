import { TextStyle, ViewStyle, ImageStyle, StyleSheet } from 'react-native'
import { Color } from '../../../../../app/utils/colors'
import { fonts } from '../../../../../app/theme'

export const GameTableTablesListStyles = StyleSheet.create({
  CardWrapper: {
    borderBottomWidth: 0.5,
    borderColor: '#283B45',
  },
  CardContainer: {
    flexDirection: 'row',
    height: 40,
    backgroundColor: Color.BLACK_2D,
  },
  HeaderContainer: {
    flexDirection: 'row',
    height: 40,
    backgroundColor: Color.BLACK_16,
  },
  Wrapper: {
    flexGrow: 1,
    justifyContent: 'center',
    backgroundColor: Color.BLACK_2D,
    paddingBottom: 35
  },
  TableCircle: {
    backgroundColor: '#17512A',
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
    color: Color.WHITE,
  },

  TableDetailsValues: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: Color.WHITE,
  },

  Arrow: {
    color: Color.WHITE,
    borderTopWidth: 0,
    borderRightWidth: 1,
    borderBottomWidth: 1,
    borderLeftWidth: 0,
    padding: 3,
    transform: [{ rotate: '-45deg' }],
    borderBottomColor: Color.WHITE,
    borderRightColor: Color.WHITE,
  },

  MainContainer: {
    backgroundColor: Color.BLACK_2D
  }
})
