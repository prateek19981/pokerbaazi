import React from 'react'
import { Device } from '@baazi-games/rn-utils-device'
import { useStores } from '@models'
import { getImage } from '@assets'

import { observer } from 'mobx-react-lite'
import { AnimationType, CustomImage, CustomPressable } from '../custom-native-components'
import { styles } from './aic-drawer-tile.styles'
import { FadeIn } from 'react-native-reanimated'

interface IAICDrawerTilesProps {
  onPress: () => void
}

export const AICDrawerTile = observer((props: IAICDrawerTilesProps) => {
  const { onPress } = props

  const store = useStores()
  const { aicMemberData } = store.AICStore
  const { isAicEnabled } = store.AppStaticConfigStore.aicConfig

  if (Device.isFull && (aicMemberData?.aicMember || isAicEnabled)) {
    return (
      <CustomPressable
        useRn={false}
        animated={true}
        entering={FadeIn}
        animationType={AnimationType.OPACITY}
        testID={'lobby-drawer-aic-tile'}
        style={styles.AICBannerContainer}
        onPress={onPress}
      >
        <CustomImage source={getImage('image_aic_drawer_banner')} style={styles.AICBanner} />
      </CustomPressable>
    )
  }

  return null
})
