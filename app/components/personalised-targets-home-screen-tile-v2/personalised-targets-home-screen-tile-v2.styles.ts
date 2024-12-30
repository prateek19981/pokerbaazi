import { StyleSheet } from 'react-native'

import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any) => StyleSheet.create({
  Container: {
    backgroundColor: colors.palette.blue67,
    paddingVertical: 12
  },
  HeaderContainer: {
    marginHorizontal: 9,
    flexDirection: 'row',
    alignItems: 'center'
  },
  BackgroundImage: {
    position: 'absolute',
    top: 5,
    bottom: 11,
    width: Device.screenWidth
  },
  PtImage: {
    width: 45,
    height: 42
  },
  HeaderText: {
    fontSize: 16,
    color: colors.palette.greyE9E,
    fontFamily: fonts.semibold,
    marginLeft: 8
  },
  ItemContainer: {
    marginHorizontal: 16,
    marginTop: 12
  },

  RightIcon: {
    transform: [{ rotate: '90deg' }],
    marginLeft: 4
  },

  AllTargetsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 14
  },
  AllTargetsText: {
    fontSize: 12,
    color: colors.palette.greyE9E
  }

})
