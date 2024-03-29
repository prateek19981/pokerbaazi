import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

export const styles = StyleSheet.create({
  Container: {
    width: Device.windowWidth - 32,
    borderRadius: 8,
    paddingBottom: 16,
    borderWidth: 1,
    borderColor: colors.palette.greyE9E,
    marginLeft: 16,
    marginTop: 16,
    backgroundColor: colors.palette.white,
  } as ViewStyle,
  TitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    backgroundColor: colors.palette.grayF9,
  } as ViewStyle,
  WinnersContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 4,
    marginTop: 8,
    paddingTop: 20,
  } as ViewStyle,
  TournamentName: {
    color: colors.palette.black80,
    fontSize: 14,
    lineHeight: 16,
    fontFamily: fonts.bold,
    width: '70%',
    paddingRight: 5,
  } as TextStyle,
  Date: {
    color: colors.palette.grey646,
    fontSize: 12,
    lineHeight: 14,
    fontFamily: fonts.semibold,
    maxWidth: '30%',
  } as TextStyle,
})
