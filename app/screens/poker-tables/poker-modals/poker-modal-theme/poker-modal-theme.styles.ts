import { CARD_ASPECT_RATIO } from '@assets'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'
import { Device } from '@utils'
import { POPUP_MARGIN_HORIZONTAL, POPUP_WIDTH } from '../constants'

const FOOTER_PADDING_BOTTOM = Device.insetBottom || 14
const FOOTER_PADDING_TOP = 10
const FOOTER_HEIGHT = 40
const DEFINED_SCALE = 16

export const TABLE_THUMB_WIDTH = 70
const TABLE_THUMB_HEIGHT = TABLE_THUMB_WIDTH / (180 / 300)
export const TABLE_THUMB_MARGIN = 8
const TABLE_THUMB_NAME_HEIGHT = 28

export const styles = StyleSheet.create({

  ModalStyle: {
    zIndex: Z_INDEX_MODALS.THEME
  } as ViewStyle,

  Bottom: {
    justifyContent: 'center',
    paddingTop: FOOTER_PADDING_TOP,
    paddingBottom: FOOTER_PADDING_BOTTOM
  }  as ViewStyle,

  ButtonContainer: {
    height: FOOTER_HEIGHT,
    width: 130,
    alignItems: 'center',
    borderRadius: 8,
    justifyContent: 'center',
    overflow: 'hidden',
    marginHorizontal: 10
  } as ViewStyle,

  ButtonGreen: {
    backgroundColor: colors.palette.green04
  } as ViewStyle,

  ButtonRed: {
    backgroundColor: colors.palette.redAE3
  } as ViewStyle,

  ButtonText: {
    color: colors.palette.white,
    fontSize: DEFINED_SCALE,
    lineHeight: 24,
    fontFamily: fonts.medium
  } as TextStyle,

  FooterButton: {
    flexDirection: 'row',
    justifyContent: 'center'
  } as TextStyle,

  FooterText: {
    flexDirection: 'row',
    alignItems: 'stretch',
    flex: 1,
    justifyContent: 'center'
  } as TextStyle,

  DisableText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 12
  } as TextStyle,

  Header: {
    justifyContent: 'center',
    paddingBottom: 11,
    paddingTop: 8,
    backgroundColor: colors.sideDrawerBackgroundColorV2,
    borderTopLeftRadius: 100,
    borderTopRightRadius: 100,
    marginVertical: 16
  } as ViewStyle,

  TableView: {
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  ThemeImage: {
    width: 165,
    height: 260,
    borderRadius: DEFINED_SCALE
  } as ImageStyle,

  CardPreviewImage: {
    height: 80,
    width: 80 * CARD_ASPECT_RATIO
  } as ImageStyle,

  TabContainer: {
    flexDirection: 'row',
    marginTop: DEFINED_SCALE
  } as ViewStyle,

  Tabs: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    height: 30,
    zIndex: 1
  } as ViewStyle,

  TabText: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.greyBDB
  } as TextStyle,

  SelectedTabText: {
    color: colors.palette.white
  } as TextStyle,

  Themes: {
    marginRight: TABLE_THUMB_MARGIN,
    borderRadius: 8,
    width: TABLE_THUMB_WIDTH,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: colors.palette.black252
  } as ViewStyle,

  ThemeBorderBlue: {
    borderColor: colors.palette.blue33A
  } as ViewStyle,

  FirstThemeItem: {
    marginLeft: DEFINED_SCALE
  } as ViewStyle,

  LastThemeItem: {
    marginRight: DEFINED_SCALE
  } as ViewStyle,

  TabComponentContainer: {
    flexDirection: 'row',
    overflow: 'hidden',
    marginVertical: 12,
    alignItems: 'center',
    backgroundColor: colors.palette.black252,
    borderRadius: DEFINED_SCALE,
    height: TABLE_THUMB_HEIGHT + TABLE_THUMB_NAME_HEIGHT + 30
  } as ViewStyle,

  ThemesLabelContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.blueE2C,
    width: '100%',
    height: TABLE_THUMB_NAME_HEIGHT
  } as ViewStyle,

  ThemesLabel: {
    fontFamily: fonts.medium,
    fontSize: 10,
    textAlign: 'center',
    color: colors.palette.white48
  } as TextStyle,

  ThemesActiveLabel: {
    color: colors.palette.white
  } as TextStyle,

  CardsContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    paddingHorizontal: DEFINED_SCALE
  } as ViewStyle,

  Cards: {
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'space-between',
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: colors.palette.transparent,
    paddingVertical: 6,
    paddingHorizontal: 6,
    backgroundColor: colors.palette.blueE2C
  } as ViewStyle,

  CardIcon: {
    height: 76,
    width: 76 * CARD_ASPECT_RATIO,
    marginBottom: 10
  } as ImageStyle,

  CardIconFront: {
    borderRadius: 6
  } as ImageStyle,

  Title: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 14,
    textAlign: 'center'
  } as TextStyle,

  Container: {
    backgroundColor: colors.sideDrawerBackgroundColorV2,
    borderTopLeftRadius: 50,
    borderTopRightRadius: 50,
    width: POPUP_WIDTH,
    marginHorizontal: POPUP_MARGIN_HORIZONTAL,
    paddingHorizontal: DEFINED_SCALE
  } as ViewStyle,

  Modal: {
    justifyContent: 'flex-end'
  } as ViewStyle,

  BlueBarView: {
    backgroundColor: colors.palette.blue33A,
    width: 70,
    height: 2.5,
    borderTopLeftRadius: 5,
    borderTopRightRadius: 5,
    position: 'absolute',
    bottom: 0
  } as ViewStyle,

  BlackBarView: {
    backgroundColor: colors.palette.black212A,
    width: '100%',
    height: 2.5,
    borderTopLeftRadius: 5,
    borderTopRightRadius: 5,
    position: 'absolute',
    bottom: 0
  } as ViewStyle,

  CardView: {
    flexDirection: 'row',
    position: 'absolute',
    alignItems: 'center'
  } as ViewStyle,

  SmallTableImg: {
    width: TABLE_THUMB_WIDTH,
    height: TABLE_THUMB_HEIGHT
  } as ImageStyle,

  DisabledSmallTableImg: {
    opacity: 0.3
  } as ImageStyle,

  FrontCardIcon: {
    height: 68,
    width: 48,
    borderRadius: 6
  } as ImageStyle,

  BackCardIcon: {
    height: 68,
    width: 48
  } as ImageStyle

})
