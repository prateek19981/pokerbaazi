import { Device } from "@baazi-games/rn-utils-device"
import { colors, fonts } from "@theme"
import { StyleSheet, TextStyle, ViewStyle } from "react-native"
export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.blue,
    alignItems: 'center',
    paddingTop: 55
  } as ViewStyle,

  TextBackground: {
    backgroundColor: colors.palette.black267,
    borderRadius: 30,
    marginTop: 20,
  },

  LoadingExperienceText: {
    fontSize: 16,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    paddingVertical: 15,
    paddingHorizontal: 45
  } as TextStyle,

  AchievementBadgeBg: {
    flexDirection: 'row',
    width: Device.screenWidth / 1.2,
    height: 130,
    marginTop: 25,
    alignItems: 'center',
  },

  ListContainer: {
    flex: 0.82,
    justifyContent: 'center',
  },

  ListingImage: {
    width: 105,
    height: 115,
    marginBottom: 40,
    marginLeft: 40,
    marginRight: 13
  },

  ListingTitle: {
    fontSize: 24,
    fontFamily: fonts.medium,
    color: colors.palette.yellowFE1,
  },

  ListingSubtitle: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.yellowFBC,
    marginTop: 3
  },

  Progress: {
    width: 0,
    height: 3,
    marginTop: 15,
    borderRadius: 4,
    backgroundColor: colors.palette.white,
    alignSelf: 'flex-start'
  }
})
