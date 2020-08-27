import { colors, fonts } from '@theme'
import { StyleSheet } from 'react-native'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Modal: {
    justifyContent: 'flex-end',
  },
  Container: {
    height: Device.screenHeight * 0.85,
    alignContent: 'center',
    backgroundColor: colors.palette.black11,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    borderWidth: 1,
  },
  HeaderContainer: {
    height: Device.screenHeight * 0.1,
    borderWidth: 1,
    justifyContent: 'center',
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    // paddingVertical: 20,
    borderColor: colors.palette.black13,
  },
  HeaderText: {
    color: colors.palette.white,
    textAlign: 'center',
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 35,
    paddingTop: 10,
  },
  Nodge: {
    alignSelf: 'center',
    backgroundColor: colors.palette.white,
    borderRadius: 5,
    height: 2,
    width: 24,
    marginTop: -10,
  },
  ContentContainer: {
    height: Device.screenHeight * 0.5,
    justifyContent: 'center',
    borderBottomColor: colors.palette.white,
    borderBottomWidth: 1,
    paddingTop: 10,
    paddingBottom: 10,
    paddingLeft: 20,
    paddingRight: 20,
  },
  SepratorText: {
    marginVertical: 10,
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.whiteAD,
  },
  FooterContainer: {
    height: Device.screenHeight * 0.075,
    paddingTop: 10,
    paddingBottom: 10,
    paddingLeft: 10,
    paddingRight: 10,
    alignItems: 'center',
    flexDirection: 'row',
  },
  PreFlopText: {
    flex: 1,
    fontFamily: fonts.regular,
    fontSize: 14,
    paddingHorizontal: 0,
    paddingTop: 10,
    color: colors.palette.white,
  },
  SliderButtonsContainer: {
    flexDirection: 'row',
    paddingTop: 10,
  },
  ButtonContainer: {
    borderWidth: 1,
    borderRadius: 24 / 2,
    alignItems: 'center',
    paddingLeft: 10,
    paddingRight: 10,
    marginLeft: 5,
    width: 69,
    height: 24,
  },
  ButtonText: {
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 17,
    paddingHorizontal: 0,
    paddingVertical: 2,
    color: colors.palette.white86,
  },
  SliderContainer: {
    justifyContent: 'center',
    marginTop: -10,
  },
  SliderContainerBottom: {
    marginBottom: 10,
  },
  ItemContainer: {
    height: Device.screenHeight * 0.06,
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 44,
  },
  ItemText: {
    flex: 1,
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 14,
  },
  BorderActiveColor: {
    borderColor: colors.palette.blue,
  },
  BorderInActiveColor: {
    borderColor: colors.palette.grey,
  },
})
