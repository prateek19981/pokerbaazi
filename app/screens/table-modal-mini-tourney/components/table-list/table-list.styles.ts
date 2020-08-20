import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  CardWrapper: {
    borderBottomWidth: 0.5,
    borderColor: colors.palette.black45,
  },
  CardContainer: {
    flexDirection: 'row',
    height: 40,
    backgroundColor: colors.palette.black2D,
  },
  HeaderContainer: {
    flexDirection: 'row',
    height: 40,
    backgroundColor: colors.palette.black46,
  },
  ContentContainer: {
    flexGrow: 1,
    justifyContent: 'flex-start',
    backgroundColor: colors.palette.black2D,
    paddingBottom: 35,
  },
  TableCircle: {
    backgroundColor: colors.palette.black2A,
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
  Container: {
    flex: 1,
    backgroundColor: colors.palette.black2D,
  },
  MR5: {
    marginRight: 5,
  },
  Flex01: {
    flex: 0.1,
  },
  H30: {
    height: 30,
  },
})
