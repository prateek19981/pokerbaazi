import React, { FC, memo, useCallback } from 'react'
import { View, ViewStyle } from 'react-native'

import { getImage } from '@assets'
import { useStores } from '@models'
import { colors as realColors, useTheme } from '@theme'
import { convertNumberToCommasKLC, Device, images } from '@utils'
import { COIN_TYPE, GAME_ID, GAME_LIST_TYPE, GameVariantColorPresets, GameVariants, LOBBY_ID } from '@constants'

import { CustomLinearGradient } from '../../../custom-linear-gradient'
import { AnimationType, CustomFastText, CustomImage, CustomPressable, CustomShadowedView, CustomTouchableOpacity } from '../../../custom-native-components'
import { CustomShimmerPlaceholder } from '../../../custom-shimmer-placeholder'

import { makeStyles } from './cash-game-list-item.styles'

export type ListItemProps = {
  onPress: (item: object) => void
  onLongPress: (item: object) => void
  item: CashGameGroupType
  isLoading?: boolean
  index?: number
  isPlaceholder: boolean
  gameListType?: GAME_LIST_TYPE
  activeTableCount?: number
  isRecentlyPlayed?: boolean
  containerStyle?: ViewStyle
  showFlashFooter?: boolean
}

type DataItemProps = {
  type: string
  label: string
  value: string | number
  activeTableCount: number
  isLoading: boolean
  isDark: boolean
  testID: string
  containerStyle?: ViewStyle
  imageSource?: CustomImageSourceType
}

const darkShimmerColors = [realColors.palette.black1C, realColors.palette.grey1D, realColors.palette.black1C]
const lightShimmerColors = [realColors.palette.greyEC, realColors.palette.greyFA, realColors.palette.greyEC]

const darkFlashFooterColors = [realColors.palette.green03, realColors.palette.green195, realColors.palette.green03]
const lightFlashFooterColors = [realColors.palette.greenDF, realColors.palette.greenEC, realColors.palette.greenDF]

const getBlindsText = (item: CashGameGroupType): string => {
  if (item) {
    const smallBlindText = convertNumberToCommasKLC(item.smallBlind || 1, true, false, false, false)
    const bigBlindText = convertNumberToCommasKLC(item.bigBlind || 1, true, false, false, false)
    return `${smallBlindText}/${bigBlindText}`
  } else {
    return '0'
  }
}

const CashGameListDataItem: FC<DataItemProps> = (props) => {
  const { type, imageSource, label, value, containerStyle, activeTableCount = 0, isLoading = false, testID } = props

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const showActiveTableBadge: boolean = label === 'Blinds' && !!activeTableCount
  const isDataLoading = isLoading && ['Min Buy-in', 'Playing'].includes(label)
  const shimmerColors = isDark ? darkShimmerColors : lightShimmerColors
  if (type === 'big-label') {
    return (
      <View testID={`${testID}-${label}-big-label`} style={containerStyle}>
        <View style={styles.BigLabelContainer}>
          <CustomFastText style={styles.BigLabelContentValue}>{value}</CustomFastText>
        </View>
        <CustomFastText style={styles.BigLabelContentText}>{label}</CustomFastText>
      </View>
    )
  } else {
    return (
      <View style={containerStyle}>
        <View testID={`${testID}-${label}-image`} style={styles.ContentIconContainer}>
          {imageSource ? <CustomImage style={styles.ContentIcon} source={imageSource} /> : null}
        </View>
        <View style={styles.PlayingCountContainer}>
          {
            isDataLoading
              ? <CustomShimmerPlaceholder style={styles.ShimmerValuePlaceholder} shimmerColors={shimmerColors} />
              : <CustomFastText testID={`${testID}-${label}-${value}`} style={styles.ContentValue}>{value}</CustomFastText>
          }
          {showActiveTableBadge
            ? (
              <View testID={`${testID}-${label}-active-badge`} style={styles.PlayingIconWrapper}>
                <CustomImage style={styles.PlayingIcon} source={images.image_open_table_white} />
                <CustomFastText style={styles.PlayingIconValue}>{activeTableCount}</CustomFastText>
              </View>
            )
            : null}
        </View>
        <CustomFastText testID={`${testID}-${label}`} style={styles.ContentText}>
          {label}
        </CustomFastText>
      </View>
    )
  }
}

