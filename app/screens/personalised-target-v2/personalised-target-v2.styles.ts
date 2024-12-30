import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'

import { fonts } from '@theme'

export const makeStyles = (colors: any) => StyleSheet.create({
  Container: {
    flex: 1
  },
  HeaderImageContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 6
  },
  HeaderText: {
    fontSize: 20,
    fontFamily: fonts.bold,
    color: colors.palette.white
  },
  HeaderContainer: {
    paddingHorizontal: 16,
    backgroundColor: colors.palette.blue67,
    paddingVertical: 10,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16
  },
  TotalEarnedButtonsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20
  },
  TotalEarnedContainer: {
    backgroundColor: colors.palette.blue177,
    borderRadius: 8,
    borderColor: colors.palette.blueD1,
    flex: 1,
    paddingHorizontal: 12,
    paddingVertical: 8
  },
  TotalEarnedText: {
    fontSize: 12,
    color: colors.palette.greyD3D,
    marginTop: 4
  },

  RightIcon: {
    transform: [{ rotate: '90deg' }],
    marginLeft: 4
  },

  SlideAnimation: {
    backgroundColor: colors.palette.white,
    opacity: 0.3
  },

  TotalEarnedValue: {
    fontSize: 24,
    fontFamily: fonts.bold,
    color: colors.palette.white
  },
  TitleBackgroundImage: {
    width: 93,
    height: 97,
    position: 'absolute'
  },
  TargetIllustrationImage: {
    width: 120,
    height: 106
  },
  CashMoneyIcon: {
    width: 24,
    height: 30,
    marginRight: 10
  },
  TicketsIcon: {
    width: 30,
    height: 30,
    marginRight: 10
  },
  RowCenter: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  EmptyGap: {
    width: 16
  },
  AllRewardsButton: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
    marginBottom: 3,
    flexDirection: 'row'
  },
  AllRewardsText: {
    fontSize: 12,
    color: colors.palette.greyD3D
  }
})
