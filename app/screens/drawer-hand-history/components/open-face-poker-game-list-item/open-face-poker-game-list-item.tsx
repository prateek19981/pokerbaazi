import React from 'react'
import { View } from 'react-native'

import { CustomFastText, OFPHandHistoryCard } from '@components'
import { useTheme } from '@theme'
import { OFCGameVariantColorPresets, OFPGameType } from '@constants'

import { makeStyles } from './open-face-poker-game-list-item.styles'

export const OFPGameItem = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { gameType } = props

  return (
    <View style={styles.GameTypeContainer}>
      {gameType ? (
        <View style={styles.HeaderIconContainer}>
          <CustomFastText style={[styles.GameTypeTag, OFCGameVariantColorPresets[OFPGameType[gameType]]]}>
            {gameType.toUpperCase()}
          </CustomFastText>
        </View>
      ) : null}
      <OFPHandHistoryCard {...props} />
    </View>
  )
}
