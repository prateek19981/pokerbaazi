import React, { memo, useRef } from 'react'
import { View } from 'react-native'

import { CustomImage, CustomPressable, CustomText } from '@components'
import { COIN_TYPE, GameVariantColorPresets, GameVariants } from '@constants'
import { useTheme } from '@theme'
import { AudioPlayer, convertNumberToCommasKLC, Device, images } from '@utils'

import AofBg from './assets/aof-bg.svg'
import AofDarkBg from './assets/aof-dark-bg.svg'

import { AofListItemProps } from './aof-game-list-item.props'
import { AOF_SVG_HEIGHT, AOF_SVG_WIDTH, makeStyles } from './aof-game-list-item.styles'

const getBlindsText = (item) => {
  if (item) {
    const smallBlindText = convertNumberToCommasKLC(item.smallBlind || 1, true, false, false, false)
    const bigBlindText = convertNumberToCommasKLC(item.bigBlind || 1, true, false, false, false)
    return `${smallBlindText}/${bigBlindText}`
  } else {
    return 0
  }
}

const DataItem = (props: any) => {
  const { type, imageSource, label, value, containerStyle, styles, activeTableCount = 0 } = props
  const showActiveTableBadge: boolean = label === 'Playing' && activeTableCount
  if (type === 'big-label') {
    return (
      <View style={containerStyle}>
        <View style={styles.BigLabelContainer}>
          <CustomText style={styles.BigLabelContentValue}>{value}</CustomText>
        </View>
        <CustomText style={styles.BigLabelContentText}>{label}</CustomText>
      </View>
    )
  } else {
    return (
      <View style={containerStyle}>
        <View style={styles.ContentIconContainer}>
          <CustomImage style={styles.ContentIcon} source={imageSource} />
        </View>
        <View style={styles.Row}>
          <CustomText style={styles.ContentValue}>{value}</CustomText>
          {showActiveTableBadge ? (
            <View style={styles.PlayingIconWrapper}>
              <CustomImage style={styles.PlayingIcon} source={images['image_open_table_white']} />
              <CustomText style={styles.PlayingIconValue}>{activeTableCount}</CustomText>
            </View>
          ) : null}
        </View>
        <CustomText style={styles.ContentText}>{label}</CustomText>
      </View>
    )
  }
}

const GameTypeBadge = (props: any) => {
  const { styles, gameId } = props
  return (
    <View style={[styles.GameTypeBadge, GameVariantColorPresets[gameId]]}>
      <CustomText style={styles.GameTypeBadgeText}>{GameVariants[gameId] || GameVariants[1]}</CustomText>
    </View>
  )
}

const NewGameEngineBadge = (props:any) => {
  const { styles, coinType } = props

  let coinTypeText = '?'
  if (coinType === COIN_TYPE.CASH) {
    coinTypeText = 'C'
  } else if (coinType === COIN_TYPE.PRACTICE) {
    coinTypeText = 'P'
  }

  return (
    <View style={styles.NewGameEngineBadge}>
      <CustomText style={[styles.CoinTypeText, coinType === COIN_TYPE.CASH && styles.CoinTypeTextCash, coinType === COIN_TYPE.PRACTICE && styles.CoinTypeTextPractice]}>{coinTypeText}</CustomText>
    </View>
  )
}

const GameListItemComponent: React.FunctionComponent<AofListItemProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { item, onPress, onLongPress, activeTableCount = 0 } = props

  const {
    gameId = 0,
    playersCount = 0,
    minBuyIn = 0,
    coinType = COIN_TYPE.CASH,
    configId,
    roomName,
  } = item

  const onItemPress = useRef(() => {
    AudioPlayer.playClickSound()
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
      activeTableCount,
    },
    {
      key: 'playing',
      type: 'default',
      imageSource: images['image_cash_games_players_icon'],
      value: playersCount || 0,
      label: 'Playing',
      containerStyle: styles.MiddleContent,
      activeTableCount,
    },
    {
      key: 'min-buy-in',
      type: 'default',
      imageSource: images['image_cash_games_buy_in_icon'],
      value: convertNumberToCommasKLC(minBuyIn, true, false, false),
      label: 'Buy-in',
      containerStyle: styles.BottomContent,
      activeTableCount,
    },
  ]

  return (
    <CustomPressable animated={true} style={[styles.Container, styles.CardView]} onPress={onItemPress} onLongPress={onItemLongPress}>
      { isDark
        ? <AofDarkBg width={AOF_SVG_WIDTH} height={AOF_SVG_HEIGHT} style={styles.AofBg} />
        : <AofBg width={AOF_SVG_WIDTH} height={AOF_SVG_HEIGHT} style={styles.AofBg} />
      }
      {!Device.isRelease ? <CustomText style={styles.TestLabel}>{roomName} | {configId}</CustomText> : null}
      <CustomImage resizeMode={'contain'} style={styles.AofImageRight} source={images['image_aof_fold_tile']} />
      <CustomImage resizeMode={'contain'} style={styles.AofImageLeft} source={images['image_aof_allin_tile']} />
      <View style={styles.Row}>
        <View style={styles.ContentContainer}>
          {dataItems.map((dataItem) => (
            <DataItem key={dataItem.key} {...dataItem} styles={styles} />
          ))}
        </View>
      </View>
      <GameTypeBadge gameId={gameId} styles={styles} />
      {!Device.isRelease ? <NewGameEngineBadge styles={styles} coinType={coinType}/> : null}
    </CustomPressable>
  )
}

export const AofGameListItem = memo(GameListItemComponent)
