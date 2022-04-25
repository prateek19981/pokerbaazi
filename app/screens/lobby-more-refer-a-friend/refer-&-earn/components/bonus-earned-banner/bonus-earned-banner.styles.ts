import { StyleSheet } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors, isDark) => StyleSheet.create({
  MoreFriendsBanner: {
    height: 150,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    borderRadius: 5,
    overflow: 'hidden',
  },

  BannerImage: {
    width: '42%',
    height: 125,
    marginRight: 15,
    marginTop: 25,
  },

  MoreFriendsText: {
    fontFamily: fonts.medium,
    fontSize: 16,
    color: isDark ? colors.palette.white : colors.palette.black110,
  },

  JourneySectionBlock: {
    marginTop: 15,
    marginBottom: 4,
    flexDirection: 'row',
    alignItems: 'center',
  },

  JourneySectionText: {
    fontSize: 13,
    fontFamily: fonts.regular,
    color: colors.palette.gray8C,
  },

  JourneySectionAmount: {
    fontFamily: fonts.medium,
    fontSize: 16,
    marginLeft: 4,
    color: isDark ? colors.palette.white : colors.palette.black00
  },

  MoneyImage: {
    width: 16,
    height: 16,
    marginTop: Device.isAndroid ? 2 : 0,
  },

  BannerSubHeading: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.gray8C,
    marginTop: 6,
  },
  InfoIconContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  },

  InfoIcon: {
    marginLeft: 5
  }

})
