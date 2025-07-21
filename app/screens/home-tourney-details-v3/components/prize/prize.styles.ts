import { TOURNEY_DETAILS_SCREENS_PADDING } from '@constants'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const ITEM_HEIGHT = 62

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorHigh,
    paddingTop: TOURNEY_DETAILS_SCREENS_PADDING
  } as ViewStyle,

  FlatListContentContainer: {
    paddingTop: 10,
    paddingBottom: 100
  } as ViewStyle,

  ListHeaderContainerStyle: {
    marginTop: 8
  } as ViewStyle,

  ItemContainer: {
    flexDirection: 'row',
    backgroundColor: colors.cardViewBackgroundColor,
    borderRadius: 12,
    paddingHorizontal: 16,
    marginHorizontal: 16,
    marginVertical: 6,
    height: ITEM_HEIGHT,
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: isDark ? colors.palette.black0E : colors.palette.greyE9E,
    paddingRight: 16
  } as ViewStyle,

  PrizeDialogContainer: {
    backgroundColor: colors.palette.blueF4,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderColor: isDark ? colors.palette.black0E : colors.palette.blueF4,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0
  } as ViewStyle,

  ParentNameView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 8
  } as ViewStyle,

  PrizePoolView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 8
  } as ViewStyle,

  RotatedImage: {
    transform: [{ rotate: '180deg' }]
  } as ImageStyle,

  PrizeView: {
    flexDirection: 'row',
    padding: 8
  } as ViewStyle,

  PrizeDescription: {
    flex: 1,
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 18,
    color: colors.palette.gray5B,
    textAlign: 'center'
  } as TextStyle,

  MDTPrizeIcon: {
    width: 190,
    height: 200
  } as ImageStyle,

  PrizePoolIcon: {
    height: 36,
    width: 33,
    marginRight: 10
  } as ImageStyle,

  CardContainer: {
  } as ViewStyle,

  FistItemRowContent: {
    width: 82,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  ThirdItemRowContent: {
    width: 86,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start'
  } as ViewStyle,

  EmptyList: {
    height: 300,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 32
  } as ViewStyle,

  MDTPrizeContainer: {
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  MDTImageBG: {
    width: Device.screenWidth - 32,
    height: 0.62 * (Device.screenWidth - 32)
  } as ImageStyle,

  MDTInnerContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 42
  } as ViewStyle,

  ParentName: {
    fontFamily: fonts.medium,
    color: colors.palette.grey7C,
    fontSize: 16,
    marginHorizontal: 8
  } as TextStyle,

  ParentTime: {
    fontFamily: fonts.medium,
    color: colors.palette.grey9D,
    fontSize: 12
  } as TextStyle,

  ParentPrize: {
    fontFamily: fonts.bold,
    color: colors.palette.orangeFC,
    fontSize: 44,
    textShadowColor: colors.palette.greenF1F,
    textShadowOffset: { width: 3, height: 3 },
    textShadowRadius: 4
  } as TextStyle,

  InfoIcon: {
    padding: 6,
    backgroundColor: colors.palette.yellowDA3,
    height: '100%',
    overflow: 'hidden',
    borderTopLeftRadius: 8,
    borderBottomLeftRadius: 8,
    alignItems: 'center',
    justifyContent: 'center'
  },

  InfoContainer: {
    backgroundColor: colors.palette.yellowF729,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 12,
    paddingVertical: 8,
    paddingHorizontal: 24
  } as ViewStyle,

  ParentNameAdder: {
    width: 41,
    height: 10
  } as ImageStyle,

  ParentPrizeAdder: {
    width: 24,
    height: 24,
    marginHorizontal: 8
  } as ImageStyle,

  BlindLevelText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.black212,
    textAlign: 'center'
  } as TextStyle,

  EmptyListText: {
    fontSize: 14,
    color: isDark ? colors.palette.whiteEA : colors.palette.black27,
    fontFamily: fonts.regular,
    textAlign: 'center'
  } as TextStyle,

  TextPrimary: {
    fontSize: 14,
    color: isDark ? colors.palette.whiteEA : colors.palette.black00,
    fontFamily: fonts.regular
  } as TextStyle,

  TextPrimaryBlack: {
    fontSize: 14,
    color: isDark ? colors.palette.whiteEA : colors.palette.black00,
    fontFamily: fonts.medium
  } as TextStyle,

  TextPrimaryPercent: {
    marginLeft: 2,
    marginTop: 2,
    fontSize: 10,
    color: isDark ? colors.palette.whiteA0 : colors.palette.grey47,
    fontFamily: fonts.regular
  } as TextStyle,

  MoneyIconStyle: {
    width: 16,
    height: 16,
    marginRight: 6
  } as ImageStyle,

  SatelliteToImage: {
    width: 30,
    height: 30,
    marginRight: 3
  } as ImageStyle,

  PodiumRankImage: {
    width: 26,
    height: 26
  } as ImageStyle,

  HeaderContainer: {
    marginTop: 8,
    borderBottomWidth: 0.5,
    borderTopWidth: 0.5,
    borderColor: colors.palette.black10,
    paddingVertical: 12,
    paddingLeft: 36,
    paddingRight: 16,
    marginBottom: 10,
    backgroundColor: colors.screenBackgroundColorHigh,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  } as ViewStyle,

  HeaderFirstItemOfRow: {
    width: 82,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  HeaderSecondItemOfRow: {
    width: 86,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start'
  } as ViewStyle,

  TextCaption: {
    fontSize: 11,
    color: colors.palette.grey9D,
    fontFamily: fonts.regular
  } as TextStyle
})
