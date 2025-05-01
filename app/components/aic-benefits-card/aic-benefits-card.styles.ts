import { StyleSheet } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors) => StyleSheet.create({
  InfoCardContainer: {
    backgroundColor: colors.palette.whiteF3,
    borderRadius: 8,
    flex: 1,
    marginVertical: 8,
    marginHorizontal: 8,
    paddingVertical: 16,
    paddingHorizontal: 16,
    height: 167
  },
  TitleText: {
    color: colors.palette.brownAE,
    fontSize: 18,
    fontFamily: fonts.bold
  },
  SubTitleText: {
    lineHeight: 17,
    color: colors.palette.grey373,
    fontSize: 14,
    fontFamily: fonts.semibold,
    marginRight: 3
  },
  InfoText: {
    color: colors.palette.gre7A7,
    fontSize: 14,
    fontFamily: fonts.medium,
    flex: 1,
    letterSpacing: -0.48,
    lineHeight: 18
  },
  TextContainer: {
    justifyContent: 'space-between',
    flex: 1
  },
  CardIconStyle: {
    width: 32,
    height: 32
  },
  EmptySpaceStyle: {
    width: 100,
    height: 32
  },
  AbsoluteIconStyle: {
    width: 100,
    height: 100,
    position: 'absolute',
    bottom: -5,
    right: -10
  },
  RowCenter: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  DetailContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between'
  },
  SubTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4
  },
  Flex: {
    flex: 1
  }
})
