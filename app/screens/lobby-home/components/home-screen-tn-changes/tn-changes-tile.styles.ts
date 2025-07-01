import { createStyleSheet, fonts } from '@theme'
import { ImageStyle, TextStyle, ViewStyle } from 'react-native'

export const makeStyles = createStyleSheet((colors) => ({
  Container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    paddingHorizontal: 12
  } as ViewStyle,
  GradientContainer: {
    marginHorizontal: 16,
    borderRadius: 8,
    marginBottom: 16
  } as ViewStyle,
  Row: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,
  PrimaryText: {
    fontSize: 12,
    lineHeight: 15,
    color: colors.palette.white,
    fontFamily: fonts.bold
  } as TextStyle,
  Icon: { width: 16, height: 16 } as ImageStyle,
  GoldText: {
    fontSize: 12,
    color: colors.palette.yellowB5,
    fontFamily: fonts.bold
  },
  SectionMainTitle: {
    fontSize: 14,
    marginHorizontal: 10,
    fontFamily: fonts.medium,
    color: colors.palette.blue67
  } as TextStyle,
  SectionHeaderTextContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 16,
    backgroundColor: colors.palette.blueF4,
    borderRadius: 8,
    paddingVertical: 4,
    paddingHorizontal: 10
  } as ViewStyle,
  SectionHeader: {
    flex: 1,
    paddingTop: 16,
    backgroundColor: colors.palette.white
  }
}))
