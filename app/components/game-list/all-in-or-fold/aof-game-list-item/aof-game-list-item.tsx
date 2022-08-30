import React, { memo, useRef } from 'react'
import { Text, View } from 'react-native'

import { CardView, CustomImage } from '@components'
import { COIN_TYPE, GameVariants, GameVariantColorPresets } from '@constants'
import { useTheme } from '@theme'
import { AudioPlayer, convertNumberToCommasKLC, Device, images } from '@utils'

import { AofListItemProps } from './aof-game-list-item.props'
import { makeStyles, AOF_SVG_HEIGHT, AOF_SVG_WIDTH } from './aof-game-list-item.styles'
import AofBg from './assets/aof-bg.svg'
import AofDarkBg from './assets/aof-dark-bg.svg'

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
          <Text style={styles.BigLabelContentValue}>{value}</Text>
        </View>
        <Text style={styles.BigLabelContentText}>{label}</Text>
      </View>
    )
  } else {
    return (
      <View style={containerStyle}>
        <View style={styles.ContentIconContainer}>
          <CustomImage style={styles.ContentIcon} source={imageSource} />
        </View>
        <View style={styles.Row}>
          <Text style={styles.ContentValue}>{value}</Text>
          {showActiveTableBadge ? (
            <View style={styles.PlayingIconWrapper}>
              <CustomImage style={styles.PlayingIcon} source={images['image_open_table_white']} />
              <Text style={styles.PlayingIconValue}>{activeTableCount}</Text>
            </View>
          ) : null}
        </View>
        <Text style={styles.ContentText}>{label}</Text>
      </View>
    )
  }
}

const GameTypeBadge = (props: any) => {
  const { styles, gameId } = props
  const label = (GameVariants[gameId] || GameVariants[1]).toUpperCase()

  return (
    <View style={[styles.GameTypeBadge, GameVariantColorPresets[gameId]]}>
      <Text style={styles.GameTypeBadgeText}>{label}</Text>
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
    imageUrl,
    imageWidth,
    imageHeight,
    listType,
    isRit,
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
    <View style={styles.Container}>
      <CardView isTouchable={true} shadowRatio={0.1} onPress={onItemPress} onLongPress={onItemLongPress} style={styles.CardView}>
        {!Device.isRelease ? <Text style={styles.TestLabel}>Config Id: {configId}</Text> : null}
        { isDark
          ? <AofDarkBg width={AOF_SVG_WIDTH} height={AOF_SVG_HEIGHT} style={styles.AofBg} />
          : <AofBg width={AOF_SVG_WIDTH} height={AOF_SVG_HEIGHT} style={styles.AofBg} />
        }
        <CustomImage resizeMode={'contain'} style={styles.AofImageRight} source={images['image_aof_fold_tile']} />
        <CustomImage resizeMode={'contain'} style={styles.AofImageLeft} source={images['image_aof_allin_tile']} />
        <View style={styles.Row}>
          <View style={styles.ContentContainer}>
            {dataItems.map((dataItem) => (
              <DataItem key={dataItem.key} {...dataItem} styles={styles} />
            ))}
          </View>
        </View>
      </CardView>

      <GameTypeBadge gameId={gameId} styles={styles} />
    </View>
  )
}

export const AofGameListItem = memo(GameListItemComponent)
