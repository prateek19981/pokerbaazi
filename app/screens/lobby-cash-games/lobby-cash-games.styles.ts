import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '../../theme'
import device from '../../utils/device'

const viewportWidth = device.screenWidth
const viewportHeight = device.screenHeight

export default StyleSheet.create({
  MainContainer: {
    backgroundColor: colors.palette.greyF2,
    flex: 1,
    height: '100%',
  } as ViewStyle,

  BlurModalButton: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  } as ViewStyle,

  ButtonTitle: {
    color: colors.palette.grey9E,
    lineHeight: 17,
    fontSize: 12,
    marginVertical: 5,
  } as TextStyle,

  ListContainer: {
    flex: 1,
  } as ViewStyle,

  // header

  Header: {
    backgroundColor: colors.palette.blue04,
  } as ViewStyle,

  HeaderRight: {
    flexDirection: 'row',
  } as ViewStyle,

  IconBack: {
    height: 40,
    width: 40
  },
  Icon: {
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    height: 24,
    width: 24,
    marginLeft: 18,
  },
  // ------------ modal-styles ----------- //

  TitleText: {
    fontSize: 16,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    paddingLeft: 4,
  } as TextStyle,

  HeaderTextTriangle: {
    marginTop: 6,
    marginLeft: 3,
    borderWidth: 5,
    borderLeftColor: colors.palette.transparent,
    borderRightColor: colors.palette.transparent,
    borderBottomColor: colors.palette.transparent,
    borderTopColor: colors.palette.white,
  } as TextStyle,

  ActionsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: -8,
  } as ViewStyle,

  IconStyle: {
    height: 32,
    width: 32,
    marginHorizontal: 8,
    justifyContent: 'center',
    alignItems: 'center',
  } as ImageStyle,

  HitSlop: {
    top: 4,
    bottom: 4,
    left: 4,
    right: 4,
  },

  FlatListItem: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
  } as ViewStyle,

  NavigationTextSelected: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.palette.white,
    marginVertical: 20,
    textAlign: 'center',
  } as TextStyle,

  NavigationTextNormal: {
    fontSize: 16,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    marginVertical: 20,
    textAlign: 'center',
  } as TextStyle,

  BlurStyle: {
    height: viewportHeight + 300,
    width: viewportWidth + 100,
    position: 'absolute',
    top: -30,
    left: -30,
    bottom: 0,
    right: 0,
  } as ViewStyle,

  FlatListView: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 370,
  } as ViewStyle,

  CrossIconStyle: {
    bottom: 40,
    position: 'absolute',
    alignSelf: 'center',
  },

  Triangle: {
    borderWidth: 6,
    width: 10,
    marginLeft: 190,
    borderTopColor: colors.palette.transparent,
    borderRightColor: colors.palette.transparent,
    borderBottomColor: colors.palette.white,
    borderLeftColor: colors.palette.transparent,
  } as ViewStyle,

  DropDownParentView: {
    width: 168,
    alignSelf: 'flex-end',
    backgroundColor: colors.palette.white,
    borderRadius: 4,
    zIndex: 10000,

    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,

    elevation: 4.5,
  } as ViewStyle,

  DropDownChildView: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    paddingHorizontal: 25,
    paddingVertical: 12,
    alignItems: 'center',
  } as ViewStyle,

  DropDownText: {
    fontSize: 12,
    marginLeft: 10,
    fontFamily: fonts.regular,
  } as TextStyle,

  DropDownIcon: {
    justifyContent: 'flex-start',
  },

  ModalContainer: {
    justifyContent: 'flex-start',
  } as ViewStyle,

  ModalContent: {
    position: 'absolute',
    right: -10,
  } as ViewStyle,

})
