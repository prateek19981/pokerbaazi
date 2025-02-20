import { Device } from '@utils'
import { fonts, colors } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  ScreenContainer: {
    flex: 1,
    backgroundColor: colors.palette.black,
    alignItems: 'center'
  }as ViewStyle,

  TournamentHeaderContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  } as ViewStyle,

  DayTextContainer: { flexDirection: 'row' } as ViewStyle,

  ListContainer: {
    marginTop: 16
  },

  TournamentDayText: {
    color: colors.palette.black212,
    fontSize: 16,
    fontFamily: fonts.bold,
    lineHeight: 24
  } as TextStyle,

  TournamentDateText: {
    color: colors.palette.black80,
    fontSize: 16,
    fontFamily: fonts.semibold,
    lineHeight: 24
  } as TextStyle,

  ExpandIcon: {
    marginRight: 16,
    transform: [{ rotate: '90deg' }]
  },

  SectionStyle: {
    marginBottom: 16,
    borderRadius: 16,
    padding: 16,
    backgroundColor: colors.palette.blueF4,
    borderWidth: 1
  },

  SceneContainer: {
    zIndex: 1,
    width: Device.screenWidth
  } as ViewStyle,

  BackgroundImage: {
    height: Device.screenHeight,
    width: Device.screenWidth
  } as ImageStyle,

  Header: {
    backgroundColor: colors.palette.transparent,
    marginBottom: 26
  } as ViewStyle,

  ListContentContainer: {
    paddingHorizontal: 16,
    paddingBottom: 100
  } as ViewStyle,

  TourneyItemContainer: {
    borderRadius: 16,
    marginBottom: 16,
    backgroundColor: colors.palette.white,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.palette.greyE9E,
    shadowColor: colors.palette.black,
    shadowOffset: {
      width: 0,
      height: 0
    },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 10
  } as ViewStyle,

  TournamentName: {
    color: colors.palette.black212,
    lineHeight: 21,
    fontFamily: fonts.semibold
  } as TextStyle,

  EntriesContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 5
  } as ViewStyle,

  ExtraContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  PlayerIcon: {
    height: 14,
    width: 16,
    marginRight: 5
  } as ImageStyle,

  EntriesText: {
    color: colors.palette.black212,
    fontSize: 12,
    fontFamily: fonts.medium
  } as TextStyle,

  EntriesCount: {
    fontFamily: fonts.bold
  } as TextStyle,

  TimeText: {
    fontSize: 12,
    color: colors.palette.gre7A7,
    fontFamily: fonts.medium
  } as TextStyle
})
