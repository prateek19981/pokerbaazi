import { Linking, View } from 'react-native'
import React, { useRef } from 'react'
import { observer } from 'mobx-react-lite'

import { CustomImage, CustomTouchableOpacity } from '@components'
import { useStores } from '@models'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'

import { styles } from './social-media-icons.styles'

export const SocialMediaIcons = observer(() => {
  const store = useStores()
  const { socialMedia } = store.AppStaticConfigStore

  const onSocialMediaIconPress = useRef((item: SocialMediaNavigationType) => {
    trackEventCleverTap(TRACK_EVENTS.SOCIAL_MEDIA_ITEM_CLICK.replace('_ITEM_', item.key), store.AuthStore)
    Linking.openURL(item.redirectionUrl)
  }).current

  if (socialMedia?.length) {
    return (
      <View style={styles.IconContainer}>
        {
          socialMedia.map((item: SocialMediaNavigationType) => (
            <CustomTouchableOpacity key={item.key} onPress={() => onSocialMediaIconPress(item)} style={styles.SocialMediaIconContainer}>
              <CustomImage source={{ uri: item.imageUrl }} style={styles.SocialMediaIcon} />
            </CustomTouchableOpacity>
          ))
        }
      </View>
    )
  } else {
    return null
  }
})
