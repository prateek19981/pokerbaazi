import React, { memo, useCallback } from 'react'
import { View } from 'react-native'

import { CustomFastText, CustomImage, CustomTouchable, CustomTouchableOpacity } from '../../../custom-native-components'
import { COIN_TYPE, GAME_ID, GameVariantColorPresets, GameVariants } from '@constants'
import { useTheme } from '@theme'
import { convertNumberToCommasKLC, Device, images } from '@utils'

import AofBg from './assets/aof-bg.svg'
import AofDarkBg from './assets/aof-dark-bg.svg'

import { AofListItemProps, HomeAllInOrFoldGamesItemInterface } from './aof-game-list-item.props'
import { AOF_SVG_HEIGHT, AOF_SVG_WIDTH, makeStyles } from './aof-game-list-item.styles'
import { FadeInLeft } from 'react-native-reanimated'
import { useStores } from '@models'

const getBlindsText = (item: HomeAllInOrFoldGamesItemInterface) => {
  if (item) {
    const smallBlindText = convertNumberToCommasKLC(item.smallBlind || 1, true, false, false, false)
    const bigBlindText = convertNumberToCommasKLC(item.bigBlind || 1, true, false, false, false)
    return `${smallBlindText}/${bigBlindText}`
  } else {
    return 0
  }
}

const DataItem = (props: any) => {
  const { type, imageSource, label, value, containerStyle, styles, activeTableCount = 0, roomName } = props
  const showActiveTableBadge: boolean = label === 'Playing' && activeTableCount
  if (type === 'big-label') {
    return (
      <View testID={`games-lobby-aof-item-${roomName}-${label}-big-label`} style={containerStyle}>
        <View style={styles.BigLabelContainer}>
          <CustomFastText style={styles.BigLabelContentValue}>{value}</CustomFastText>
        </View>
        <CustomFastText style={styles.BigLabelContentText}>{label}</CustomFastText>
      </View>
    )
  } else {
    return (
      <View style={containerStyle}>
        <View style={styles.ContentIconContainer}>
          <CustomImage testID={`games-lobby-aof-item-${roomName}-${label}-image`} style={styles.ContentIcon} source={imageSource} />
        </View>
        <View style={styles.Row}>
          <CustomFastText testID={`games-lobby-aof-item-${roomName}-${label}-${value}`} style={styles.ContentValue}>{value}</CustomFastText>
          {showActiveTableBadge ? (
            <View testID={`games-lobby-aof-item-${roomName}-${label}-active-badge`} style={styles.PlayingIconWrapper}>
              <CustomImage style={styles.PlayingIcon} source={images['image_open_table_white']} />
              <CustomFastText style={styles.PlayingIconValue}>{activeTableCount}</CustomFastText>
            </View>
          ) : null}
        </View>
        <CustomFastText testID={`games-lobby-aof-item-${roomName}-${label}`} style={styles.ContentText}>{label}</CustomFastText>
      </View>
    )
  }
}

const GameTypeBadge = (props: any) => {
  const { styles, gameId } = props
  return (
    <View style={[styles.GameTypeBadge, GameVariantColorPresets[gameId], gameId === GAME_ID.SUPER_HOLD_EM && styles.GameTypeBadgeSuperHoldem]}>
      <CustomFastText style={styles.GameTypeBadgeText}>{GameVariants[gameId] || GameVariants[1]}</CustomFastText>
    </View>
  )
}

const Container = Device.isIOS ? CustomTouchable : CustomTouchableOpacity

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

  const store = useStores()
  const { showDebugInfo } = store.DebuggerStore

  const onItemPress = useCallback(() => {
    onPress(item)
  }, [item])

  const onItemLongPress = useCallback(() => {
    onLongPress(item)
  }, [item])

  const dataItems = [
    {
      key: 'blinds',
      type: 'default',
      imageSource: images.image_games_chip,
      value: getBlindsText(item),
      label: 'Blinds',
      containerStyle: styles.TopContent,
      activeTableCount,
    },
    {
      key: 'playing',
      type: 'default',
      imageSource: images.image_games_tournament_players,
      value: playersCount || 0,
      label: 'Playing',
      containerStyle: styles.MiddleContent,
      activeTableCount,
    },
    {
      key: 'min-buy-in',
      type: 'default',
      imageSource: images.image_games_tournament_entry,
      value: convertNumberToCommasKLC(minBuyIn, true, false, false),
      label: 'Buy-in',
      containerStyle: styles.BottomContent,
      activeTableCount,
    },
  ]

  return (
    <Container
      testID={`games-lobby-aof-item-${roomName}`}
      useRn={false}
      entering={FadeInLeft.springify()}
      onPress={onItemPress}
      onLongPress={onItemLongPress}
      style={styles.Container}
    >
      { isDark
        ? <AofDarkBg width={AOF_SVG_WIDTH} height={AOF_SVG_HEIGHT} style={styles.AofBg} />
        : <AofBg width={AOF_SVG_WIDTH} height={AOF_SVG_HEIGHT} style={styles.AofBg} />
      }
      {!Device.isRelease && showDebugInfo ? <CustomFastText style={styles.TestLabel}>{roomName} || {configId} || {coinType === COIN_TYPE.CASH ? 'Cash' : 'Play Chips'}</CustomFastText> : null}
      <CustomImage resizeMode={'contain'} style={styles.AofImageRight} source={images['image_aof_fold_tile']} />
      <CustomImage resizeMode={'contain'} style={styles.AofImageLeft} source={images['image_aof_allin_tile']} />
      <View style={styles.Row}>
        <View style={styles.ContentContainer}>
          {dataItems.map((dataItem) => (
            <DataItem key={dataItem.key} {...dataItem} styles={styles} roomName={roomName}/>
          ))}
        </View>
      </View>
      <GameTypeBadge gameId={gameId} styles={styles} />
    </Container>
  )
}

export const AofGameListItem = memo(GameListItemComponent)
