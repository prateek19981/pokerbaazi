import React, { memo } from 'react'
import { Text, View } from 'react-native'
import { CardView } from '@components'
import { styles } from './game-list-item.styles'
import Presets from './game-list-item.presets'
import { ListItemProps } from './game-list-item.props'
import { convertNumberToCommasKLC, images } from '@utils'
import { CustomImage } from '../custom-image/custom-image'

const blindsIcon = images['image_cash_games_blinds_icon']
const playersIcon = images['image_cash_games_players_icon']
const buyInIcon = images['image_cash_games_buy_in_icon']

const GameListItemComponent: React.FunctionComponent<ListItemProps> = (props) => {
  const { item, onPress, isPlaceholder } = props
  const {
    id = 0,
    gameId = 0,
    coinType = 0,
    bigBlind = 1,
    smallBlind = 1,
    playersCount = 0,
    minBuyIn = 0,
    gameTitle
  } = item

  const getContentValue = (item) => {
    if (item) {
      return (`${convertNumberToCommasKLC(smallBlind, true, false, false)}/${convertNumberToCommasKLC(bigBlind, true, false, false)}`)
    } else {
      return 0
    }
  }

  return (
    <View style={styles.Container}>
      <CardView
        isTouchable={true} shadowRatio={0.1} onPress={() => onPress(item)}
        style={styles.CardView}
      >
        <View style={styles.ContentContainer}>
          {!isPlaceholder && (
            <>
              <View style={styles.TopContent}>
                <CustomImage
                  style={styles.ContentIcon}
                  source={blindsIcon}
                />
                <Text style={styles.ContentValue}>
                  {getContentValue(item)}
                </Text>
                <Text style={styles.ContentText}>Blinds</Text>
              </View>
              <View style={styles.MiddleContent}>
                <CustomImage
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
                <CustomImage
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
          <Text style={styles.GameTypeBadgeText}>{gameTitle}</Text>
        </View>
      )}
    </View>
  )
}

export const GameListItem = memo(GameListItemComponent)
