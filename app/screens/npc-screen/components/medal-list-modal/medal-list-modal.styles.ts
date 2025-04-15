import { createStyleSheet } from '@theme'
import { TextStyle, ViewStyle } from 'react-native'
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
    backgroundColor: colors.palette.black1A,
    width: '100%',
    paddingBottom: 34
  },
  HeaderContainer: {
    flexDirection: 'row',
    paddingVertical: 16,
    borderBottomWidth: 0.5,
    borderColor: colors.palette.gre7A7,
    marginBottom: 20,
    width: '100%',
    alignItems: 'center'
  },
  HeaderMedalImage: {
    width: 48,
    height: 32,
    marginRight: 16
  },
  HeaderText: {
    fontSize: 18,
    lineHeight: 24,
    fontFamily: fonts.semibold,
    color: colors.palette.white
  },
  MedalItemContainer: {
    marginHorizontal: 16,
    height: 42,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  SeparatorComponent: {
    marginVertical: 6,
    marginHorizontal: 16,
    borderBottomWidth: 0.5,
    borderColor: colors.palette.grey646
  },
  TournyName: {
    flex: 1,
    fontSize: 12,
    lineHeight: 15,
    fontFamily: fonts.medium,
    color: colors.palette.white
  } as TextStyle,
  MedalImage: {
    width: 24,
    height: 26
  },
  ListFooterComponent: {
    height: 16,
    alignItems: 'center'
  },
  ViewBox: {
    alignItems: 'center',
    flexDirection: 'row'
  },
  ViewBoxText: {
    marginRight: 4,
    fontSize: 10,
    fontFamily: fonts.medium,
    color: colors.palette.gold7F
  }
}))
