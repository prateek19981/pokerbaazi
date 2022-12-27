import { StyleSheet, ViewStyle } from 'react-native'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  SectionBannerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  SectionBannersScrollableView: {
    marginTop: 16,
    paddingLeft: 16,
    flexGrow: 1,
    flexDirection: 'row',
  } as ViewStyle,

  SectionBannersScrollableVerticalView: {
    marginTop: 16,
    paddingLeft: 16,
    flexDirection: 'row',
    flexWrap: 'wrap',
  } as ViewStyle,

  SectionBannersScrollableVerticalViewOneItem: {
    justifyContent: 'center'
  } as ViewStyle,
})
