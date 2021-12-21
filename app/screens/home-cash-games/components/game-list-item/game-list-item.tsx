import React, { memo } from 'react'
import { Text, View } from 'react-native'

import { CardView, CustomImage } from '@components'
import { convertNumberToCommasKLC, images } from '@utils'
import { GameVariants } from '@constants'

import Presets from './game-list-item.presets'
import { ListItemProps } from './game-list-item.props'
import { makeStyles } from './game-list-item.styles'
import { useTheme } from '@theme'

const GameListItemComponent: React.FunctionComponent<ListItemProps> = (props) => {
  const { item, onPress, isPlaceholder } = props
  const {
    gameId = 0,
    bigBlind = 1,
    smallBlind = 1,
    playersCount = 0,
    minBuyIn = 0,
  } = item

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const getContentValue = (item) => {
    if (item) {
      return (`${convertNumberToCommasKLC(smallBlind, true, false, false, false)}/${convertNumberToCommasKLC(bigBlind, true, false, false, false)}`)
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
                <View style={styles.ContentIconContainer}>
                  <CustomImage
                    style={styles.ContentIcon}
                    source={images['image_cash_games_blinds_icon']}
                  />
                </View>
                <Text style={styles.ContentValue}>
                  {getContentValue(item)}
                </Text>
                <Text style={styles.ContentText}>Blinds</Text>
              </View>
              <View style={styles.MiddleContent}>
                <View style={styles.ContentIconContainer}>
                  <CustomImage
                    style={styles.ContentIcon}
                    source={images['image_cash_games_players_icon']}
                  />
                </View>
                <Text style={styles.ContentValue}>
                  {item && playersCount}
                </Text>
                <Text style={styles.ContentText}>Playing</Text>
              </View>
              <View style={styles.BottomContent}>
                <View style={styles.ContentIconContainer}>
                  <CustomImage
                    style={styles.ContentIcon}
                    source={images['image_cash_games_buy_in_icon']}
                  />
                </View>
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
          <Text style={styles.GameTypeBadgeText}>{GameVariants[gameId] ? GameVariants[gameId].toUpperCase() : GameVariants[1].toUpperCase()}</Text>
        </View>
      )}
    </View>
  )
}

export const GameListItem = memo(GameListItemComponent)
