import { StyleSheet, ColorPropType, Platform, ViewStyle } from 'react-native'
import { colors, fonts } from '../../../app/theme'

export const styles = StyleSheet.create({
  table: {
    alignItems: 'center',
    flex: 1,
    // height: 300,
    justifyContent: 'center',
  },
  MarkupContainer: {
    // position: 'absolute',
    // top: 200,
    // bottom: 200,
    // left: 0,
    // right: 0,
    // zIndex: 200,
    // backgroundColor: colors.palette.black,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-evenly"
  },
  MarkupButton: {
    width: 120,
    // marginHorizontal: 5,
    marginVertical: 5,
    // color: colors.palette.white,
    // backgroundColor: colors.palette.cyan2C,
    // height: 40,
    // textAlign: 'center',
    // lineHeight: 30,
    // padding: 5,
  },
})
