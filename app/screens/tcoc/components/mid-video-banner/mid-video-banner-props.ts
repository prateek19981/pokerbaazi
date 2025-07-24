
export interface Season {
  id: string
  videoUri: string
  thumbnailUri: string
  playerName: string
  playerLocation: string
  prizePoolWon: string
  wonAmount: string
  title: string
}

export interface VideoBannerInterface {
  source: string
  testID: string
  isYtVideo?: boolean
  title: string
  description: string
  isMidVideoBannerVisible: boolean
  seasons: Season[]
}
