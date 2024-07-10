import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

export const styles = StyleSheet.create({
  ExpiredReferralTitleAndImageContainer: {
    marginTop: 24,
    paddingTop: 24,
    borderTopRightRadius: 16,
    borderTopLeftRadius: 16,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    backgroundColor: colors.palette.greyF2,
  },

  ExpireReferralTitleContainer: {
    flex: 1,
    paddingLeft: 16,
  },
  ExpiredTitleStyle: {
    fontFamily: fonts.bold,
    fontSize: 20,
    lineHeight: 24,
    color: colors.palette.black212,
  },
  ExpiredCount: {
    fontFamily: fonts.medium,
    fontSize: 20,
    lineHeight: 24,
    color: colors.palette.black212,
  },

  FadeBackground: {
    width: Device.windowWidth,
    backgroundColor: colors.palette.greyF2,
  },

  ExpiredReffralCard: {
    marginHorizontal: 16,
    marginBottom: 16,
    borderColor: colors.palette.greyE9E,
    backgroundColor: colors.palette.white,
    borderWidth: 1,
    paddingBottom: 16,
    borderRadius: 16,
  },
  NameAndRewardValueContainer: {
    marginTop: 16,
    flexDirection: 'row',
    paddingHorizontal: 16,
    alignItems: 'center',
    alignSelf: 'stretch',
    justifyContent: 'space-between',
  },
  Name: {
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 20,
    color: colors.palette.black212,
  },
  WeeklyRewardValueFaded: {
    fontFamily: fonts.semibold,
    fontSize: 16,
    lineHeight: 24,
    color: colors.palette.grey646,
  },

  WeeklyRewardTextFaded: {
    fontFamily: fonts.regular,
    fontSize: 9,
    lineHeight: 12,
    color: colors.palette.black80,
  },

  SignupAndRewardTextContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    alignItems: 'center',
    alignSelf: 'stretch',
    justifyContent: 'space-between',
  },

  SignUpDate: {
    fontFamily: fonts.regular,
    fontSize: 9,
    lineHeight: 12,
    color: colors.palette.grey90,
  },

  BannerContainer: {
    backgroundColor: colors.palette.blue04,
    borderRadius: 16,
    paddingLeft: 16,
    marginHorizontal: 16,
    marginTop: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    overflow: 'hidden',
  },
  TextContainer: {
    marginVertical: 16,
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  MainText: {
    marginBottom: 4,
    color: colors.palette.white,
    fontFamily: fonts.bold,
    fontSize: 20,
    lineHeight: 24,
  },
  SubText: {
    marginBottom: 16,
    color: colors.palette.greyD3D,
    fontFamily: fonts.regular,
    fontSize: 11,
    lineHeight: 13,
  },
  ButtonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.palette.white,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 4,
  },
  IconContainer: {
    backgroundColor: colors.palette.blue04,
    borderRadius: 10,
    height: 16,
    width: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  ButtonText: {
    color: colors.palette.blue04,
    fontFamily: fonts.semibold,
    fontSize: 12,
    marginLeft: 4,
    lineHeight: 24,
  },
  Image: {
    width: Device.windowWidth * 0.57,
    height: Device.windowWidth * 0.23,
    position: 'absolute',
    right: 0,
    bottom: 0
  },
})
