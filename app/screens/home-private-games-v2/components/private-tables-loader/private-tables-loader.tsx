import React from 'react'
import { styles } from './private-tables-loader.styles'
import { CustomShimmerPlaceholder, LoadProgress } from '@components'
import { config } from '@config'
import { View } from 'react-native'

export const PrivateTablesLoader = () => {
  return (
    <View style={styles.Container}>
      {config.ENABLE_SHIMMER_PLACEHOLDER
        ? <CustomShimmerPlaceholder count={7} style={styles.ShimmerPlaceholder} containerStyle={styles.ShimmerPlaceholderContainer} />
        : <LoadProgress visible={true} />
      }
    </View>
  )
}
