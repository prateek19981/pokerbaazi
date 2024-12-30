import { StyleSheet } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any) => StyleSheet.create({
  PersonalisedTileContainer: {
    borderRadius: 8,
    margin: 5,
    marginLeft: 22
  },
  PersonalisedTileBackground: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 8,
    borderRadius: 8
  },
  RightArrowIcon: {
    marginLeft: 12,
    height: 18,
    width: 20,
    marginTop: 10
  },
  TargetIcon: {
    height: 42,
    width: 40
  },
  HeaderText: {
    color: colors.palette.white,
    fontFamily: fonts.bold,
    fontSize: 12,
    marginBottom: 4
  },
  DescriptionText: {
    color: colors.palette.greyE9E,
    fontSize: 10
  },
  TextContainer: {
    marginLeft: 8
  },
  RowCenter: {
    flexDirection: 'row',
    alignItems: 'center'
  },

  RightIcon: {
    transform: [{ rotate: '90deg' }],
    marginLeft: 4
  },
  BackgroundImage: {
    position: 'absolute',
    top: 4,
    left: 9,
    right: 4,
    bottom: 3
  }
})
