
export interface VideoBannerInterface {
  source: string
  testID: string
  video: {
    thumbnailUri: string
    title: string
    videoUri: string
  }
  isYtVideo?: boolean
  ytVideo: {
    videoId: string
    thumbnailUri: string
  }
  title: string
  description: string
  backgroundImage: string
  isMidVideoBannerVisible: boolean
  params: {
    screenName: string
    extraParams: ObjectType
  }
}
