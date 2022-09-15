import { colors, fonts } from "@theme"
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from "react-native"

export const styles = StyleSheet.create({
  Container: {
    backgroundColor: colors.palette.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 16,
    paddingHorizontal: 16
  },
  TitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  TitleContentContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 5,
  },
  HeaderImage: {
    height: 32,
    width: 32,
    marginRight: 12,
  },
  HeaderTitle: {
    fontSize: 18,
    fontFamily: fonts.medium,
    color: colors.palette.black212,
  },
  Header: {
    flex: 1,
    flexDirection: 'row',
    paddingTop: 14,
  } as ViewStyle,
  LeftContainer: {
    flex: 1,
    flexGrow: 3,
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,
  RightContainer: {
    flexGrow: 2,
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    flexDirection: 'row',
  } as ViewStyle,
  Heading: {
    fontSize: 12,
    fontFamily: fonts.medium,
    marginLeft: 4
  } as TextStyle,
  ImageIcon: {
    width: 16,
    height: 16,
  } as ImageStyle
})
