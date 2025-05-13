import { TextStyle } from 'react-native'
import { createStyleSheet, fonts } from '@theme'

export const makeStyles = createStyleSheet((colors) => ({
  PersonalisedTileContainer: {
    borderRadius: 8,
    marginTop: 12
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
    fontFamily: fonts.semibold,
    fontSize: 12
  } as TextStyle,
  DescriptionText: {
    marginTop: 4,
    color: colors.palette.greyE9E,
    fontSize: 11,
    fontFamily: fonts.medium
  },
  TextContainer: {
    marginLeft: 8,
    flex: 1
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
}))
