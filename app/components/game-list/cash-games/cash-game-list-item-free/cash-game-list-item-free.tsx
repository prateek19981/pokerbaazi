import React, { memo, useRef } from 'react'
import { View } from 'react-native'

import { GameVariantsImages } from '@constants'
import { useTheme } from '@theme'
import { convertNumberToCommasKLC, images } from '@utils'

import { CardView } from '../../../card-view/card-view'
import { CustomImage, CustomText } from '../../../custom-native-components'

import { ListItemProps } from './cash-game-list-item-free.props'
import { makeStyles } from './cash-game-list-item-free.styles'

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
  const { imageSource, label, value, containerStyle, styles, activeTableCount = 0 } = props
  const showActiveTableBadge: boolean = (label === 'Playing' && activeTableCount)
  return (
    <View style={containerStyle}>
      <View style={styles.ContentIconContainer}><CustomImage style={styles.ContentIcon} source={imageSource} /></View>
      <View style={styles.DataContainer}>
        <CustomText style={styles.ContentValue}>{value}</CustomText>
        { showActiveTableBadge
          ? (
            <View style={styles.PlayingIconWrapper} >
              <CustomImage style={styles.PlayingIcon} source={images['image_open_table_white']} />
              <CustomText style={styles.PlayingIconValue}>{activeTableCount}</CustomText>
            </View>
            )
          : null
        }
      </View>
      <CustomText style={styles.ContentText}>{label}</CustomText>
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

  const { item, onPress, onLongPress, activeTableCount = 0 } = props

  const { gameId = 0, playersCount = 0, minBuyIn = 0 } = item

  const onItemPress = useRef(() => {
    onPress(item)
  }).current

  const onItemLongPress = useRef(() => {
    onLongPress(item)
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
      onLongPress={onItemLongPress}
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