const CashGameListGameTypeBadge: FC<{ gameId: number; testID: string }> = ({ gameId = 1, testID }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  return (
    <View
      testID={`${testID}-game-type-badge`}
      style={[styles.GameTypeBadge, GameVariantColorPresets[gameId], gameId === GAME_ID.SUPER_HOLD_EM && styles.GameTypeBadgeSuperHoldem]}
    >
      <CustomFastText style={styles.GameTypeBadgeText}>{GameVariants[gameId] || GameVariants[1]}</CustomFastText>
    </View>
  )
}

const CashGameListBombPotBadge: FC<{ testID: string }> = ({ testID }) => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <View testID={`${testID}-bomb-pot-badge`} style={styles.BombPotBadge}>
      <CustomFastText style={styles.BombPotBadgeText}>Bomb Pot</CustomFastText>
    </View>
  )
}

const CashGameListPracticeGameBadge: FC = () => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <View style={styles.PracticeGameContainer}>
      <View style={styles.PracticeGameBadge}>
        <CustomFastText style={styles.PracticeGameBadgeText}>PRACTICE GAME</CustomFastText>
      </View>
      <CustomFastText style={styles.PracticeGameBadgeHelperText}>Play for free & practice your skills</CustomFastText>
    </View>
  )
}

const CashGameListVipBadge: FC<{ imageUrl: string; imageWidth?: number; imageHeight?: number }> = (props) => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { imageUrl, imageWidth = 0, imageHeight = 0 } = props

  return (
    <View style={styles.CardViewGradient}>
      <View style={styles.VipTagView}>
        <CustomImage contentFit={'contain'} style={{ width: imageWidth, height: imageHeight }} source={{ uri: imageUrl }} />
      </View>
    </View>
  )
}

const CashGameListFlashBadge: FC = () => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  return (<View style={styles.ZoomBadge}>
    <CustomFastText style={styles.GameTypeBadgeText}>SWITCH</CustomFastText>
  </View>)
}

const CashGameListFlashFooter: FC = () => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const linearGradientColors = isDark ? darkFlashFooterColors : lightFlashFooterColors
  return (
    <CustomLinearGradient style={styles.FlashFooter} colors={linearGradientColors} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}>
      <CustomFastText style={styles.FlashFooterText}>🚀 Fold & Switch to a new table instantly</CustomFastText>
    </CustomLinearGradient>
  )
}

const CashGameListRITBadge: FC<{ gameId: number; isInteractiveRit?: boolean }> = (props) => {
  const { gameId, isInteractiveRit } = props
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const position = gameId === GAME_ID.SUPER_HOLD_EM ? { left: 108 } : { left: 86 }

  return (
    <View style={{ ...styles.RITBadge, ...position }}>
      <CustomImage source={getImage(isInteractiveRit ? 'rit' : 'rit_icon')} style={styles.RitIcon} />
    </View>
  )
}

const Container = Device.isIOS ? CustomPressable : CustomTouchableOpacity

