import React, { FunctionComponent, useEffect } from 'react'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'

import { VideoHomeProps } from './video-home.props'

export const VideoHome: FunctionComponent<VideoHomeProps> = observer(() => {

  const store = useStores()

  const { videoUrl, videoEnabled, videoAspectRatio, videoPlayCount } = store.AppStaticConfigStore.homeVideoConfig
  const videoWidth = 200
  const videoHeight = Math.round(videoWidth / videoAspectRatio)

  useEffect(() => {
    if (videoEnabled && videoUrl) {
      if (videoUrl === store.AppStateStore.lastPlayedVideoUrl) {
        if (store.AppStateStore.videoPlayedCount < videoPlayCount) {
          store.AppStateStore.setShowVideoPlayer(true, videoUrl)
          store.AppStateStore.updateVideoPlayedCount()
        }
      } else {
        store.AppStateStore.updateVideoPlayedCount(true)
        store.AppStateStore.setShowVideoPlayer(true, videoUrl)
      }
    }
  }, [videoUrl])

  useEffect(() => {
    if (store.AppStateStore.showVideoPlayer && store.AppStateStore.lastPlayedVideoUrl) {
      store.AppStateStore.showFloatingVideoPlayer(true, store.AppStateStore.lastPlayedVideoUrl, videoWidth, videoHeight)
    }
  }, [store.AppStateStore.showVideoPlayer, store.AppStateStore.lastPlayedVideoUrl])

  return null

})
