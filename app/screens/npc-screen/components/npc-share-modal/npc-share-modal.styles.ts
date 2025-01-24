import { createStyleSheet } from '@theme'
import { ViewStyle } from 'react-native'
import { fonts } from '@theme'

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
  MainContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
    backgroundColor: colors.palette.black00
  },
  ModalStyle: {
    overflow: 'hidden'
  } as ViewStyle,
  HeaderText: {
    fontSize: 20,
    lineHeight: 24,
    fontFamily: fonts.semibold,
    textAlign: 'center',
    marginTop: 39,
    marginBottom: 27,
    color: colors.palette.yellowE1C
  },
  Avatar: {
    width: 140,
    height: 130,
    marginBottom: 16
  },
  UserNameText: {
    fontSize: 16,
    lineHeight: 19,
    fontFamily: fonts.bold,
    textAlign: 'center',
    color: colors.palette.white
  },
  MedalText: {
    fontSize: 14,
    lineHeight: 17,
    fontFamily: fonts.medium,
    textAlign: 'center',
    color: colors.palette.greyD3D
  },
  LocationText: {
    fontSize: 14,
    lineHeight: 17,
    fontFamily: fonts.medium,
    textAlign: 'center',
    color: colors.palette.greyD3D,
    paddingVertical: 4
  },
  ButtonTitle: {
    fontSize: 16,
    lineHeight: 19,
    fontFamily: fonts.bold,
    textAlign: 'center',
    color: colors.palette.black00,
    paddingVertical: 14.5
  },
  ButtonContainer: {
    backgroundColor: colors.palette.yellowE1C,
    width: '100%',
    borderRadius: 8,
    marginBottom: 34,
    marginTop: 22
  },
  MiddleContainer: {
    alignItems: 'center',
    justifyContent: 'center'
  },
  MedalWrapper: {
    flexDirection: 'row',
    marginRight: 4
  },
  MedalIcon: {
    width: 20,
    height: 22
  }
}))
