import React from 'react'
import { ImageStyle, View, ViewStyle } from 'react-native'

import { CustomImage, CustomTouchableOpacity } from '@components'
import { useStores } from '@models'

import { styles } from './m-site-section-video.styles'

interface MSiteVideoTabProps {
  section: {
    sectionRedirection: string
    thumbnailUrl: string
    videoStyle: {
      container: ViewStyle
      videoImage: ImageStyle
    }
  }
  navigateTo: FunctionType
}

export const MSiteVideoTab: React.FC<MSiteVideoTabProps> = (props) => {
  const { section, navigateTo } = props

  const store = useStores()

  const handleVideoPress = (): void => {
    navigateTo(section.sectionRedirection)
    store.AudioPlayerStore.setPlaying(false)
  }

  if (section.thumbnailUrl) {
    return (
      <View style={[styles.Container, section.videoStyle?.container]}>
        <CustomTouchableOpacity
          onPress={handleVideoPress}
        >
          <CustomImage
            source={{ uri: section.thumbnailUrl || '' }}
            style={[styles.VideoImage, section.videoStyle?.videoImage]}
            contentFit={'cover'}
          />
        </CustomTouchableOpacity>
      </View>
    )
  }
  return null
}
