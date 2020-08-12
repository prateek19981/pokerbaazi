import { Dimensions, ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '../../theme'

const { width: viewportWidth, height: viewportHeight } = Dimensions.get('window')

export const styles = StyleSheet.create({
  MainContainer: {
    backgroundColor: colors.palette.greyF2,
    flex: 1,
    height: '100%',
    padding: 0,
  } as ViewStyle,

  ModalContainer: {
    justifyContent: 'flex-start',
    zIndex: 10,
  } as ViewStyle,

  ModalContentContainer: {
    position: 'absolute',
    right: -10,
  } as ViewStyle,

  HeaderCenterCenterButton: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  } as ViewStyle,

  HeaderTitleText: {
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

    // shadowColor: '#000',
    // shadowOffset: {
    //   width: 0,
    //   height: 2,
    // },
    // shadowOpacity: 0.25,
    // shadowRadius: 3.84,
    //
    // elevation: 4,
  } as ViewStyle,

  DropDownChildView: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    paddingHorizontal: 25,
    paddingVertical: 12,
    alignItems: 'center',
  } as ViewStyle,

  DropDownIcon: {
    justifyContent: 'flex-start',
  },

  DropDownText: {
    fontSize: 12,
    marginLeft: 10,
    fontFamily: fonts.regular,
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

  CrossIconStyle: {
    bottom: 40,
    position: 'absolute',
    alignSelf: 'center',
  },

  FlatListItem: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
  } as ViewStyle,

  FlatListView: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 370,
  } as ViewStyle,

  BlurStyle: {
    position: 'absolute',
    top: -30,
    left: -30,
    bottom: 0,
    right: 0,
    height: viewportHeight + 300,
    width: viewportWidth + 100,
  } as ViewStyle,

  NavigationTextNormal: {
    fontSize: 16,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    marginVertical: 20,
    textAlign: 'center',
  } as TextStyle,

  NavigationTextSelected: {
    fontSize: 20,
    color: colors.palette.white,
    marginVertical: 20,
    textAlign: 'center',
  } as TextStyle,

  FilterButtonsPanelWrapper: {
    flex: 1,
    justifyContent: 'space-between',
  } as ViewStyle,

  FilterButtonsPanelContainer: {
    marginVertical: 6,
    zIndex: 1,
  } as ViewStyle,

  HitSlop: {
    top: 4,
    bottom: 4,
    left: 4,
    right: 4,
  },

})
