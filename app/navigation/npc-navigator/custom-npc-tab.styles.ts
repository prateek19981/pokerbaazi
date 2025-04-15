import { createStyleSheet, fonts } from '@theme'

export const makeStyles = createStyleSheet((colors) => ({
  CustomTabBarContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    paddingVertical: 8,
    backgroundColor: colors.palette.black00
  },
  TabItem: {
    paddingVertical: 8,
    paddingHorizontal: '10%',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent'
  },
  TabItemActive: {
    borderBottomColor: colors.palette.yellowF1
  },
  TabText: {
    color: colors.palette.greyD3D,
    fontFamily: fonts.regular,
    fontSize: 14
  },
  TabTextActive: {
    color: colors.palette.gold7F,
    fontFamily: fonts.semibold
  }
}))
