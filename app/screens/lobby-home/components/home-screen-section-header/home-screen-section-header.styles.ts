import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  SectionMainTitle: {
    fontSize: 18,
    marginHorizontal: 16,
    fontFamily: fonts.medium,
    fontWeight: '600',
    color: colors.palette.blue67
  } as TextStyle,

  SectionSubTitle: {
    fontSize: 14,
    marginTop: 6,
  } as TextStyle,

  SectionHeader: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'baseline',
    justifyContent: 'space-around',
  } as ViewStyle,

  SectionMainTitleContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  IconQuestion: {
    marginLeft: -6,
  },

  SectionHeaderTextContainer: {
    flex: 1,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    alignContent: 'space-between',
  } as ViewStyle,

  SectionHeaderRedirectionContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginRight: 6,
    marginTop: 4,
  } as ViewStyle,

  SectionRedirectionText: {
    fontSize: 14,
    marginRight: 8,
    color: isDark ? colors.palette.white : colors.palette.blue04,
  } as TextStyle,

  RedirectionIcon: {
    borderWidth: 1,
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',
    width: 16,
    height: 16,
    transform: [{ rotate: '180deg' }]
  } as ViewStyle,

  TitleImageStyle: {
    width: 50,
    height: 50,
    marginLeft: 16,
    marginRight: -16,
  },
})
