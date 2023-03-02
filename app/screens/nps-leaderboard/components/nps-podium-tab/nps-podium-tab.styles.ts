import { Device } from "@utils"
import { colors, fonts } from "@theme"
import { StyleSheet, ViewStyle } from "react-native"

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingBottom: 10
  } as ViewStyle,

  Banner: {
    width: '100%',
    height: Device.screenWidth / 2.2,
    marginBottom: 15 * Device.tableScale
  },

  RulesContainer: {
    backgroundColor: colors.palette.gray22,
    borderRadius: 10,
    padding: 18 * Device.tableScale,
  },

  Title: {
    fontFamily: fonts.medium,
    color: colors.palette.greyBDB,
    fontSize: 16,
    lineHeight: 20,
    marginTop: 5 * Device.tableScale,
    marginBottom: 10 * Device.tableScale
  },

  RulesText: {
    fontFamily: fonts.regular,
    color: colors.palette.greyBDB,
    fontSize: 14,
    lineHeight: 20,
  },

  TextMargin: {
    marginTop: 10
  },

  Flex: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10
  },

  ElipseImage: {
    width: 6,
    height: 6,
    marginRight: 5
  }
})
