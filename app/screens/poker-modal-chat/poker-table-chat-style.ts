import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  MainContainer: {
    width: Device.screenWidth * 0.8,
    backgroundColor: colors.palette.blue112,
    height: Device.screenHeight,
    paddingTop: 20
  } as ViewStyle,

  BottomView: {
    width: '100%',
    height: 90,
    paddingTop: 18,
    paddingLeft: Device.horizontalScale(10),
    backgroundColor: colors.palette.black1C,
    position: 'absolute',
    bottom: 0,
  } as ViewStyle,

  ChatActionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  ChatActionIcon: {
    marginLeft: Device.horizontalScale(15)
  } as ViewStyle,

  ModalContainer: {
    height: Device.screenHeight,
    width: Device.screenWidth * 0.8,
    alignSelf: 'flex-end',
  } as ViewStyle,

  FlatList: {
    marginBottom: 100
  } as ViewStyle,

  FlatListItemContainer: {
    flexDirection: 'row',
    margin: 20
  } as ViewStyle,

  OpponentChatContainer: {
    justifyContent: 'flex-end'
  } as ViewStyle,

  ChatText: {
    paddingTop: 5,
    color: colors.palette.white
  } as TextStyle,

  ActionSheetContainer: {
    height: Device.screenHeight,
    width: Device.screenWidth * 0.8,
    alignSelf: 'flex-end',
    justifyContent: 'flex-end'
  } as ViewStyle,

  InputContainer: {
    flexDirection: 'row',
    width: Device.horizontalScale(200),
    height: 40,
    borderRadius: 100,
    backgroundColor: colors.palette.grey2B,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingRight: 9,
  } as ViewStyle,

  InputStyle: {
    flex: 1,
    paddingHorizontal: 16,
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.palette.white
  } as TextStyle,

  balloon: {
    width: 250,
    paddingHorizontal: 15,
    paddingTop: 10,
    paddingBottom: 15,
    borderBottomRightRadius: 15,
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
  },
  balloonSelf: {
    width: 250,
    paddingHorizontal: 15,
    paddingTop: 10,
    paddingBottom: 15,
    borderBottomLeftRadius: 15,
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
  },
  avatarStyle: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 30,
    height: 30,
    marginTop: 30,
    borderRadius: 30,
  },
  arrowContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: -1
    // backgroundColor: 'red'
  },
  arrowLeftContainer: {
    justifyContent: 'center',
    alignItems: 'flex-start',
    // backgroundColor: 'green'
  },

  arrowLeft: {
    left: -20,
  }
})
