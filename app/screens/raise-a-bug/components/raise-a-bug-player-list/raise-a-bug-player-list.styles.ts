import { Device } from '@utils'
import { colors, fonts } from '@theme'
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  PlayerListContainer: {
    width: Device.windowWidth,
    backgroundColor: colors.palette.grey8F8,
    paddingTop: 16,
    marginBottom: 24,
  },

  SelectPlayerText: {
    paddingHorizontal: 16,
    fontFamily: fonts.semibold,
    color: colors.palette.black80,
    fontSize: 14,
  },

  RedAsterisk: {
    color: colors.palette.red,
    fonts: fonts.semibold,
    fontSize: 16,
  },

  ListContentContainer: {
    paddingLeft: 16,
    paddingVertical: 16,
  },

  ShadowCard: {
    marginRight: 16,
    borderRadius: 8,
    alignItems: 'center',
    backgroundColor: colors.palette.white,
    borderWidth: 1,
    borderColor: colors.palette.greyE9E,
    shadowColor: colors.palette.black10,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 1,
    shadowRadius: 10,
    elevation: 10,
  },

  ShadowCardSelected: {
    marginRight: 16,
    borderRadius: 8,
    alignItems: 'center',
    backgroundColor: colors.palette.blueF4,
    borderWidth: 1,
    borderColor: colors.palette.blue04,
  },

  PlayerIconContainer: {
    height: 66,
    width: 80,
    justifyContent: 'center',
    alignItems: 'center',
  },

  PlayerIcon: {
    height: 50,
    width: 50,
  },

  PlayerNameContainer: {
    height: 20,
    width: 80,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
    paddingHorizontal: 8,
    backgroundColor: colors.palette.greyF2,
  },

  SelectedPlayerContainerColor: {
    backgroundColor: colors.palette.white
  },

  PlayerName: {
    flex: 1,
    fontSize: 10,
    lineHeight: 12,
    fontFamily: fonts.medium,
    color: colors.palette.grey646,
  },

  PlayerNameSelectedColor: {
    color: colors.palette.blue04,
  },
})
