import { Device } from '@utils'
import React, { memo, useMemo } from 'react'
import {
  CustomTouchable,
  CustomText,
  CustomView,
  CustomImageBackground,
  AnimationType
} from '@components'

import { styles } from './poker-tv-video-tile.styles'
import { observer } from 'mobx-react-lite'
import { ViewProps } from 'react-native'
import { SVGS } from '@assets'

export interface PokerTvVideoTileProps {
  item?: object
  progress?: number
  duration?: string
  showProgress?: boolean
  onOverlayPress?: () => void
}
export  interface ProgressProps {
  showProgress: boolean
  progressValue: number
}

const Progress = memo((props: ProgressProps) => {
  const { progressValue = 0, showProgress = false } = props
  const progressWidth = {
    width: `${progressValue}%`
  } as ViewProps

  if (!showProgress || !progressValue) { return <></> }
  return (
    <CustomView style={styles.TotalProgress}>
      <CustomView style={[styles.CurrentProgress, progressWidth]} />
    </CustomView>
  )
})
export const PokerTvVideoTile: React.FunctionComponent<PokerTvVideoTileProps> = observer((props) => {
  const {
    item,
    progress = 0,
    showProgress = false,
    onOverlayPress = null
  } = props

  const animationType = useMemo(() => Device.isIOS ? AnimationType.PRESS : AnimationType.OPACITY, [])

  return (
    <CustomTouchable
      style={styles.ContentContainer}
      onPress={onOverlayPress}
      useRn={Device.isIOS}
      animated={Device.isIOS}
      animationType={animationType}
      activeOpacity={0.6}
    >
      <CustomImageBackground style={styles.VideoBGImageContainer} source={{ uri: item?.thumbnailUrl }} resizeMode={'cover'} >
        <CustomView style={styles.CardTimingDetails}>
          <SVGS.TvPlay height={24} width={24} style={styles.BigPlayVideoIcon} />
        </CustomView>
        <Progress showProgress={showProgress} progressValue={progress} />
      </CustomImageBackground>
      <CustomView style={styles.VideoDetailsContainer}>
        <CustomText numberOfLines={1} style={styles.VideoTitle}>{item?.title}</CustomText>
        {progress ?
          <CustomText style={styles.VideoDuration}>{item?.videoDuration}</CustomText>
          : (
            <CustomView style={styles.VideoDurationContainer}>
              <CustomText style={styles.VideoDurationNormal}>{item?.videoDuration}</CustomText>
            </CustomView>
          )}
      </CustomView>
    </CustomTouchable>
  )
})
