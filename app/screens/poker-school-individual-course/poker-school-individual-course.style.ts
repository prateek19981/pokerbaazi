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

  Container: { paddingHorizontal: 25, marginTop: 20, marginBottom: 16 } as ViewStyle,

  TagContainer: { flexDirection: 'row', justifyContent: 'space-between' },
  Tag: {
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.25,
    shadowRadius: 2,
    elevation: 4.5,
    backgroundColor: colors.palette.greyE1E,
    borderRadius: 2,
    paddingHorizontal: 8,
    paddingVertical: 3,
    marginRight: 12,
    lineHeight: 20,
    fontSize: 10,
    color: colors.palette.grey41,
    fontWeight: '400',
  } as TextStyle,

  IndividualContainer: {
    flex: 1
  } as ViewStyle,

  Title: {
    fontSize: 16,
    fontFamily: fonts.regular,
    marginTop: 16,
    lineHeight: 20,
    fontWeight: '500',
    color: colors.palette.grey41
  } as TextStyle,

  DescriptionTitle: {
    fontFamily: fonts.regular,
    fontWeight: '500',
    opacity: 0.5,
    fontSize: 12,
    lineHeight: 20,
    marginTop: 24,
    color: colors.palette.grey41,
  } as ViewStyle,

  ToggleText: {
    lineHeight: 20,
    fontSize: 12,
    color: colors.palette.blue28
  } as TextStyle,

  ChapterContains: {
    fontSize: 12,
    lineHeight: 20,
    color: colors.palette.grey41,
    opacity: 0.5,
  } as TextStyle,

  ContentContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 15,
    marginHorizontal: 4,
  } as ViewStyle,

  ContentView: {
    alignItems: 'center'
  } as ViewStyle,

  ContainingTextView: {
    alignItems: 'center'
  } as ViewStyle,

  ContainingText: {
    fontSize: 12,
    lineHeight: 24,
    opacity: 0.5,
    color: colors.palette.grey41,
    marginTop: 10
  } as TextStyle,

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
  } as ViewStyle,

  BlankView: {
    flex: 1
  } as ViewStyle,

  ChapterContainer: {
    paddingBottom: 24
  } as ViewStyle,

  DescriptionText: {
    lineHeight: 20,
    fontSize: 12,
    color: colors.palette.grey41,
    fontWeight: '400',
  } as TextStyle,

  PlayIcon: {
    marginRight: 10
  } as ViewStyle,

  EmptyStateMessage: {
    flex: 1
  } as ViewStyle,

  PromotionalCard: {
    marginBottom: 29,
    marginTop: 34
  } as ViewStyle,

})
