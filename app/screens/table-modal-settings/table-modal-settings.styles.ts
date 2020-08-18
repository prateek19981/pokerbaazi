import { colors, fonts } from '@theme'
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  Modal: {
    backgroundColor: colors.palette.transparent,
    flex: 1,
    justifyContent: 'flex-end',
    margin: 0,
  },
  Container: {
    backgroundColor: colors.palette.black11,
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: '100%',
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    borderWidth: 1,
  },
  HeaderContainer: {
    borderWidth: 1,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    paddingVertical: 20,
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
    marginBottom: 10
  },
  ItemContainer: {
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
    borderColor: colors.palette.blue
  },
  BorderInActiveColor: {
    borderColor: colors.palette.grey
  },
})
