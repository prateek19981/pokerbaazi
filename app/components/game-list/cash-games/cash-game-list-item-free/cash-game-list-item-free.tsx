import React, { memo, useRef } from 'react'
import { View } from 'react-native'

import { GameVariantColorPresets, GameVariants, COIN_TYPE, GAME_LIST_TYPE } from '@constants'
import { useTheme } from '@theme'
import { convertNumberToCommasKLC, images } from '@utils'

import { CardView } from '../../../card-view/card-view'
import { CustomFastText, CustomImage } from '../../../custom-native-components'

import { makeStyles } from './cash-game-list-item-free.styles'

export interface ListItemProps {
  onPress: (item: object) => void
  onLongPress: (item: object) => void
  item: CashGameGroupType
  isLoading?: boolean
  index?: number
  isPlaceholder: boolean
  gameListType?: GAME_LIST_TYPE
  activeTableCount?: number
}

const getBlindsText = (item: CashGameGroupType) => {
  if (item) {
    const smallBlindText = convertNumberToCommasKLC(item.smallBlind || 1, true, false, false, false)
    const bigBlindText = convertNumberToCommasKLC(item.bigBlind || 1, true, false, false, false)
    return `${smallBlindText}/${bigBlindText}`
  } else {
    return 0
  }
}

const DataItem = (props:any) => {
  const { imageSource, label, value, containerStyle, styles, activeTableCount = 0, type, testID } = props
  const showActiveTableBadge: boolean = (label === 'Playing' && activeTableCount)
  if (type === 'big-label') {
    return (
      <View testID={`${testID}-${label}-big-label`} style={containerStyle}>
        <View style={styles.BigLabelContainer}>
          <CustomFastText style={styles.BigLabelContentValue}>{value}</CustomFastText>
        </View>
        <CustomFastText style={styles.BigLabelContentText}>{label}</CustomFastText>
      </View>
    )
  }
  return (
    <View style={containerStyle}>
      <View style={styles.ContentIconContainer}>
        <CustomImage testID={`${testID}-${label}-image`} style={styles.ContentIcon} source={imageSource} />
      </View>
      <View style={styles.DataContainer}>
        <CustomFastText testID={`${testID}-${label}-${value}`} style={styles.ContentValue}>{value}</CustomFastText>
        {showActiveTableBadge ? (
          <View testID={`${testID}-${label}-active-badge`} style={styles.PlayingIconWrapper}>
            <CustomImage style={styles.PlayingIcon} source={images['image_open_table_white']} />
            <CustomFastText style={styles.PlayingIconValue}>{activeTableCount}</CustomFastText>
          </View>
        ) : null}
      </View>
      <CustomFastText testID={`${testID}-${label}`} style={styles.ContentText}>{label}</CustomFastText>
    </View>
  )
}

const GameTypeBadge = (props:any) => {
  const { styles, gameId } = props

  return (
    <View style={[styles.GameTypeBadge, GameVariantColorPresets[gameId]]}>
      <CustomFastText style={styles.GameTypeBadgeText}>{GameVariants[gameId] || GameVariants[1]}</CustomFastText>
    </View>
  )
}

const GameListItemComponent: React.FunctionComponent<ListItemProps> = (props) => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { item, onPress, activeTableCount = 0, onLongPress } = props
  const isPracticeGame = item.coinType === COIN_TYPE.PRACTICE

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
    isPracticeGame ? {
      key: 'min-buy-in',
      type: 'big-label',
      value: 'FREE',
      label: 'Buy-in',
      containerStyle: styles.BottomContentFree,
      activeTableCount
    } : {
      key: 'min-buy-in',
      type: 'default',
      imageSource: images['image_cash_games_buy_in_icon'],
      value: convertNumberToCommasKLC(minBuyIn, true, false, false),
      label: 'Min Buy-in',
      containerStyle: styles.BottomContent,
      activeTableCount
    }
  ]

  const testID = `games-lobby-cash-item-${gameId}-${getBlindsText(item)}`

  return (
    <CardView
      testID={testID}
      isTouchable={true}
      shadowRatio={0.1}
      onPress={onItemPress}
      style={styles.CardView}
      onLongPress={onItemLongPress}
    >
      <GameTypeBadge gameId={gameId} styles={styles} />
      <View style={styles.GameDetailsContainer}>
        <View style={styles.ContentContainer}>
          {dataItems.map((dataItem) => {
            const {key, ...rest} = dataItem
            return <DataItem key={key} {...rest} styles={styles} testID={testID} />
          })}
        </View>
      </View>
    </CardView>
  )
}

export const CashGameListItemFree = memo(GameListItemComponent)
