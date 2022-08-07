import React, { memo, useRef } from 'react'
import { Text, View } from 'react-native'

import { CardView } from '../../../card-view/card-view'
import { CustomImage } from '../../../custom-image/custom-image'
import { COIN_TYPE, GAME_LIST_TYPE, GameVariantsImages } from '@constants'
import { useTheme } from '@theme'
import { ListItemProps } from './cash-game-list-item-free.props'
import { makeStyles } from './cash-game-list-item-free.styles'
import { convertNumberToCommasKLC, images } from '@utils'

const getBlindsText = (item) => {
  if (item) {
    const smallBlindText = convertNumberToCommasKLC(item.smallBlind || 1, true, false, false, false)
    const bigBlindText = convertNumberToCommasKLC(item.bigBlind || 1, true, false, false, false)
    return `${smallBlindText}/${bigBlindText}`
  } else {
    return 0
  }
}

const DataItem = (props:any) => {
  const { type, imageSource, label, value, containerStyle, styles, activeTableCount = 0 } = props
  const showActiveTableBadge: boolean = (label === 'Playing' && activeTableCount)
  return (
    <View style={containerStyle}>
      <View style={styles.ContentIconContainer}><CustomImage style={styles.ContentIcon} source={imageSource} /></View>
      <View style={{ flexDirection: 'row' }}>
        <Text style={styles.ContentValue}>{value}</Text>
        { showActiveTableBadge
          ? (
            <View style={styles.PlayingIconWrapper} >
              <CustomImage style={styles.PlayingIcon} source={images['image_open_table_white']} />
              <Text style={styles.PlayingIconValue}>{activeTableCount}</Text>
            </View>
            )
          : null
        }
      </View>
      <Text style={styles.ContentText}>{label}</Text>
    </View>
  )
}

const GameTypeBadge = (props:any) => {
  const { styles, gameId } = props
  const imageSource = (GameVariantsImages[gameId] || GameVariantsImages[1])

  return (
    <View style={styles.GameTypeContainer}>
      <CustomImage style={styles.GameTypeImage} resizeMode={'contain'} source={images[imageSource]} />
    </View>
  )
}

const GameListItemComponent: React.FunctionComponent<ListItemProps> = (props) => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { item, onPress, gameListType = GAME_LIST_TYPE.CASH_GAME, activeTableCount = 0 } = props

  const { gameId = 0, playersCount = 0, minBuyIn = 0, coinType = COIN_TYPE.CASH, imageUrl, imageWidth, imageHeight, listType, isRit, roomName } = item

  const onItemPress = useRef(() => {
    onPress(item)
  }).current

  const dataItems = [
    {
      key: 'blinds',
      type: 'default',
      imageSource: images['image_cash_games_blinds_icon'],
      value: getBlindsText(item),
      label: 'Blinds',
      containerStyle: styles.TopContent,
      activeTableCount
    },
    {
      key: 'playing',
      type: 'default',
      imageSource: images['image_cash_games_players_icon'],
      value: playersCount || 0,
      label: 'Playing',
      containerStyle: styles.MiddleContent,
      activeTableCount
    },
    {
      key: 'min-buy-in',
      type: 'default',
      imageSource: images['image_cash_games_buy_in_icon'],
      value: convertNumberToCommasKLC(minBuyIn, true, false, false),
      label: 'Min Buy-in',
      containerStyle: styles.BottomContent,
      activeTableCount
    }
  ]

  return (
    <CardView
      isTouchable={true}
      shadowRatio={0.1}
      onPress={onItemPress}
      style={styles.CardView}
    >
      <GameTypeBadge gameId={gameId} styles={styles}/>
      <View style={styles.GameDetailsContainer}>
        <View style={styles.ContentContainer}>
          { dataItems.map((dataItem) => <DataItem key={dataItem.key} {...dataItem} styles={styles}/>) }
        </View>
      </View>
    </CardView>
  )
}

export const CashGameListItemFree = memo(GameListItemComponent)
