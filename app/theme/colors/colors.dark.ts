import { palette } from '../palette'
import { Device } from '@utils'
import { pokerTableColors } from './poker-table/colors.pokertable'

const darkColorsSchool = Device.isSchool ? require('./school/colors.dark.school').darkColors : {}
const darkColorsFree = Device.isFree ? require('./free/colors.dark.free').darkColors : {}
/**
 * Roles for colors.  Prefer using these over the palette.  It makes it easier
 * to change things.
 *
 * The only roles we need to place in here are the ones that span through the app.
 *
 * If you have a specific use-case, like a spinner color.  It makes more sense to
 * put that in the <Spinner /> assets.
 */
export const darkColors = {

  /**
   * The palette is available to use, but prefer using the name.
   */
  palette,

  /**
   * A helper for making something see-thru. Use sparingly as many layers of transparency
   * can cause older Android devices to slow down due to the excessive compositing required
   * by their under-powered GPUs.
   */
  transparent: 'rgba(0, 0, 0, 0)',

  /**
   * The screen background.
   */
  background: palette.white,

  /**
   * The main tinting color.
   */
  primary: palette.orange,

  /**
   * The main tinting color, but darker.
   */
  primaryDarker: palette.orangeDarker,

  /**
   * A subtle color used for borders and lines.
   */
  line: palette.offWhite,

  /**
   * The default color of text in many components.
   */
  text: palette.white,

  /**
   * Secondary information.
   */
  dim: palette.lightGrey,

  /**
   * Error messages and icons.
   */
  error: palette.angry,

  /**
   * Storybook background for Text stories, or any stories where
   * the text color is color. Text, which is white by default, and does not show
   * in Stories against the default white background
   */
  storybookDarkBg: palette.black,

  /**
   * Storybook text color for stories that display Text components against the
   * white background
   */
  storybookTextColor: palette.black,

  /**
   Custom App Colors
   */

  headerColor: palette.black00,
  headerColorAlternate: palette.blue1CF2,
  headerColorGuest: palette.black00,
  headerTitleColor: palette.white,
  headerTitleColorAlternate: palette.white,

  screenBackgroundColorLow: palette.black0F,
  screenBackgroundColorHigh: palette.black0F,
  screenBackgroundColorGuest: palette.black0F,
  screenHeadingTextColor: palette.white,

  cardViewSectionHeaderLabelColor: palette.white,
  cardViewSectionHeaderValueColor: palette.white,
  cardViewBackgroundColor: palette.black1618,
  cardViewPrimaryLabelColor: palette.grayF7,
  cardViewSecondaryLabelColor: palette.greyB3,
  cardViewPrimaryValueColor: palette.white,
  cardViewArrowColor: palette.greyA2,
  cardViewSeparatorColor: palette.black00,

  customButtonBorderColor: palette.white,
  customButtonTextColor: palette.white,

  inverseBlueWhiteColor: palette.white,
  inverseBlackWhiteColor: palette.white,
  inverseWhiteBlackColor: palette.black00,
  shadowColor: palette.black00,

  toolTipContainerBackgroundColor: palette.black00,
  toolTipPointerColor: palette.black00,
  toolTipTextColor: palette.white,

  genericErrorComponentTitleColor: palette.white,
  genericErrorComponentInfoColor: palette.white,

  filterBackgroundColor: palette.transparent,
  filterInactiveBorderColor: palette.grey36,
  filterActiveBorderColor: palette.blue5A,
  numberOfFiltersBackgroundColor: palette.white,
  numberOfFiltersTextColor: palette.black00,
  filtersButtonBackgroundColor: palette.black2EE6,
  filtersButtonActiveBackgroundColor: palette.black2EE6,
  filtersButtonInactiveBackgroundColor: palette.black35,
  filterInactiveTextColor: palette.grey9E,
  filterActiveTextColor: palette.whiteEA,
  filterCrossColor: palette.white,
  filterIconColor: palette.whiteEA,
  filterActiveBackgroundColor: palette.black00,

  tabBarBackgroundColor: palette.black00,
  tabBarActiveTextColor: palette.white,
  tabBarInactiveTextColor: palette.grey9E,
  tabBarActiveIndicatorColor: palette.white,
  tabBarInactiveIndicatorColor: palette.transparent,

  bottomTabNavigatorBackgroundColor: palette.blue1CF2,
  bottomTabNavigatorIconColorActive: palette.white,
  bottomTabNavigatorIconColorInactive: palette.gray,

  tournamentSectionHeaderTextColor: palette.white,
  tournamentSectionHeaderIconColor: palette.white,

  loaderColor: palette.black,
  inverseLoaderColor: palette.white,
  paginationDotsColor: palette.white,

  scrollIndicatorColor: palette.blueDB,
  scrollIndicatorBackgroundColor: palette.grey454,

  tooltipColor: palette.blue01FF,

  pokerShotsPrimaryColor: palette.purple1F,

  ...darkColorsFree,
  ...darkColorsSchool,
  ...pokerTableColors,
}
