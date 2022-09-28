import { StyleSheet } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  PersonalisedTileContainer: {
    height: 56,
    borderRadius: 8,
    margin: 5,
    marginLeft: 22,
  },
  PersonalisedTileBackground: {
    flexDirection: 'row',
    height: 56,
    alignContent: 'space-between',
  },
  RightArrowIcon: {
    marginLeft: 12,
    height: 18,
    width: 20,
    marginTop: 10,
  },
  TargetIcon: {
    height: 55,
    width: 70,
  },
  TargetIconContainer: {
    height: 56,
    width: 56,
    marginTop: 5,
  },
  HeaderText: {
    marginLeft: 5,
    paddingBottom: 5,
    marginTop: 10,
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 12,
  },
  DescriptionText: {
    marginLeft: 5,
    color: colors.palette.whiteEA,
    fontFamily: fonts.regular,
    fontSize: 11,
  },
})
