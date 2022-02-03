import { StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@theme'


export const styles= StyleSheet.create({
  noWinningHeaderIcon: {
    width: 48,
    height: 48
  },
  imageBgContentContainer: {
    flexDirection: 'row',
    padding: 12,
    width: '100%'
  },
  imageBgImageStyle: {
    borderRadius: 8,
  },
  winningBGImageStyle: {
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8
  },
  imageBgStyle: {
    height: 72,
  },
  imageBigBgStyle: {
    height: 86,
  },
  tileFooter: {
    flexDirection: 'row',
    backgroundColor: colors.palette.white,
    height: 32,
    borderBottomLeftRadius: 8,
    borderBottomEndRadius: 8,
    justifyContent: 'center',
    alignItems: 'center'
  },
  winningTileFooter: {
    flexDirection: 'row',
    backgroundColor: colors.palette.blue04,
    height: 32,
    borderBottomLeftRadius: 8,
    borderBottomEndRadius: 8,
    justifyContent: 'center',
    alignItems: 'center'
  },
  noWinningPlayEarnText: {
    color: colors.palette.blue04,
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 16.8
  },
  container: {
    height: 104,
    marginHorizontal: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 20
  },
  winningFooterButtonContainer: {
    width: '50%',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%'
  },
  dailyEarningsText: {
    color: colors.palette.blue04,
    fontSize: 14,
    lineHeight: 24,
    fontWeight: '500',
    marginLeft: 3.5
  },
  dailyEarningsIcon:{
    width: 27,
    height: 19.5
  },
  dailyEarningsContainer:{
    flexDirection: 'row',
    width: 80,
    height: 26,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 13,
    borderRadius: 4,
    backgroundColor: colors.palette.blueDCF
  },
  winningSubTitleText: {
    fontSize: 10,
    fontWeight: '400',
    lineHeight: 12,
    color: colors.palette.white,
    marginTop: 8,
  },
  titleText: {
    fontSize: 16,
    fontWeight: '500',
    lineHeight: 19.2,
    color: colors.palette.white
  },
  winningTitleContainer: {
    marginLeft: 16,
    marginRight: 22,
    marginVertical: 2,
    width: 150,
  },
  winningHeaderIcon: {
    width: 56,
    height: 54
  },
  noWinningSubTitleText: {
    fontSize: 12,
    fontWeight: '400',
    lineHeight: 16,
    color: colors.palette.white,
  },
  noWinningTitleContainer: {
    marginLeft: 12,
    marginRight: 28,
    marginVertical: 10
  },
  sectionBannerShadow: {
    borderRadius: 20,
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  } as ViewStyle,

  noWinningContainerView: {
    width: '100%'
  },
  winningDateContainer: {
    width: 225,
    height: 20,
    backgroundColor: colors.palette.purpleE4,
    borderRadius: 4,
    padding: 4,
    justifyContent: 'center',
    alignItems: 'flex-start'
  },
  winningHeaderText: {
    fontSize: 10,
    lineHeight: 12
  },
  winningHeaderDateContainer :{
    fontWeight: '500',
    fontSize: 10,
    lineHeight: 12
  },
  myWinningsText: {
    fontSize: 10,
    lineHeight: 12,
    color: colors.palette.white
  },
  myWinningDetailContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  },
  moneyImage: {
    width: 16,
    height: 16
  },
  myWinnings: {
    fontSize: 18,
    lineHeight: 21.6,
    color: colors.palette.white,
    marginLeft: 4
  }
})
