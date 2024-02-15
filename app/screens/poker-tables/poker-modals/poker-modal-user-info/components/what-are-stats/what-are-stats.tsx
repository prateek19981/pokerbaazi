import React, { memo } from 'react'
import { CustomFastText, CustomImage, CustomTouchableOpacity, Icon } from '@components'
import { SHOTS_LOGO_HEIGHT, styles } from './what-are-stats.styles'
import { View } from 'react-native'
import { colors } from '@theme'
import { useStores } from '@models'
import { PokerGameUtils } from '../../../../poker-table-main/utils'

export interface WhatAreStatsProps {
  onPressWhatAreStats: FunctionType
  onPressShotsLogo: FunctionType
}
export const WhatAreStats = memo((props: WhatAreStatsProps) => {

  const { onPressWhatAreStats, onPressShotsLogo } = props

  const store = useStores()
  const { myCareerConfig } = store.AppStaticConfigStore

  const { shotsLogoUri = '', shotsLogoAspectRatio = 0, showWhatAreStats = false, whatAreStatsLink = '', whatAreStatsText = '' } = myCareerConfig

  if (!PokerGameUtils.showStatsHelper) {
    return null
  }

  return (
    <View style={styles.Container}>
      {(showWhatAreStats && whatAreStatsLink && whatAreStatsText)
        ? (
          <CustomTouchableOpacity onPress={onPressWhatAreStats} style={styles.WhatAreStats}>
            <View style={styles.WhatAreStatsPlayContainer}>
              <Icon name='media-play' size={8} color={colors.palette.white} />
            </View>
            <CustomFastText style={styles.WhatAreStatsText}>{myCareerConfig?.whatAreStatsText}</CustomFastText>
            <Icon name='ios-arrow-forward' size={15} color={colors.palette.white} />
          </CustomTouchableOpacity>
          )
        : null
      }
      {(shotsLogoUri && Number(shotsLogoAspectRatio))
        ? <CustomTouchableOpacity onPress={onPressShotsLogo}>
            <CustomImage source={{ uri: shotsLogoUri }} style={[styles.ShotsLogo, { width: SHOTS_LOGO_HEIGHT * Number(shotsLogoAspectRatio) }]}/>
          </CustomTouchableOpacity>
        : null
      }
    </View>
  )
})
