import { ImageStyle, TextStyle, ViewStyle } from 'react-native'
import { colors } from "../../../theme";

export const internetConnectionModalStyles = {
  Wrapper: {
    flexDirection: 'row',
    backgroundColor: colors.palette.greyE5,
  } as ViewStyle,

  ModalStyle: {
    justifyContent: 'flex-end',
    margin: 0,
  } as ViewStyle,

  SlowConnectionImage: {
    resizeMode: 'contain',
    width: 150,
  } as ImageStyle,

  SlowConnectionTitle: {
    fontSize: 16,
    fontFamily: 'FiraSans-Medium',
    color: colors.palette.grey61,
    lineHeight: 30,
  } as TextStyle,

  SlowConnectionSubTitle: {
    fontSize: 12,
    fontFamily: 'FiraSans-Regular',
    color: colors.palette.grey97,
  } as TextStyle,

  CloseIconContainer: {
    width: 25,
  } as ViewStyle,

  CloseButton: {
    marginVertical: 11,
  } as ImageStyle,

  SlowConnectionTitleContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
  } as ViewStyle,
}
