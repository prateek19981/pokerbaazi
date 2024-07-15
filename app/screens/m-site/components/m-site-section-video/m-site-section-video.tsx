import React from 'react'
import { View } from 'react-native'

import { CustomImage, CustomTouchableOpacity } from '@components'

import { styles } from './m-site-section-video.styles'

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
            contentFit={'cover'}
          />
        </CustomTouchableOpacity>
      </View>
    )
  }
  return null
}