const GameListItemComponent: React.FunctionComponent<ListItemProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const { showDebugInfo } = store.DebuggerStore
  const isInteractiveRitEnabled = store.AppStaticConfigStore?.interactiveRitConfig?.isInteractiveRitEnabled

  const {
    item,
    onPress,
    onLongPress,
    gameListType = GAME_LIST_TYPE.CASH_GAME,
    activeTableCount = 0,
    isLoading = false,
    containerStyle,
    showFlashFooter = false,
    isRecentlyPlayed
  } = props

  const {
    gameId = 0,
    playersCount = 0,
    flashItemPlayersCount = 0,
    minBuyIn = 0,
    coinType = COIN_TYPE.CASH,
    imageUrl,
    imageWidth,
    imageHeight,
    roomName,
    newGameEngine,
    configId,
    lbPrize,
    turbo,
    rit,
    rabbit,
    replayer,
    anonymous,
    lobbyId,
    isRit,
    isBombpot
  } = item

  const isFlash = lobbyId === LOBBY_ID.ZOOM_GAME
  const isBombPotList = gameListType === GAME_LIST_TYPE.BOMB_POT
  const isPracticeGame = coinType === COIN_TYPE.PRACTICE
  const totalPlayersCount = Number(playersCount) + Number(flashItemPlayersCount)

  const showFooter = !isPracticeGame && (lbPrize || rit || turbo || rabbit || replayer || anonymous)

  const showCustomPracticeBadge = isPracticeGame && gameListType === GAME_LIST_TYPE.CASH_GAME
  const testID = `games-lobby-cash-item-${gameId}-${getBlindsText(item)}`

  const dataItems = [
    {
      key: 'blinds',
      type: 'default',
      imageSource: images.image_games_chip,
      value: getBlindsText(item),
      label: 'Blinds',
      containerStyle: styles.TopContent,
      activeTableCount
    },
    {
      key: 'playing',
      type: 'default',
      imageSource: images.image_games_tournament_players,
      value: totalPlayersCount || 0,
      label: 'Playing',
      containerStyle: styles.MiddleContent,
      activeTableCount
    },
    isPracticeGame
      ? {
        key: 'min-buy-in',
        type: 'big-label',
        value: 'FREE',
        label: 'Buy-in',
        containerStyle: styles.BottomContentFree,
        activeTableCount
      }
      : {
        key: 'min-buy-in',
        type: 'default',
        imageSource: images.image_games_tournament_entry,
        value: convertNumberToCommasKLC(minBuyIn, true, false, false),
        label: 'Min Buy-in',
        containerStyle: styles.BottomContent,
        activeTableCount
      }
  ]

  const onItemPress = useCallback(() => onPress(item), [item])

  const onItemLongPress = useCallback(() => onLongPress(item), [item])

  return (
    <Container
      testID={testID}
      animationType={Device.isIOS ? AnimationType.PRESS : AnimationType.OPACITY}
      onPress={onItemPress}
      useRn={false}
      onLongPress={onItemLongPress}
    >
      <CustomShadowedView
        style={[
          isRecentlyPlayed && Device.isAndroid && styles.ShadowContainer,
          styles.Container,
          showCustomPracticeBadge && styles.CardViewCustomPractice,
          containerStyle,
          showFooter ? styles.CardViewWithFooter : null,
          isFlash && styles.FlashCardView,
          isFlash && showFlashFooter && styles.FlashCardViewWithFooter,
          gameId === GAME_ID.SUPER_HOLD_EM || imageUrl ? styles.SuperVIPCardView : null
        ]}
      >
        {
          isFlash && !imageUrl
            ? <CustomImage contentFit={'contain'} style={styles.ZoomListBackgroundImg} source={images.image_zoom_list} />
            : null
        }
        {imageUrl ? <CashGameListVipBadge imageUrl={imageUrl} imageWidth={imageWidth} imageHeight={imageHeight} /> : null}

        {newGameEngine && !Device.isRelease && showDebugInfo
          ? (
            <CustomFastText style={styles.TestLabel}>
              {roomName} || {configId} || {coinType === COIN_TYPE.CASH ? 'Cash' : 'Play Chips'}
            </CustomFastText>
          )
          : null}

        <View style={styles.DetailsContainer}>
          {showCustomPracticeBadge && <View style={styles.PracticeIndicator} />}

          <View style={styles.ContentContainer}>
            {dataItems.map((dataItem) => {
              const { key, ...rest } = dataItem
              return <CashGameListDataItem key={key} {...rest} isLoading={isLoading} isDark={isDark} testID={testID} />
            })}
          </View>
        </View>

        {showCustomPracticeBadge ? <CashGameListPracticeGameBadge /> : null}

        {isFlash ? <CashGameListFlashBadge /> : null}
        {isFlash && isRit ? <CashGameListRITBadge gameId={gameId} isInteractiveRit={isInteractiveRitEnabled} /> : null}
        <CashGameListGameTypeBadge testID={testID} gameId={gameId} />

        {isBombpot && isBombPotList && <CashGameListBombPotBadge testID={testID} />}

        {isFlash && showFlashFooter ? <CashGameListFlashFooter /> : null}
      </CustomShadowedView>
    </Container>
  )
}

export const CashGameListItem = memo(GameListItemComponent)

GameListItemComponent.displayName = 'CashGameListItem'
CashGameListRITBadge.displayName = 'CashGameListRITBadge'
CashGameListFlashFooter.displayName = 'CashGameListFlashFooter'
CashGameListFlashBadge.displayName = 'CashGameListFlashBadge'
CashGameListVipBadge.displayName = 'CashGameListVipBadge'
CashGameListPracticeGameBadge.displayName = 'CashGameListPracticeGameBadge'
CashGameListBombPotBadge.displayName = 'CashGameListBombPotBadge'
CashGameListGameTypeBadge.displayName = 'CashGameListGameTypeBadge'
CashGameListDataItem.displayName = 'CashGameListDataItem'
