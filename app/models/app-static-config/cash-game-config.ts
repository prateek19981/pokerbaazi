export const cashGameConfig = {
  tagsEnabled: true,
  tagInfo: [
    {
      gameId: 0,
      bigBlind: 0,
      imageUrl: '',
      imageWidth: 0,
      imageHeight: 0,
    }
  ],
  buyInEnabled: false,
  buyInInfo: [
    {
      gameId: 1,
      bigBlind: 16,
      buyInPercent: 0
    },
    {
      gameId: 1,
      bigBlind: 4002,
      buyInPercent: 25
    },
    {
      gameId: 1,
      bigBlind: 5,
      buyInPercent: 0
    },
    {
      gameId: 1,
      bigBlind: 10,
      buyInPercent: 25
    },
    {
      gameId: 1,
      bigBlind: 25,
      buyInPercent: 50
    }
  ],
  beginnerTagsEnabled: false,
  beginnerTagInfo: [
    {
      gameId: 1,
      bigBlind: 1,
      zoom: false
    },
    {
      gameId: 1,
      bigBlind: 2,
      zoom: false
    },
    {
      gameId: 1,
      bigBlind: 5,
      zoom: false
    }
  ],
  funBannersEnabled: true,
  practiceTableConfig: {
    configId: 0,
    buyInAmount: 6000,
    gameType: 'Ring',
    bigBlind: 50,
    miniGameTypeId: 1,
    coinType: 2,
    autoJoinPracticeTableMinSessionCount: 10,
    autoJoinPracticeTableMinBuyInAmount: 6000,
  },
  ngeListingConfig: {
    autoJoinTables: [
      {
        gameId: 1,
        bigBlind: 2,
        coinTypeId: 1
      },
      {
        gameId: 1,
        bigBlind: 2,
        coinTypeId: 2
      },
      {
        gameId: 2,
        bigBlind: 2,
        coinTypeId: 1
      }
    ],
  },
  features: {
    enabled: false,
    featureConfig: [
      { gameId: 20, bigBlind: 100, lbPrize: 245000, rit: true, turbo: true, anonymous: true }
    ]
  },
  showBanners: true,
}
