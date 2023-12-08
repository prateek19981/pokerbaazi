import React, { memo } from 'react'
import { View } from 'react-native'
import { images } from '@utils'
import { CustomImage, CustomText } from '@components'

import { styles } from './chat-blocked-component.style'

export const ChatBlockedComponent = memo(() => {

  return (
    <View style={styles.ChatBlock}>
      <CustomImage source={images.image_block_sign} style={styles.BlockSignImage}/>
      <View style={styles.ChatBlockContainer}>
        <CustomText style={styles.BlockTitle}>You have been blocked due to misconduct</CustomText>
        <CustomText style={styles.BlockDescription}>Please contact player relations</CustomText>
      </View>
    </View>
  )
})
