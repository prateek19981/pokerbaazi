import { palette } from '@theme'

type ColorPalette = typeof palette

type ColorsType = {
  palette: ColorPalette
  transparent: string
  background: string
  primary: string
  primaryDarker: string
  line: string
  text: string
  dim: string
  error: string
  storybookDarkBg: string
  storybookTextColor: string
  headerColor: string
  headerColorAlternate: string
  headerColorGuest: string
  headerTitleColor: string
  headerTitleColorAlternate: string
  screenBackgroundColorLow: string
  screenBackgroundColorHigh: string
  screenBackgroundColorGuest: string
  screenHeadingTextColor: string
  cardViewSectionHeaderLabelColor: string
  cardViewSectionHeaderValueColor: string
  cardViewBackgroundColor: string
  cardViewPrimaryLabelColor: string
  cardViewSecondaryLabelColor: string
  cardViewPrimaryValueColor: string
  cardViewArrowColor: string
  cardViewSeparatorColor: string
  customButtonBorderColor: string
  customButtonTextColor: string
  inverseBlueWhiteColor: string
  inverseBlackWhiteColor: string
  inverseWhiteBlackColor: string
  shadowColor: string
  toolTipContainerBackgroundColor: string
  toolTipPointerColor: string
  toolTipTextColor: string
  genericErrorComponentTitleColor: string
  genericErrorComponentInfoColor: string
  filterBackgroundColor: string
  filterInactiveBorderColor: string
  filterActiveBorderColor: string
  numberOfFiltersBackgroundColor: string
  numberOfFiltersTextColor: string
  filtersButtonBackgroundColor: string
  filtersButtonActiveBackgroundColor: string
  filtersButtonInactiveBackgroundColor: string
  filterInactiveTextColor: string
  filterActiveTextColor: string
  filterCrossColor: string
  filterIconColor: string
  filterActiveBackgroundColor: string
  tabBarBackgroundColor: string
  tabBarActiveTextColor: string
  tabBarInactiveTextColor: string
  tabBarActiveIndicatorColor: string
  tabBarInactiveIndicatorColor: string
  bottomTabNavigatorBackgroundColor: string
  bottomTabNavigatorIconColorActive: string
  bottomTabNavigatorIconColorInactive: string
  tournamentSectionHeaderTextColor: string
  tournamentSectionHeaderIconColor: string
  loaderColor: string
  inverseLoaderColor: string
  paginationDotsColor: string
  scrollIndicatorColor: string
  scrollIndicatorBackgroundColor: string
  tooltipColor: string
  pokerShotsPrimaryColor: string
  [key: string]: string | ColorPalette
}
