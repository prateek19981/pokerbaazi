import { StyleSheet } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors, isDark) => StyleSheet.create({
  InviteBannerImage: {
    width: '42%',
    height: 135,
    marginRight: 15,
    marginTop: 16,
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

  InviteBanner: {
    height: 150,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
    overflow: 'hidden',
  },

  InviteFriendsSubText: {
    fontSize: 12,
    color: colors.palette.gray8C,
    marginTop: 6,
    fontFamily: fonts.regular,
  },

  GroupIcon: {
    marginTop: Device.isAndroid ? 2 : 0,
  },
})
