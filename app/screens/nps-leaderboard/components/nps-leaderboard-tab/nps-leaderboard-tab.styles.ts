import { Device } from '@utils'
import { colors, fonts } from '@theme'
import { StyleSheet, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.black00,
    paddingBottom: 10
  } as ViewStyle,

  PodiumImage: {
    width: Device.screenWidth,
    height: Device.screenWidth / 1.2,
  },

  ListContainer: {
    paddingHorizontal: 15,
    marginVertical: 10,
  },

  ListItem: {
    width: '100%',
    height: 55 * Device.tableScale,
    marginTop: 12,
    backgroundColor: colors.palette.yellow500,
    borderRadius: 8,
    borderWidth: 0.3,
    borderTopWidth: 0.8,
    borderColor: colors.palette.brown20,
  },

  Flex: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  AlignItems: {
    justifyContent: 'flex-end'
  },

  RankContainer: {
    backgroundColor: colors.palette.brown08,
    borderTopRightRadius: 14,
    borderBottomRightRadius: 14,
  },

  Rank: {
    fontFamily: fonts.medium,
    color: colors.palette.white,
    fontSize: 14,
    paddingHorizontal: 16,
    paddingVertical: 5,
  },

  Prize: {
    fontFamily: fonts.medium,
    color: colors.palette.white,
    fontSize: 14,
    marginRight: 15,
  },

  Money: {
    marginRight: 6,
  },
})
