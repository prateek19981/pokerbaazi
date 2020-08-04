import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '../../../../theme'

export const cashGamesModalStyles = StyleSheet.create({
  AlignSelf: {
    alignSelf: 'flex-end'
  },

  Wrapper: {
    flex: 1,
    backgroundColor: 'green',
  } as ViewStyle,

  ModalStyle: {
    flex: 1,
    justifyContent: 'flex-end',
    margin: 0,
    backgroundColor: colors.palette.transparent,
    zIndex: 3,
  } as ViewStyle,

  ModalContainer: {
    height: '78%',
    backgroundColor: colors.palette.white,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
  } as ViewStyle,

  ModalWrapper: {
    flex: 1,
  } as ViewStyle,

  ModalCustom: {
    backgroundColor: colors.palette.transparent,
    zIndex: 3
  } as ViewStyle,

  TablesTextContainer: {
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  TablesText: {
    fontFamily: fonts.regular,
    color: colors.palette.black_24,
    fontSize: 12,
    fontStyle: 'italic',
  } as TextStyle,

  Gradient: {
    height: 20,
    zIndex: 100,
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  } as ViewStyle,

  CloseButtonContainer: {
    backgroundColor: colors.palette.grey_9D,
    height: 4,
    width: 32,
    borderRadius: 5,
    margin: 6,
    alignSelf: 'center',
  } as ViewStyle,

  CloseHandleContainer: {
    backgroundColor: colors.palette.grey_9D,
    height: 4,
    width: 32,
    borderRadius: 5,
    alignSelf: 'center',
  } as ViewStyle,

  // ------- Header Styles --------- //
  GameVariantBadge: {
    minWidth: 64,
    height: 20,
    position: 'absolute',
    left: 30,
    top: -8,
    borderRadius: 2,
    overflow: 'hidden',
  } as ViewStyle,

  ModalHeaderContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 23,
    marginHorizontal: 35,
    height: 55,
  } as ViewStyle,

  GameVariantGradient: {
    position: 'absolute',
    width: 'auto',
    height: 'auto',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  } as ViewStyle,

  ModalHeaderContent: {
    justifyContent: 'center',
  } as ViewStyle,

  ModalHeaderContentValues: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  } as ViewStyle,

  GameVariantContent: {
    color: colors.palette.white,
    fontSize: 10,
    fontFamily: fonts.medium,
    lineHeight: 19,
    textAlign: 'center',
  } as TextStyle,

  Content1: {
    flex: 1,
    justifyContent: 'center',
  } as ViewStyle,

  Content2: {
    flex: 1,
    justifyContent: 'center',
  } as ViewStyle,

  Content3: {
    flex: 1,
    justifyContent: 'center',
    marginLeft: 16,
  } as ViewStyle,

  ContentIcon: {
    width: 16,
    height: 16,
  } as ImageStyle,

  ContentValue: {
    fontSize: 16,
    fontFamily: fonts.medium,
    marginLeft: 4,
    color: colors.palette.black_27,
  } as TextStyle,

  ContentText: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.palette.grey_9E,
    marginLeft: 3,
  } as TextStyle,

  // -------- Filter buttons Styles ----------//

  FilterButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    height: 65,
  } as ViewStyle,

  ButtonContainer: {
    justifyContent: 'center',
    marginHorizontal: 10,
  } as ViewStyle,

  ButtonBackground: {
    borderRadius: 7,
    overflow: 'hidden',
    backgroundColor: colors.palette.white,
  } as ViewStyle,

  ButtonBackgroundChecked: {
    backgroundColor: colors.palette.blue_4A,
  } as ViewStyle,

  ButtonBorder: {
    borderWidth: 1,
    borderRadius: 6.35,
    borderColor: colors.palette.grey_9E,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 7,
  } as ViewStyle,

  ButtonBorderChecked: {
    borderColor: colors.palette.blue_04,
  } as ViewStyle,

  ButtonTitle: {
    fontFamily: fonts.light,
    color: colors.palette.grey_9E,
    lineHeight: 22,
    fontSize: 12,
    marginVertical: 2,
  } as TextStyle,

  ButtonTitleChecked: {
    color: colors.palette.blue_04,
  } as TextStyle,

  IconContainer: {
    width: 16,
  } as ViewStyle,

  Icon: {
    marginLeft: 8,
  },

  // ---------- FlatList Styles ---------//

  FlatListContainer: {
    flex: 1,
  } as ViewStyle,

  ListHeaderComponent: {
    height: 5,
    borderBottomWidth: 3,
    borderColor: colors.palette.grey_A2,
  } as ViewStyle,

  // ---------- FlatListCard Styles -------- //

  CardContainerWrapper: {
    borderBottomWidth: 0.5
  } as ViewStyle,

  CardContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    height: 65,
  } as ViewStyle,

  TableContentIcon: {
    alignSelf: 'center',
    marginVertical: 7,
  } as ImageStyle,

  TableDetailsContainer: {
    justifyContent: 'space-between',
    alignItems: 'center',
  } as ViewStyle,

  BottomTableDetailsContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  TableDetails: {
    fontSize: 16,
    lineHeight: 19,
    marginTop: 5,
    marginBottom: 4,
    fontFamily: fonts.regular,
    color: colors.palette.black_27,
  } as TextStyle,

  RITText: {
    backgroundColor: colors.palette.blue_01,
    fontSize: 14,
    color: colors.palette.white,
    fontFamily: fonts.bold,
    height: 21,
    width: 48,
    textAlign: 'center',
    lineHeight: 21,
  } as TextStyle,

  TableDetailsValues: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.palette.grey_9D,
  } as TextStyle,

  TableDetailsValuesRit: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.palette.grey_9D,
    marginTop: 2,
  } as TextStyle,

  TableDetailsValuesMiddle: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.palette.grey_9D,
    marginTop: -2,
  } as TextStyle,

  Arrow: {
    borderTopWidth: 0,
    borderRightWidth: 1,
    borderBottomWidth: 1,
    borderLeftWidth: 0,
    padding: 3,
    transform: [{ rotate: '-45deg' }],
  } as TextStyle,

  HitSlop: {
    top: 20,
    bottom: 20,
    left: 50,
    right: 50,
  },

})
