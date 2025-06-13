import { colors, fonts } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  HeaderTitle: {
    fontSize: 16
  } as TextStyle,

  Conatiner: {
    backgroundColor: colors.palette.white
  } as ViewStyle,

  ContentContainer: {
    flexGrow: 1
  } as ViewStyle,

  HeaderMainContainer: {
    backgroundColor: colors.palette.white,
    paddingBottom: 12
  },

  HeaderInputContainer: {
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
    backgroundColor: colors.palette.grayF6,
    paddingVertical: 16,
  } as ViewStyle,

  HeaderSortingContainer: {
    paddingHorizontal: 22,
    backgroundColor: colors.palette.grayF6,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between'
  } as ViewStyle,

  SearchInput: {
    flex: 1,
    backgroundColor: colors.palette.white,
    borderRadius: 12,
    padding: 12,
    shadowColor: colors.palette.whiteShadow,
    shadowOffset: {
      width: 0,
      height: 2
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    color: colors.palette.black,
    paddingLeft: 35,
    fontFamily: fonts.medium,
    fontSize: 14,
    lineHeight: 16,
    borderWidth: 0.5,
    borderColor: colors.palette.grayDA
  } as TextStyle,

  SearchIcon: {
    position: 'absolute',
    zIndex: 1,
    paddingVertical: 12,
    left: 24
  } as ViewStyle,

  Separator: {
    borderTopColor: colors.palette.grayDA,
    borderTopWidth: 0.5
  } as ViewStyle,

  SortingItem: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 4,
    alignItems: 'center'
  } as ViewStyle,

  SortingItemRank: {
    flex: 0.6,
    flexDirection: 'row',
    gap: 4,
    alignItems: 'center',
    justifyContent: 'flex-start'
  } as ViewStyle,

  SortingItemName: {
    flex: 1,
    flexDirection: 'row',
    gap: 4,
    alignItems: 'center',
    justifyContent: 'flex-start'
  } as ViewStyle,

  SortLabel: {
    color: colors.palette.grey7C,
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 16
  } as TextStyle,

  SortIcon: {
    transform: [{ rotate: '90 deg' }, { translateX: 1 }],
    color: colors.palette.grey7C
  } as TextStyle,

  SortIconRotated: {
    transform: [{ rotate: '270 deg' }, { translateX: 1 }],
    color: colors.palette.grey7C
  } as TextStyle,

  Gradient: {
    width: '100%',
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
  },

  ItemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 16,
    marginVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: colors.palette.white,
    borderRadius: 12,
    height: 48,
    shadowColor: colors.palette.whiteShadow,
    shadowOffset: {
      width: 0,
      height: 2
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    borderWidth: 0.5,
    borderColor: colors.palette.grayDA
  } as ViewStyle,

  RankItemInner: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-start'
  } as ViewStyle,

  OthertemInner: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center'
  } as ViewStyle,

  RankWraper: {
    flex: 0.6
  } as ViewStyle,

  RankText: {
    fontSize: 14,
    fontFamily: fonts.semibold,
    lineHeight: 16,
    color: colors.palette.black,
    paddingLeft: 8
  } as TextStyle,

  PodiumRankImage: {
    width: 24,
    height: 24
  } as ImageStyle,

  NameText: {
    fontSize: 12,
    fontFamily: fonts.medium,
    lineHeight: 16,
    color: colors.palette.black
  } as TextStyle,

  OtherText: {
    fontSize: 12,
    fontFamily: fonts.medium,
    lineHeight: 16,
    color: colors.palette.grey7C
  } as TextStyle,

  EmptyListWrap: {
    flex: 1,
    gap: 4,
    justifyContent: 'center',
    alignItems: 'center',
    flexGrow: 1,
    // marginTop: PSL_HOME_BANNER_HEIGHT * 0.4
  } as ViewStyle,

  EmptyListImage: {
    width: 55,
    height: 84
  } as ImageStyle,

  EmptyTextTitle: {
    fontFamily: fonts.semibold,
    fontSize: 14,
    lineHeight: 16,
    textAlign: 'center',
    color: colors.palette.black
  } as TextStyle,

  EmptyTextSubTitle: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 16,
    textAlign: 'center',
    color: colors.palette.grey7C
  } as TextStyle,
})
