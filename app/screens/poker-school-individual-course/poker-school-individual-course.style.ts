import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  MainContainer: {
    flex: 1,
    backgroundColor: colors.palette.white,
  } as ViewStyle,

  HeaderContainer: {
    zIndex: 2,
    backgroundColor: colors.palette.white,
    borderBottomColor: colors.palette.grey4E4,
    borderBottomWidth: 1,
  } as ViewStyle,

  Container: { paddingHorizontal: 25, marginTop: 20 } as ViewStyle,

  TagContainer: { flexDirection: 'row', justifyContent: 'space-between' },
  Tag: {
    fontSize: 10,
    lineHeight: 20,
    backgroundColor: colors.palette.greyE1E,
    paddingHorizontal: 8,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 3.84,
    elevation: 4.5,
  } as TextStyle,

  IndividualContainer: { flex: 1 },

  Title: { fontSize: 16, fontFamily: fonts.medium, marginTop: 16 } as TextStyle,
  DescriptionTitle: {
    fontFamily: fonts.medium,
    opacity: 0.5,
    fontSize: 12,
    lineHeight: 20,
    marginTop: 24,
    color: colors.palette.grey41,
  },

  ToggleText: { lineHeight: 20, fontSize: 12, color: colors.palette.blue28 } as TextStyle,

  ChapterContains: { fontSize: 12, lineHeight: 20, color: colors.palette.grey41, opacity: 0.5, marginTop: 8 } as TextStyle,

  ContentContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 15,
    marginHorizontal: 4,
  } as ViewStyle,

  ContainingText: { fontSize: 12, lineHeight: 24, color: colors.palette.grey41, marginTop: 10 } as TextStyle,

  ChapterHeader: {
    fontSize: 12,
    lineHeight: 20,
    color: colors.palette.grey41,
    opacity: 0.5,
    marginTop: 35,
  } as TextStyle,

  ButtonTitle: {
    fontSize: 14,
    lineHeight: 20,
    marginVertical: 5.2,
    color: colors.palette.blue28
  } as TextStyle,

  WatchButton: {
    borderWidth: 1,
    borderRadius: 10,
    borderColor: colors.palette.blue28
  } as ViewStyle,

  Scroll: {
    flex: 1,
    paddingHorizontal: 25
  },

  BackgroundVideo: {
    height: 300,
    flex: 1,
  },

  BlankView: { flex: 1 },

  ChapterContainer: { paddingBottom: 24 },

  DescriptionText: { lineHeight: 20, fontSize: 12 } as TextStyle,

  PlayIcon: { marginRight: 10 } as ViewStyle,

  EmptyStateMessage: {
    flex: 1
  } as ViewStyle,

})
