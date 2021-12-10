import React, { memo } from 'react'
import { Text, View } from 'react-native'

import { CardView, CustomImage } from '@components'
import { convertNumberToCommasKLC, images } from '@utils'
import Presets from './game-list-item.presets'
import { GameVariants } from '@constants'

import { ListItemProps } from './game-list-item.props'
import { styles } from './game-list-item.styles'
import Badge from '../../assets/round-image.svg'
import Rectangle from '../../assets/rectangle.svg'

const GameListItemComponent: React.FunctionComponent<ListItemProps> = (props) => {
  const { item, onPress, isPlaceholder } = props
  const {
    gameId = 1,
    bigBlind = 1,
    smallBlind = 1,
    playersCount = 0,
    minBuyIn = 0,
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
      <CardView isTouchable={true} shadowRatio={0.1} onPress={() => onPress(item)} style={styles.CardView}>
      <CustomImage resizeMode={"contain"} style={styles.ZoomListBackground} source={images['image_zoom_list']} />
        <View style={styles.ContentContainer}>
          {!isPlaceholder && (
            <>
              <View style={styles.TopContent}>
                <CustomImage style={styles.ContentIcon} source={images['image_cash_games_blinds_icon']} />
                <Text style={styles.ContentValue}>{getContentValue(item)}</Text>
                <Text style={styles.ContentText}>Blinds</Text>
              </View>
              <View style={styles.MiddleContent}>
                <CustomImage style={styles.ContentIcon} source={images['image_cash_games_players_icon']} />
                <Text style={styles.ContentValue}>{item && item.joinedUserCount}</Text>
                <Text style={styles.ContentText}>Playing</Text>
              </View>
              <View style={styles.BottomContent}>
                <CustomImage style={styles.ContentIcon} source={images['image_cash_games_buy_in_icon']} />
                <Text style={styles.ContentValue}>
                  {item && convertNumberToCommasKLC(minBuyIn, true, false, false)}
                </Text>
                <Text style={styles.ContentText}>Min Buy-in</Text>
              </View>
            </>
          )}
        </View>
      </CardView>
      {!isPlaceholder && (
        <View style={[styles.GameTypeBadge, Presets[gameId]]}>
          <Text style={styles.GameTypeBadgeText}>
            {GameVariants[gameId] ? GameVariants[gameId].toUpperCase() : GameVariants[1].toUpperCase()}
          </Text>
        </View>
      )}
      <View style={styles.ZoomGameTypeBadge}>
        <Badge />
      </View>
      <View style={[styles.Badge]}>
        <Rectangle style={styles.Rectangle}  width={132} height={20}/>
      </View>
      <View style={styles.GameTypeBadgeText1}>
        <Text style={[styles.GameTypeBadgeText]}>Fast play with zoom</Text>
      </View>
    </View>
  )
}

export const GameListItem = memo(GameListItemComponent)
