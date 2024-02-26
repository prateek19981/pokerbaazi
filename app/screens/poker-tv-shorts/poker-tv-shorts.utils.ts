import { YOUTUBE_SHORTS_FRAME_HEIGHT } from '@constants'

export const getItemLayout = (_, index) => ({
  length: YOUTUBE_SHORTS_FRAME_HEIGHT,
  offset: YOUTUBE_SHORTS_FRAME_HEIGHT * index,
  index,
})

export const keyExtractor = (item) => `${item?.id}${item?.youtubeId}`
