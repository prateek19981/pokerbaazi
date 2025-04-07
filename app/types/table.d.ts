type OpenTableType = {
  tableId?: string | number
  id: string | number
  serverId?: number
  serverAddress?: string
  uniquePlayerId?: number
  isZoom?: boolean
  coinTypeId?: number
  newGameEngine?: boolean
  gameType?: string
  serverUrl?: string
  roomId: number | string
  tourneyId?: number
  numberOfSeats: number
  lobbyId: number
  gameId: number
  gameTitle?: string
  isSitOutDummyTable?: boolean
  isDummy?: boolean
  startingPlayerChips?: number
}

type TableBasicSettingType =  {
  showHandStrength: boolean
  showStackInBBCash: boolean
  showStackInBBTourney: boolean
  autoMuck: boolean
  sounds: boolean
  dealerVoice: boolean
  vibration: boolean
  runItMultipleTimes: boolean
  sortBySuit: boolean
  sortByRank: boolean
}

type TableBuyInSettingType = {
  defaultBuyInEnabled: boolean
  defaultBuyInPct: number
  autoTopUpEnabled: boolean
  autoTopUpValue: number
  autoTopUpStakeThreshold: number
}

type TableBettingSettingType = {
  preFlopFirst: number
  preFlopSecond: number
  preFlopThird: number
  bettingFirst: number
  bettingFirstNumerator: number
  bettingFirstDenominator: number
  bettingSecond: number
  bettingSecondNumerator: number
  bettingSecondDenominator: number
  bettingThird: number
  bettingThirdNumerator: number
  bettingThirdDenominator: number
}

type TableSettingsType = {
  tableBasicSettings: TableBasicSettingType
  tableBuyInSettings: TableBuyInSettingType
  tableBettingSettings: TableBettingSettingType
}

type TableBuyInSettingMenuType ={
  key: string
  sliderKey: string
  sliderMinKey?: string
  title: string
  info: string
  checkMessage?: string
  defaultBuyInPct?: number
  autoTopUpStakeThreshold?: number
  autoTopUpValue?: number
  desc?: string
  testID?: string
  infoText?: string
  minIntValue?: number
  maxIntValue?: number
  rangeValue?: number
  sliderId?: string
  toggleEvent: string
  tooltipEvent: string
  singleSlider: boolean
}

type TableBettingPreFlopSettingMenuType = {
  key: string
  label: string
  value: number
  isLast?: boolean
}

type TableBettingBetSettingMenuType = {
  key: string
  label: string
  numerator: number
  denominator: number
  numeratorKey: string
  denominatorKey: string
  isLast?: boolean
}

type BetOptionsConfigType = {
  label: string
  value: {
    numerator: number
    denominator: number
  }
}
