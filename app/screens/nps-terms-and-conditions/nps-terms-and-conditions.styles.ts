import { Device } from "@baazi-games/rn-utils-device"
import { colors, fonts } from "@theme"
import { StyleSheet, TextStyle, ViewStyle } from "react-native"

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.black00,
  } as ViewStyle,

  HeaderStyle: {
    backgroundColor: colors.palette.black00,
    paddingVertical: 10
  } as ViewStyle,

  ScrollViewContainer: {
    flex: 1,
    marginBottom: 20
  },

  Flex: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 10,
    marginRight: 15,
  },

  ElipseImage: {
    width: 6,
    height: 6,
    marginRight: 7,
    marginTop: 7,
  },

  TnCContainer: {
    backgroundColor: colors.palette.gray22,
    borderRadius: 10,
    padding: 18 * Device.tableScale,
    paddingTop: 8 * Device.tableScale,
    marginHorizontal: 10,
  },

  TnCText: {
    fontFamily: fonts.regular,
    color: colors.palette.greyBDB,
    fontSize: 14,
    lineHeight: 20,
    marginLeft: 0
  },

  TextMargin: {
    marginTop: 10
  },

  Margin: {
    marginTop: 4,
    marginBottom: 8
  },

  SubTitle: {
    marginLeft: 22
  },

  marginLeft13: {
    marginLeft: 13
  }

})
