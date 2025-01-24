import { createStyleSheet } from '@theme'
import { ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = createStyleSheet((colors) => ({
  InfoModalContainer: {
    justifyContent: 'flex-end'
  } as ViewStyle,
  Dragger: {
    backgroundColor: colors.palette.white,
    height: 4,
    width: 52,
    alignSelf: 'center',
    marginTop: 8,
    marginBottom: 6,
    borderRadius: 16
  } as ViewStyle,
  ModalStyle: {
    overflow: 'hidden'
  } as ViewStyle,
  MainContainer: {
    backgroundColor: colors.palette.black00,
    paddingHorizontal: 16,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    maxHeight: Device.screenHeight * 0.7
  },
  FilterRowText: {
    marginLeft: 12,
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 12
  },
  FilterRow: {
    paddingVertical: 15,
    flexDirection: 'row',
    alignItems: 'center'
  },
  BottomBorder: {
    borderBottomColor: colors.palette.grey158,
    borderBottomWidth: 0.5
  },

  SearchBox: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 4
  } as ViewStyle,

  SearchBoxStyle: {
    borderLeftWidth: 0
  } as ViewStyle,

  InputTextStyle: {
    color: colors.palette.greyD3D,
    fontSize: 12,
    lineHeight: 15
  },
  SearchInputContainer: {
    justifyContent: 'center',
    borderColor: colors.palette.greyD3D,
    backgroundColor: colors.palette.blackH24
  } as ViewStyle,
  StatesText: {
    fontSize: 16,
    fontFamily: fonts.semibold,
    lineHeight: 24,
    color: colors.palette.white
  },
  ButtonWrapper: {
    gap: 16,
    flexDirection: 'row',
    alignItem: 'center',
    marginBottom: 34,
    marginTop: 20
  },
  ButtonTitleDisabled: {
    color: colors.palette.greyA6A
  },
  ButtonText: {
    color: colors.palette.white,
    fontSize: 16,
    fontFamily: fonts.medium,
    paddingVertical: 10
  },
  ButtonContainer: {
    borderColor: colors.palette.greyD3D,
    borderWidth: 1,
    borderRadius: 8,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  GreyBackground: {
    backgroundColor: colors.palette.greyD3D
  },
  GreyText: {
    color: colors.palette.greyA6A
  },
  BlackText: {
    color: colors.palette.black212
  },
  ScrollView: {
    height: Device.screenHeight * 0.5
  }
}))
