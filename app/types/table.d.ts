
type CardType =  'CBH'| 'folded'| 'CB'| '2C'| '3C'| '4C'| '5C'| '6C'| '7C'| '8C'| '9C'| 'TC'| '10C'| 'AC'| 'JC'| 'KC'| 'QC'| '2D'| '3D'| '4D'| '5D'| '6D'| '7D'| '8D'| '9D'| 'TD'| '10D'| 'AD'| 'JD'| 'KD'| 'QD'| '2H'| '3H'| '4H'| '5H'| '6H'| '7H'| '8H'| '9H'| 'TH'| '10H'| 'AH'| 'JH'| 'KH'| 'QH'| '2S'| '3S'| '4S'| '5S'| '6S'| '7S'| '8S'| '9S'| 'TS'| '10S'| 'AS'| 'JS'| 'KS'| 'QS'| ''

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

type HandType = {
  handId: string
  startDateTime: string
  playerCards: CardType[]
  tableRit: boolean
  tableRit2: boolean
  tableCards: CardType[]
  tableRitCards: CardType[]
  tableRit2Cards: CardType[]
  doubleBoardCards: CardType[]
  winLoss: number
  miniGameType: number
  smallBlind: number
  bigBlind: number
  evAmount: number
  splashAmount: number
  megaSplashDropped: boolean
  bombAnte: number
  isBombPot: boolean
  isInteractive: boolean
  evUsed: boolean
  splashDropped: boolean
}
