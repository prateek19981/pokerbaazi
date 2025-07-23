import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({

  InfoModalContainer: {
    justifyContent: 'flex-end'
  } as ViewStyle,

  Dragger: {
    backgroundColor: colors.palette.black00,
    height: 3,
    width: 54,
    marginTop: 4,
    borderRadius: 16,
    alignSelf: 'center'
  },

  Container: {
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    backgroundColor: colors.palette.white,
    borderColor: colors.palette.whiteO1,
    borderWidth: 1,
    paddingVertical: 16,
    paddingBottom: 30
  } as ViewStyle,

  FilterDetailsContainer: {
    flexDirection: 'row',
    width: '100%',
    minHeight: 196,
    marginTop: 20,
    borderColor: colors.palette.greyF2,
    borderTopWidth: 0.5,
    borderBottomWidth: 0.5
  } as ViewStyle,

  SelectedFilterLine: {
    width: 4,
    borderTopRightRadius: 8,
    borderBottomRightRadius: 8,
    backgroundColor: colors.palette.blue67,
    position: 'absolute',
    left: -2,
    top: 0,
    bottom: 0
  } as ViewStyle,

  FilterHeadingText: {
    fontSize: 14,
    lineHeight: 16,
    fontFamily: fonts.regular,
    color: colors.palette.black80
  } as TextStyle,

  FilterHeading: {
    paddingHorizontal: 16,
    paddingVertical: 15,
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    paddingRight: 35
  } as ViewStyle,

  SelectedFilterHeadingText: {
    fontFamily: fonts.medium,
    color: colors.palette.black212
  } as TextStyle,

  SelectedFilter: {
    backgroundColor: colors.palette.white
  } as ViewStyle,

  FilterRowContainer: {
    flex: 1
  } as ViewStyle,

  FilterHeadingContainer: {
    backgroundColor: colors.palette.greyF2,
    borderWidth: 1,
    borderColor: colors.palette.whiteO1
  } as ViewStyle,

  ModalHeaderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    paddingHorizontal: 24,
    backgroundColor: colors.palette.white
  } as ViewStyle,

  ModalHeaderText: {
    fontSize: 16,
    lineHeight: 24,
    fontFamily: fonts.semibold
  } as TextStyle,

  FooterButtonContainer: {
    flexDirection: 'row',
    backgroundColor: colors.palette.white,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    borderTopColor: colors.palette.greyF2,
    borderTopWidth: 2,
    paddingVertical: 20
  } as ViewStyle,

  BottomBtn: {
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    width: Device.screenWidth / 2.34,
    paddingVertical: 12
  } as ViewStyle,

  ResetButtonText: {
    color: colors.palette.blue04,
    fontSize: 16,
    fontFamily: fonts.medium
  } as TextStyle,

  ApplyButtonText: {
    color: colors.palette.white,
    fontSize: 16,
    fontFamily: fonts.medium
  } as TextStyle,

  TickIcon: {
    position: 'absolute',
    right: 8,
    top: 0,
    bottom: 0,
    justifyContent: 'center'
  } as ImageStyle,

  FilterRowText: {
    marginLeft: 12,
    color: colors.palette.black212
  } as TextStyle,

  CustomDateContainer: {
    paddingVertical: 12,
    paddingHorizontal: 42
  } as ViewStyle,

  FilterRow: {
    marginLeft: 16,
    paddingVertical: 15,
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  BottomBorder: {
    borderBottomColor: colors.palette.grey158,
    borderBottomWidth: 0.5
  } as ViewStyle,

  BuyInContainer: {
    justifyContent: 'flex-start',
    minHeight: 196,
    padding: 16
  } as ViewStyle,

  Slider: {
    marginVertical: 36
  } as ViewStyle,

  BuyInValueContainer: {
    gap: 6
  } as ViewStyle,

  BuyInHeader: {
    color: colors.palette.grey7C,
    fontSize: 14,
    fontFamily: fonts.regular
  } as TextStyle,

  BuyInValues: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  BuyInValuesText: {
    fontSize: 14,
    fontFamily: fonts.semibold,
    color: colors.palette.black00
  } as TextStyle,

  PickerContainer: {
    padding: 15,
    paddingBottom: 0
  } as ViewStyle,

  PickerModal: {
    justifyContent: 'center'
  } as ViewStyle,

  MinLabel: {
    width: 40,
    alignItems: 'flex-start',
    marginVertical: 12
  } as ViewStyle,

  MaxLabel: {
    width: 40,
    marginVertical: 12,
    alignItems: 'flex-end'
  } as ViewStyle,

  DateContainer: {
    flexDirection: 'row',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingLeft: 16,
    paddingRight: 8,
    borderWidth: 1,
    borderColor: colors.palette.black10,
    height: 40
  } as ViewStyle,

  DateText: {
    color: colors.palette.black212
  } as TextStyle,

  IconContainer: {
    alignItems: 'center',
    justifyContent: 'center'
  } as ImageStyle,

  DateSeparator: {
    marginVertical: 8
  } as ViewStyle

})