interface TabItemType {
    name: string
    component: string
    options: ObjectType
  }
  interface ExtraParamsType {
    lang?: string
    title?: string
    headerColor?: string
    showGeneric?: boolean
    startTime?: string
    endTime?: string
    width?: string
    height?: string
  }
  interface RedirectionParamsType {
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
    browserHeaderName?: string
    showHeader?: '0' | '1' | boolean
    extraParams: ExtraParamsType
    data?: ObjectType
  }
  interface DeeplinkNavigationDataType {
    redirectionType?: string
    name?: string
    key?: string
    buttonText?: string
    label?: string
    description?: string
    image?: string
    imageUri?: string
    mainTitle?: string
    event?: string
    redirectionParams?: RedirectionParamsType
    height?: number
    width?: number,
    type?: string
    eventName?: string
    eventParams?: ObjectType
    videoIsPlaying?: boolean
    items?: DeeplinkNavigationDataType[]
  }
  interface NavigationType {
    key?: string
    index?: number
    routeNames?: any
    history?: any
    routes?: any
    type?: string
    stale?: false
    dispatch?: FunctionType
    goBack?: () => void
    navigate: (screenName: string, params?: ObjectType) => void
    push?: (screenName: string, params?: ObjectType) => void
  }
