import React, { memo, useCallback } from 'react'
import { View } from 'react-native'

import { CustomFastText, CustomImage, CustomShadowedView, CustomTouchable, CustomTouchableOpacity } from '../../../custom-native-components'
import { COIN_TYPE, GAME_ID, GameVariantColorPresets, GameVariants } from '@constants'
import { useTheme } from '@theme'
import { convertNumberToCommasKLC, Device, images } from '@utils'

import { AofListItemProps, HomeAllInOrFoldGamesItemInterface } from './aof-game-list-item.props'
import { makeStyles } from './aof-game-list-item.styles'
import { FadeInLeft } from 'react-native-reanimated'
import { useStores } from '@models'
import { CARD_BORDER_RADIUS, CARD_HEIGHT } from '../../cash-games/cash-game-list-item/cash-game-list-item.styles'
import { CustomLinearGradient } from '../../../custom-linear-gradient'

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

  const {
    item,
    onPress,
    onLongPress,
    activeTableCount = 0,
    containerStyle,
  } = props

  const {
    gameId = 0,
    playersCount = 0,
    minBuyIn = 0,
    coinType = COIN_TYPE.CASH,
    configId,
    roomName,
    imageUrl,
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
    <CustomShadowedView>
      <Container
        testID={`games-lobby-aof-item-${roomName}`}
        useRn={false}
        entering={FadeInLeft.springify()}
        onPress={onItemPress}
        onLongPress={onItemLongPress}
        style={[styles.Container, containerStyle]}
      >
        <CustomLinearGradient
          style={styles.AofLG}
          colors={[colors.palette.redCDD, colors.palette.blueDCF]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
        />
        <View style={styles.AofBorder} />
        {!Device.isRelease && showDebugInfo ? (
          <CustomFastText style={styles.TestLabel}>
            {roomName} || {configId} || {coinType === COIN_TYPE.CASH ? 'Cash' : 'Play Chips'}
          </CustomFastText>
        ) : null}
        <View style={styles.ContentContainer}>
          {dataItems.map((dataItem) => (
            <DataItem key={dataItem.key} {...dataItem} styles={styles} roomName={roomName}/>
          ))}
        </View>
        <CustomImage source={images.image_aof_tag} style={styles.AofTag} />
        <GameTypeBadge gameId={gameId} styles={styles} />
      </Container>
    </CustomShadowedView>
  )
}

export const AofGameListItem = memo(GameListItemComponent)
