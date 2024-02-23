import { Device } from '@baazi-games/rn-utils-device'
import { colors, fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  ContentContainer: {
    paddingBottom: 140,
  } as ViewStyle,

  PointsText: {
    fontSize: 15,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    textAlign: 'center',
    marginVertical: 5,
  },
  PointsContainer: {
    flexDirection: 'row',
    marginHorizontal: 8,
    marginVertical: 8,
  },

  LeftContainer: {
    flex: 1,
    borderRadius: 8,
    borderColor: colors.palette.purpleD3F,
    borderWidth: 0.6,
    backgroundColor: colors.modalHeaderBackgroundColor,
    overflow: 'hidden'
  },

  Points: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
    marginVertical: 6,
  },

  Divider: {
    height: 0.6,
    marginHorizontal: 3,
    backgroundColor: colors.palette.purpleD3F
  },

  Rows: {
    flexDirection: 'row',
  },

  Flex: {
    flex: 1,
    borderColor: colors.palette.purpleD3F,
    borderLeftWidth: 0.6
  },

  RowTitle: {
    backgroundColor: colors.palette.blue131,
    paddingLeft: 8,
    paddingVertical: 6,
    color: colors.palette.white,
    fontSize: 14,
    fontFamily: fonts.medium,
  } as TextStyle,

  MiddleRow: {
    borderRadius: 9,
    borderColor: colors.palette.purpleD3F,
    borderWidth: 0.6,
    backgroundColor: colors.modalHeaderBackgroundColor,
    overflow: 'hidden',
  },
  BottomRow: {
    marginTop: 8,
    borderRadius: 8,
    borderColor: colors.palette.purpleD3F,
    borderWidth: 0.6,
    backgroundColor: colors.modalHeaderBackgroundColor,
    overflow: 'hidden',
  },
  RightContainer: {
    flex: 1,
    borderRadius: 10,
    marginLeft: 8,
  },
  PairText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  },
  PointText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.yellow955,
  },
  Card: {
    backgroundColor: colors.modalHeaderBackgroundColor,
    paddingHorizontal: 10,
    marginHorizontal: 8,
    marginVertical: 5,
    borderRadius: 10,
    borderColor: colors.palette.purpleD3F,
    borderWidth: 0.6,
  },
  Container: {
    marginTop: 5,
    marginBottom: 16,
    paddingTop: 4,
    alignItems: 'flex-start',
  },
  Title: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: colors.palette.yellow955,
  },
  Description: {
    fontSize: 13,
    lineHeight: 20,
    fontFamily: fonts.regular,
    color: colors.palette.greyBDB,
    marginVertical: 10,
  },
  DescriptiveImg: {
    marginTop: 8,
    width: '100%',
    height: Device.screenWidth / 2,
  },
})
