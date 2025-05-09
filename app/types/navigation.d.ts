type TabItemType = {
  name?: string
  component?: string
  options?: ObjectType
}

type RouteParamsType = {
  params?: {
    from: string
    goBackRoute: string
    goBackRouteParams: ObjectType
    gameListType: string
  }
}

type ExtraParamsType = {
  plotlineLayoutId?: string
  lang?: string
  title?: string
  headerColor?: string
  showGeneric?: boolean
  startTime?: string
  endTime?: string
  width?: string
  height?: string
  minVersion?: string
  maxVersion?: string
  videoWidth?: string
  videoHeight?: string
  videoUrl?: string
  superHoldem?: string
  flash?: string
  tournamentId?: string
  tournamentServerId?: string
  tournamentServerUrl?: string
  tournamentName?: string
  isNGE?: boolean
  showAlert?: string
  showCustomAlert?: string
  alertText?: string
  header?: string
  message?: string
  imageUri?: string
  alertImageStyle?: string
  footerText?: string
  fullBrowser?: string
  userIdList?: string
  imageResizeMode?: 'contain' | 'cover' | 'fill' | 'none'
  marginTop?: string
  marginBottom?: string
  marginLeft?: string
  marginRight?: string
  gameListType?: string
  screen?: string
  triggerEvent?: string | ObjectType
  buyInHigh?: string
  buyInLow?: string
  buyInMid?: string
  filters?: boolean
  categoryFeatured?: string
  categoryHideSatellites?: string
  categoryStarted?: string
  categoryUpcoming?: string
  formatAll?: string
  formatFreezeOut?: string
  formatKnockOut?: string
  formatLiveTournaments?: string
  formatMultiFlight?: string
  formatReBuyAddOn?: string
  formatReEntry?: string
  formatTimeBomb?: string
  formatWinTheButtons?: string
  gameTypePlo?: string
  gameTypeTexas?: string
  maxBuyIn?: string
  minBuyIn?: string
  sortBy?: string
  video?: ObjectType
  shortsItem?: ObjectType
  TARGET_ID?: number
  MILESTONE_ID?: number
  from?: string
  goBackRoute?: string | null
  goBackRouteParams?: string | null
  mSiteFileName?: string
  userId?: number
  userName?: string
}

type RedirectionParamsType = {
  gameType?: string
  subGameType?: string
  tournamentId?: string
  tournamentServerId?: string
  tournamentServerUrl?: string
  tournamentName?: string
  redirectionUrl?: string
  inviteCode?: string
  signUpCode?: string
  browserRedirection?: string
  fullBrowser?: string
  headerColor?: string
  headerFontSize?: number
  backgroundColor?: string
  browserHeaderName?: string
  showHeader?: '0' | '1' | boolean
  isNGE?: boolean
  /** @param isNGETournament - different keyName associated with BO params*/
  isNGETournament?: boolean
  extraParams?: ExtraParamsType
  data?: string | ObjectType
}

type DeeplinkNavigationDataType = {
  redirectionType?: string
  name?: string
  key?: string
  buttonText?: string
  label?: string
  description?: string
  image?: string
  imageUri?: string
  mainTitle?: string
  showNewTag?: boolean
  event?: string
  redirectionParams?: RedirectionParamsType
  height?: number
  width?: number
  borderRadius?: number
  type?: string
  eventName?: string
  eventParams?: ObjectType
  videoIsPlaying?: boolean
  items?: DeeplinkNavigationDataType[]
  startTime?: string
  endTime?: string
  userIdList?: string
  minVersion?: string
  maxVersion?: string
  wzrk_dl?: string
  disabled?: boolean
  count?: number
  showSupport?: boolean
  showAppInfo?: boolean
}

type NavigationType = {
  key?: string
  index?: number
  routeNames?: string[]
  history?: ObjectType[]
  routes?: ObjectType[]
  type?: string
  stale?: false
  dispatch?: FunctionType
  goBack?: () => void
  navigate: (screenName: string, params?: ObjectType) => void
  push?: (screenName: string, params?: ObjectType) => void
}

type RemoteMessageDataType = {
  notification?
  data
  messageId?: string
  sentTime?: number
}

// --------------------------------------------------------------------------------

interface TextStyleType {
  color?: string
  fontWeight?: string
  fontSize?: number
}

interface ViewStyleType {
  height?: number
  width?: number
}

interface SectionRedirectionType {
  redirectionAvailable?: boolean
  redirectionText?: string
  redirectionTextStyle?: TextStyleType
  redirectionContainerStyle?: ViewStyleType
  deeplinkParams?: DeeplinkNavigationDataType
}

interface HomeSectionType {
  key?: string
  order?: number
  newUserOrder?: number
  force?: boolean
  mainTitle?: string
  subTitle?: string
  mainTitleStyle?: TextStyleType
  subTitleStyle?: TextStyleType
  sectionRedirection?: SectionRedirectionType
  titleImageUrl?: string
  titleImageStyle?: ObjectType
  isTabView?: boolean
  isCarousel?: boolean
  itemsPerRow?: number
  itemShadow?: boolean
  marginRight?: number
  marginBottom?: number
  showTitle?: boolean
  buttonTextStyle?: ObjectType
  sectionHeight?: number
  marginTop?: number
  marginBottom?: number
  marginLeft?: number
  marginRight?: number
  screenMargin?: number
  itemHeight?: number
  itemWidth?: number
  touchableType?: string
  activeOpacity?: number
  isTabItem?: boolean
  isHorizontal?: boolean
  showCustomScrollbar?: boolean
  forceDimensionsOverride?: boolean
  showPlotlineWidgetOnTop?: boolean
  showPlotlineWidgetOnBottom?: boolean
  imageResizeMode?: 'contain' | 'cover' | 'fill' | 'none'
  itemBorderRadius?: number
  itemsKey?: string
  itemsContainerStyle?: ObjectType
  sectionStyle?: ObjectType
  paginationContainerStyle?: ObjectType
  paginationActiveDotStyle?: ObjectType
  paginationInActiveDotStyle?: ObjectType
  items?: HomeSectionType[]
}

interface LobbyDrawerSectionType {
  key?: string
  items?: DeeplinkNavigationDataType[]
}

type SocialMediaNavigationType = {
  key: string
  title: string
  imageUrl: string
  redirectionUrl: string
}
