import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '../../../../theme'

export const styles = StyleSheet.create({
  MainContainer: {
    flex: 1,
  } as ViewStyle,

  FlatListContentContainer: {
    paddingBottom: 20,
  } as ViewStyle,

  ItemContainer: {
    paddingLeft: 20,
    paddingRight: 20,
  } as ViewStyle,

  CardContainer: {
    flexDirection: 'row',

    backgroundColor: colors.palette.white,
    borderRadius: 6,
    marginBottom: 20,
    padding: 20,

    // shadowColor: colors.palette.shadowColor,
    // shadowOffset: {
    //   width: 0,
    //   height: 2,
    // },
    // shadowOpacity: 0.25,
    // shadowRadius: 3.84,
    // elevation: 4.5,

  } as ViewStyle,

  GamesChipIconStyle: {
    width: 16,
    height: 16,
    marginRight: 10,
  } as ImageStyle,

  TextParagraph: {
    fontSize: 14,
    color: colors.palette.black,
    fontFamily: fonts.regular,
  } as TextStyle,

  TextPrimary: {
    fontSize: 16,
    color: colors.palette.grey4F,
    fontFamily: fonts.regular,
  } as TextStyle,

  TextPrimaryBlack: {
    fontSize: 16,
    color: colors.palette.black27,
    fontFamily: fonts.regular,
  } as TextStyle,

  FistItemRowContent: {
    width: 40,
    alignItems: 'center',
  } as ViewStyle,

  SecondItemRowContent: {
    flex: 1,
  } as ViewStyle,

  ThirdItemRowContent: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  HeaderContainer: {
    padding: 20,
  } as ViewStyle,

  HeaderContentContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
  } as ViewStyle,

  RankContainer: {
    flex: 1,
  } as ViewStyle,

  EmptyList: {
    flex: 1,
    alignItems: 'center'
  } as ViewStyle,

  ChipsContainer: {
    flex: 1,
    alignItems: 'flex-end',
  } as ViewStyle,

  TextCaption: {
    fontSize: 12,
    color: colors.palette.grey9D,
    fontFamily: fonts.regular,
  } as TextStyle,
})
