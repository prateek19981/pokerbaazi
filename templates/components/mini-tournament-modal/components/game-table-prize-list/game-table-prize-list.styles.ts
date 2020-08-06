import { TextStyle, ViewStyle, ImageStyle, StyleSheet } from 'react-native'
import { Color } from '../../../../../app/utils/colors'
import { fonts } from '../../../../../app/theme'

export const gameTablePrizeListStyles = StyleSheet.create({
  CardWrapper: {
    borderBottomWidth: 0.5,
    borderColor: '#283B45',
  },
  CardContainer: {
    flexDirection: 'row',
    height: 40,
    backgroundColor: Color.BLACK_2D,
  } as ViewStyle,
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
    color: Color.WHITE,
  },

  MainContainer: {
    backgroundColor: Color.BLACK_2D
  }
})
