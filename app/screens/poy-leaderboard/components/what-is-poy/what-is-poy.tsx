import { Device } from '@baazi-games/rn-utils-device'
import { CustomImage, CustomText, CustomTouchableOpacity, CustomView } from '@components'
import { useTheme } from '@theme'
import { deeplinkNavigate } from '@utils'
import React, { useCallback } from 'react'
import { makeStyles } from './what-is-poy.styles'
import { useStores } from '@models'

export interface WhatIsPoyProps {
  title: string
  subtitle: string
  isVideoVisible: boolean
  videoImageUri: string
  videoImageRatio: number
  sectionRedirection?: ObjectType
  setWhatElementY: FunctionType
}
export const WhatIsPoy: React.FC<WhatIsPoyProps> = (props) => {
  const { title, subtitle, isVideoVisible, videoImageUri, videoImageRatio, sectionRedirection, setWhatElementY } = props
  const store = useStores()

  const onVideoPress = (): void => {
    store.AudioPlayerStore.setPlaying(false)
    if (sectionRedirection) {
      deeplinkNavigate(sectionRedirection)
    }
  }

  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const videoThumbStyle = {
    width: Device.screenWidth - 32,
    height: (Device.screenWidth - 32) * videoImageRatio
  }

  const onLayout = useCallback(
    (event) => {
      const { y, height } = event.nativeEvent.layout
      setWhatElementY({ y, height })
    },
    [setWhatElementY]
  )

  return (
    <CustomView style={styles.WhatIsPoy} onLayout={onLayout}>
      <CustomText style={styles.TitleText}>{title}</CustomText>
      <CustomText style={styles.SubText}>{subtitle}</CustomText>
      {isVideoVisible && (
        <CustomTouchableOpacity style={styles.VideoContainer} onPress={onVideoPress}>
          <CustomImage style={videoThumbStyle} source={{ uri: videoImageUri }} />
        </CustomTouchableOpacity>
      )}
    </CustomView>
  )
}
