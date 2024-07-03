import React from 'react'
import { CustomImage, CustomTouchableOpacity } from '@components'
import { styles } from './m-site-section-video.styles'
import { View } from 'react-native'

interface MSiteVideoTabProps {
  section: any
  navigateTo: FunctionType
}

export const MSiteVideoTab: React.FC<MSiteVideoTabProps> = (props) => {
  const { section, navigateTo } = props
  if (section.thumbnailUrl) {
    return (
      <View style={[styles.Container, section.videoStyle?.container]}>
        <CustomTouchableOpacity
          onPress={() => navigateTo(section.sectionRedirection)}
        >
          <CustomImage
            source={{ uri: section.thumbnailUrl || '' }}
            style={[styles.VideoImage, section.videoStyle?.videoImage]}
            resizeMode={'cover'}
          />
        </CustomTouchableOpacity>
      </View>
    )
  }
  return null
}
