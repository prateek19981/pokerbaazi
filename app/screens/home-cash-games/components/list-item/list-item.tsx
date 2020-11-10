import React, { memo } from 'react'
import { Image, Text, View } from 'react-native'

import { CardView } from '../../../../components'

import { styles } from './list-item.styles'
import Presets from './list-item.presets'
import { ListItemProps } from './list-item.props'
import { convertNumberToCommasKLC } from '@utils'
import { useStores } from '@models'
import { translate } from '../../../../i18n'

const blindsIcon = require('./assets/cash-games-blinds-icon.png')
const playersIcon = require('./assets/cash-games-players-icon.png')
const buyInIcon = require('./assets/cash-games-buy-in-icon.png')

const ListItemComponent: React.FunctionComponent<ListItemProps> = (props) => {
  const { item, onPress, isPlaceholder } = props
  const {
    id = 0,
    gameId = 0,
    coinType = 0,
    bigBlind = 1,
    smallBlind = 1,
    playersCount = 0,
    minBuyIn = 0,
  } = item

  const store = useStores()
  const getContentValue = (item) => {
    if (item) {
      return (`${convertNumberToCommasKLC(smallBlind, true, false, false)}/${convertNumberToCommasKLC(bigBlind, true, false, false)}`)
    } else {
      return 0
    }
  }

  if (item.coinType === 2) {

    return undefined
  } else {

    return (
      <View
        style={styles.Container}
      >
        <CardView
          isTouchable={true} shadowRatio={0.1} onPress={() => onPress(item)}
          style={styles.CardView}
        >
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
                    {item && playersCount}
                    {item && playersCount > 0 && '+'}
                  </Text>
                  <Text style={styles.ContentText}>Playing</Text>
                </View>
                <View style={styles.BottomContent}>
                  <Image
                    style={styles.ContentIcon}
                    source={buyInIcon}
                  />
                  <Text
                    style={styles.ContentValue}>{item && convertNumberToCommasKLC(minBuyIn, true, false, false)}</Text>
                  <Text style={styles.ContentText}>Min Buy-in</Text>
                </View>
              </>
            )}
          </View>
        </CardView>
        {!isPlaceholder && (
          <View style={[styles.GameTypeBadge, Presets[gameId]]}>
            <Text style={styles.GameTypeBadgeText}>{translate(`gameVariants.variant-${item.gameId}`).toUpperCase()}</Text>
          </View>
        )}
      </View>
    )
  }
}

export const ListItem = memo(ListItemComponent)
