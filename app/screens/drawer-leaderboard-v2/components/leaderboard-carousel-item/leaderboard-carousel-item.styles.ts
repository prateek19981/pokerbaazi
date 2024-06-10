import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    borderRadius: 8,
    borderWidth: 1.2,
    borderColor: colors.palette.greenD81,
    backgroundColor: colors.palette.white,
    marginHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    maxHeight: 160
  },
  LeftContainer: {
    padding: 22,
    paddingHorizontal: 16,
    maxWidth: '70%'
  },
  Amount: {
    fontSize: 26,
    fontFamily: fonts.bold,
    color: colors.palette.greenB1F,
  },
  Title: {
    fontSize: 14,
    fontFamily: fonts.semibold,
    color: colors.palette.grey646,
  },
  TimePeriod: {
    marginTop: 4,
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.grey999,
  },
  Description: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.grey999,
    marginTop: 12,
  },
  PromotionImage: {
    width: '100%',
    height: '90%',
  },
  PromotionImageUpcoming: {
    width: '100%',
    height: '68%',
    marginBottom: 4,
  },
  UpcomingTag: {
    backgroundColor: colors.palette.greenD81,
    borderTopLeftRadius: 6,
    borderBottomRightRadius: 8,
    position: 'absolute',
    top: 0,
    height: 17,
    width: 71,
    justifyContent: 'center',
    alignItems: 'center'
  },
  UpcomingText: {
    fontSize: 10,
    color: colors.palette.greenB1F,
    fontFamily: fonts.bold
  },
  RightContainer: {
    alignItems: 'center',
    paddingRight: 22,
    width: '40%',
    height: '100%',
  },
  KnowMore: {
    borderRadius: 7,
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: colors.palette.greenB1F
  },
  KnowMoreText: {
    fontSize: 10,
    color: colors.palette.white
  }
})
