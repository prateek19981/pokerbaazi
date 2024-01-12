import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    borderRadius: 8,
    borderWidth: 1.2,
    borderColor: colors.palette.greenD81,
    backgroundColor: colors.palette.white,
    marginHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  LeftContainer: {
    padding: 22,
  },
  Amount: {
    fontSize: 26 * Device.tableScale,
    fontFamily: fonts.bold,
    color: colors.palette.greenB1F,
  },
  Title: {
    fontSize: 14 * Device.tableScale,
    fontFamily: fonts.medium,
    color: colors.palette.grey646,
  },
  TimePeriod: {
    fontSize: 10 * Device.tableScale,
    color: colors.palette.grayBE,
  },
  Description: {
    fontSize: 10 * Device.tableScale,
    color: colors.palette.grayBE,
    marginTop: 12,
  },
  PromotionImage: {
    width: 130,
    height: 130,
  },
  PromotionImageUpcoming: {
    width: 90,
    height: 90,
  },
  UpcomingTag: {
    backgroundColor: colors.palette.greenD81,
    borderTopLeftRadius: 8,
    borderBottomRightRadius: 8,
    position: 'absolute',
    top: 0,
    height: 17,
    width: 71,
    justifyContent: 'center',
    alignItems: 'center'
  },
  UpcomingText: {
    fontSize: 10 * Device.tableScale,
    color: colors.palette.greenB1F,
    fontFamily: fonts.bold
  },
  RightContainer: {
    alignItems: 'center',
    paddingRight: 22
  },
  KnowMore: {
    borderRadius: 7,
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: colors.palette.greenB1F
  },
  KnowMoreText: {
    fontSize: 10 * Device.tableScale,
    color: colors.palette.white
  }
})
