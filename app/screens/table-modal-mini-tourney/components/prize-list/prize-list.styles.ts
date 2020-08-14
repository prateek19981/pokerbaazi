import { TextStyle, ViewStyle, ImageStyle, StyleSheet } from 'react-native'
import { colors, fonts } from '../../../../theme'

export const styles = StyleSheet.create({
  CardWrapper: {
    borderBottomWidth: 0.5,
    borderColor: colors.palette.black45,
  },
  CardContainer: {
    flexDirection: 'row',
    height: 40,
    backgroundColor: colors.palette.black2D,
  } as ViewStyle,
  HeaderContainer: {
    flexDirection: 'row',
    height: 40,
    backgroundColor: colors.palette.black46,
  },
  ContentContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    backgroundColor: colors.palette.black2D,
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

  Container: {
    backgroundColor: colors.palette.black2D
  }
})
