import { colors, fonts } from "@theme"
import { StyleSheet, ViewStyle } from "react-native"

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  NoteContainer: {
    flexDirection: 'row',
    backgroundColor: colors.palette.yellow6D6,
    alignItems: 'center',
    padding: 10,
    paddingHorizontal: 15,
    marginTop: 10
  },
  NoteText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    paddingHorizontal: 10
  },
  CardViewContainer: {
    marginHorizontal: 17,
    marginBottom: 10,
    marginTop: 10,
    // minHeight: 150
  } as ViewStyle,

})
