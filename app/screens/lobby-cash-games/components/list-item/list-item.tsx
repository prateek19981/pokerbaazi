import React, { memo } from 'react'
import { Image, Text, View } from 'react-native'

import { CardView } from '../../../../components'

import styles from './list-item.styles'
import Presets from './list-item.presets'
import { ListItemProps } from './list-item.props'
import { convertNumberToCommasKLC } from '../../../../utils/klc-converter'

const blindsIcon = require('./assets/cash-games-blinds-icon.png')
const playersIcon = require('./assets/cash-games-players-icon.png')
const buyInIcon = require('./assets/cash-games-buy-in-icon.png')

const gameVariantLabels = [
  { key: '1', title: 'Hold\'em' },
  { key: '2', title: 'PLO' },
  { key: '17', title: '5 PLO' },
  { key: '18', title: 'Texas 6+' },
]

const ListItemComponent: React.FunctionComponent<ListItemProps> = props => {
  const { item, onPress, isPlaceholder } = props

  const getGameVariant = (gameId) => {
    const label = gameVariantLabels.find((item) => item.key === gameId + '')
    return label ? label.title : ''
  }

  const getContentValue = (item) => {
    if (item) {
      return (convertNumberToCommasKLC(item.smallBlind, true, false, false) / convertNumberToCommasKLC(item.bigBlind, true, false, false))
    } else {
      return 0
    }
  }

  return (
    <View
      style={styles.Wrapper}
    >
      <View
        style={styles.CardView}
      >
        <CardView onPress={() => onPress(item)}>
          <View style={styles.ContentContainer}>
            {!isPlaceholder && (
              <>
                <View style={styles.TopContent}>
                  <Image
                    style={styles.ContentIcon}
                    source={blindsIcon}
                  />
                  <Text style={styles.ContentValue}>
                    {getContentValue(item)}
                  </Text>
                  <Text style={styles.ContentText}>Blinds</Text>
                </View>
                <View style={styles.MiddleContent}>
                  <Image
                    style={styles.ContentIcon}
                    source={playersIcon}
                  />
                  <Text style={styles.ContentValue}>
                    {item && item.playersCount}
                    {item && item.playersCount > 0 && '+'}
                  </Text>
                  <Text style={styles.ContentText}>Playing</Text>
                </View>
                <View style={styles.BottomContent}>
                  <Image
                    style={styles.ContentIcon}
                    source={buyInIcon}
                  />
                  <Text
                    style={styles.ContentValue}>{item && convertNumberToCommasKLC(item.minBuyIn, true, false, false)}</Text>
                  <Text style={styles.ContentText}>Min Buy-in</Text>
                </View>
              </>
            )}
          </View>
        </CardView>
      </View>
      {!isPlaceholder && (
        <View style={[styles.GameTypeBadge, Presets[item.gameId]]}>
          <Text style={styles.GameTypeBadgeText}>{item && getGameVariant(item.gameId).toUpperCase()}</Text>
        </View>
      )}
    </View>
  )
}

export const ListItem = memo(ListItemComponent)
