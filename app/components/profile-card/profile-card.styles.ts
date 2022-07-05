import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

const AVATAR_IMAGE_SIZE = 56
const BORDER_RADIUS = 16

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  ProfileContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
    paddingVertical: 20,
    paddingHorizontal: 20,
    borderRadius: BORDER_RADIUS,
    backgroundColor: colors.cardViewBackgroundColor,
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.1,
    shadowRadius: BORDER_RADIUS,
    elevation: 14,
  } as ViewStyle,

  ProfileAvatarInformationContainer: {
    flexDirection: 'row',
  } as ViewStyle,

  ProfileAvatarContainer: {

  } as ViewStyle,

  AvatarImage: {
    width: AVATAR_IMAGE_SIZE,
    height: AVATAR_IMAGE_SIZE,
  },

  ProfileInformationContainer: {
    flex: 1,
    marginLeft: 10,
    flexDirection: 'column',
    justifyContent: 'center',
  } as ViewStyle,

  UserNickName: {
    fontSize: 18,
    fontFamily: fonts.regular,
    color: colors.inverseBlackWhiteColor,
  } as TextStyle,

  UserNickNameHelper: {
    marginTop: 4,
    fontSize: 11,
    color: colors.cardViewSecondaryLabelColor,
    paddingRight: 20,

  } as TextStyle,

  ProfileArrowContainer: {
    justifyContent: 'center',
  } as ViewStyle,
})
