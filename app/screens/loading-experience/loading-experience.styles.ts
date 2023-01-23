import { Device } from "@baazi-games/rn-utils-device"
import { colors, fonts } from "@theme"
import { StyleSheet, TextStyle, ViewStyle } from "react-native"
export const styles = StyleSheet.create({
  Container: {
    flex: 1,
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
    width: Device.screenWidth / 1.15,
    height: 130,
    marginTop: 25,
    alignItems: 'center',
    paddingBottom: 5,
  },

  ListContainer: {
    flex: 0.82,
    justifyContent: 'center',
  },

  ListingImage: {
    width: Device.screenWidth / 3.2,
    height: Device.screenWidth / 3.2,
    marginBottom: 26,
    marginLeft: 40,
    marginRight: 6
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
    alignSelf: 'flex-start'
  }
})
