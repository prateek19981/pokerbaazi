import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  ListHeader: {
    flexDirection: 'row',
    height: 30,
    backgroundColor: colors.palette.black46,
  },
  RankHeader: {
    flex: 0.2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  NameHeader: {
    flex: 0.55,
    paddingLeft: 10,
    justifyContent: 'center',
  },
  ChipHeader: {
    flex: 0.25,
    justifyContent: 'center',
    alignItems: 'center',
    paddingRight: 10,
  },
  HeaderText: {
    fontSize: 11,
    fontFamily: fonts.regular,
    lineHeight: 13,
    color: colors.palette.white,
  },
  RankBountyHeader: {
    flex: 0.2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  NameBountyHeader: {
    flex: 0.4,
    paddingLeft: 10,
    justifyContent: 'center',
  },
  ChipBountyHeader: {
    flex: 0.25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  BountyHeader: {
    flex: 0.2,
    justifyContent: 'center',
    alignItems: 'center',
    paddingRight: 10,
  },
  ListContainer: {
    flex: 1,
    backgroundColor: colors.palette.black2F,
  },
  ListText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    lineHeight: 14,
    color: colors.palette.white,
  },
  SubContainer: {
    flexDirection: 'row',
    height: 40,
    borderBottomWidth: 0.5,
    borderBottomColor: colors.palette.black45,
    backgroundColor: colors.palette.black2F,
  },
  TACenter: {
    textAlign: 'center',
  },
  PL15: {
    paddingLeft: 15,
  },
  PB35: {
    paddingBottom: 35,
  },
})
