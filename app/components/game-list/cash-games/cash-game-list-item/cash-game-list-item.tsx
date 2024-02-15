import React, { memo, useCallback } from 'react'
import { View, ViewStyle } from 'react-native'
import { FadeInLeft } from 'react-native-reanimated'

import { convertNumberToCommasKLC, Device, images } from '@utils'
import { COIN_TYPE, GAME_ID, GAME_LIST_TYPE, GameVariantColorPresets, GameVariants, LOBBY_ID } from '@constants'
import { colors, useTheme } from '@theme'
import {
  AnimationType,
  CustomFastText,
  CustomImage,
  CustomShadowedView,
  CustomTouchable,
  CustomTouchableOpacity,
} from '../../../custom-native-components'

import { CustomShimmerPlaceholder } from '../../../custom-shimmer-placeholder'

import { makeStyles } from './cash-game-list-item.styles'
import { useStores } from '@models'
import { CustomLinearGradient } from '../../../custom-linear-gradient'

export interface ListItemProps {
  onPress?: (item: object) => void
  onLongPress?: (item: object) => void
  item?: CashGameGroupType
  isLoading?: boolean
  index?: number
  isPlaceholder: boolean
  gameListType?: GAME_LIST_TYPE
  activeTableCount?: number
  isRecentlyPlayed?: boolean
  containerStyle?: ViewStyle
  showFlashFooter?: boolean
}

const darkShimmerColors = [colors.palette.black1C, colors.palette.grey1D, colors.palette.black1C]
const lightShimmerColors = [colors.palette.greyEC, colors.palette.greyFA, colors.palette.greyEC]

const darkFlashFooterColors = [colors.palette.green03, colors.palette.green195, colors.palette.green03]
const lightFlashFooterColors = [colors.palette.greenDF, colors.palette.greenEC, colors.palette.greenDF]

const getBlindsText = (item: CashGameGroupType) => {
  if (item) {
    const smallBlindText = convertNumberToCommasKLC(item.smallBlind || 1, true, false, false, false)
    const bigBlindText = convertNumberToCommasKLC(item.bigBlind || 1, true, false, false, false)
    return `${smallBlindText}/${bigBlindText}`
  } else {
    return 0
  }
}

const DataItem = (props: any) => {
  const {
    type,
    ImageSource,
    label,
    value,
    containerStyle,
    styles,
    activeTableCount = 0,
    isLoading = false,
    isDark = false,
    iconType = 'image',
    testID,
  } = props
  const showActiveTableBadge: boolean = label === 'Blinds' && activeTableCount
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
          {iconType === 'image' ? (
            <CustomImage style={styles.ContentIcon} source={ImageSource} />
          ) : (
            <ImageSource width={14} height={14} style={styles.ContentIconSvg} />
          )}
        </View>
        <View style={styles.PlayingCountContainer}>
          {!isDataLoading ? (
            <CustomFastText testID={`${testID}-${label}-${value}`} style={styles.ContentValue}>
              {value}
            </CustomFastText>
          ) : (
            <CustomShimmerPlaceholder style={styles.ShimmerValuePlaceholder} shimmerColors={shimmerColors} />
          )}
          {showActiveTableBadge ? (
            <View testID={`${testID}-${label}-active-badge`} style={styles.PlayingIconWrapper}>
              <CustomImage style={styles.PlayingIcon} source={images['image_open_table_white']} />
              <CustomFastText style={styles.PlayingIconValue}>{activeTableCount}</CustomFastText>
            </View>
          ) : null}
        </View>
        <CustomFastText testID={`${testID}-${label}`} style={styles.ContentText}>
          {label}
        </CustomFastText>
      </View>
    )
  }
}

const GameTypeBadge = ({ gameId = 1, styles, testID }) => {
  return (
    <View
      testID={`${testID}-game-type-badge`}
      style={[styles.GameTypeBadge, GameVariantColorPresets[gameId], gameId === GAME_ID.SUPER_HOLD_EM && styles.GameTypeBadgeSuperHoldem]}
    >
      <CustomFastText style={styles.GameTypeBadgeText}>{GameVariants[gameId] || GameVariants[1]}</CustomFastText>
    </View>
  )
}

const PracticeGameBadge = (props: any) => {
  const { styles } = props
  return (
    <View style={styles.PracticeGameContainer}>
      <View style={styles.PracticeGameBadge}>
        <CustomFastText style={styles.PracticeGameBadgeText}>PRACTICE GAME</CustomFastText>
      </View>
      <CustomFastText style={styles.PracticeGameBadgeHelperText}>Play for free & practice your skills</CustomFastText>
    </View>
  )
}

const VipBadge = (props: any) => {
  const { styles, imageUrl, imageWidth = 0, imageHeight = 0 } = props
  return (
    <View style={styles.CardViewGradient}>
      <View style={styles.VipTagView}>
        <CustomImage resizeMode={'contain'} style={{ width: imageWidth, height: imageHeight }} source={{ uri: imageUrl }} />
      </View>
    </View>
  )
}

const FlashBadge = ({ styles }) => {
  return (
    <View style={styles.ZoomBadge}>
      <CustomFastText style={styles.GameTypeBadgeText}>SWITCH</CustomFastText>
    </View>
  )
}

const FlashFooter = ({ styles, linearGradientColors }) => {
  return (
    <CustomLinearGradient
      style={styles.FlashFooter}
      colors={linearGradientColors}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
    >
      <CustomFastText style={styles.FlashFooterText}>🚀 Fold & Switch to a new table instantly</CustomFastText>
    </CustomLinearGradient>
  )
}

const RITBadge = (props:any) => {
  const { styles, gameId } = props
  const position = gameId === GAME_ID.SUPER_HOLD_EM ? { left: 108 } : { left: 86 }
  return (
    <View style={{ ...styles.RITBadge, ...position }}>
      <CustomImage source={images.rit_icon} height={10} width={27}/>
    </View>
  )
}

const Container = Device.isIOS ? CustomTouchable : CustomTouchableOpacity

const GameListItemComponent: React.FunctionComponent<ListItemProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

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
    isRit
  } = item

  const isFlash = lobbyId === LOBBY_ID.ZOOM_GAME

  const store = useStores()
  const { showDebugInfo } = store.DebuggerStore

  const isPracticeGame = coinType === COIN_TYPE.PRACTICE

  const showFooter = !isPracticeGame && (lbPrize || rit || turbo || rabbit || replayer || anonymous)

  const showCustomPracticeBadge = isPracticeGame && gameListType === GAME_LIST_TYPE.CASH_GAME

  const onItemPress = useCallback(() => {
    onPress(item)
  }, [item])

  const onItemLongPress = useCallback(() => {
    onLongPress(item)
  }, [item])

  const totalPlayersCount = Number(playersCount) + Number(flashItemPlayersCount)

  const dataItems = [
    {
      key: 'blinds',
      type: 'default',
      iconType: 'image',
      ImageSource: images.image_games_chip,
      value: getBlindsText(item),
      label: 'Blinds',
      containerStyle: styles.TopContent,
      activeTableCount,
    },
    {
      key: 'playing',
      type: 'default',
      iconType: 'image',
      ImageSource: images.image_games_tournament_players,
      value: totalPlayersCount || 0,
      label: 'Playing',
      containerStyle: styles.MiddleContent,
      activeTableCount,
    },
    isPracticeGame
      ? {
          key: 'min-buy-in',
          type: 'big-label',
          value: 'FREE',
          label: 'Buy-in',
          containerStyle: styles.BottomContentFree,
          activeTableCount,
        }
      : {
          key: 'min-buy-in',
          type: 'default',
          iconType: 'image',
          ImageSource: images.image_games_tournament_entry,
          value: convertNumberToCommasKLC(minBuyIn, true, false, false),
          label: 'Min Buy-in',
          containerStyle: styles.BottomContent,
          activeTableCount,
        },
  ]

  const testID = `games-lobby-cash-item-${gameId}-${getBlindsText(item)}`

  return (
    <CustomShadowedView style={isRecentlyPlayed && Device.isAndroid && styles.ShadowContainer }>
      <Container
        testID={testID}
        animationType={Device.isIOS ? AnimationType.PRESS : AnimationType.OPACITY}
        onPress={onItemPress}
        useRn={false}
        entering={FadeInLeft.springify()}
        onLongPress={onItemLongPress}
        style={[
          styles.Container,
          showCustomPracticeBadge && styles.CardViewCustomPractice,
          containerStyle,
          showFooter && styles.CardViewWithFooter,
          isFlash && styles.FlashCardView,
          isFlash && showFlashFooter && styles.FlashCardViewWithFooter,
          (gameId === GAME_ID.SUPER_HOLD_EM || imageUrl) && styles.SuperVIPCardView,
        ]}
      >
        {isFlash && !imageUrl
          ? <CustomImage resizeMode={'contain'} style={styles.ZoomListBackgroundImg} source={images['image_zoom_list']} />
          : null
        }
        {imageUrl ? <VipBadge styles={styles} imageUrl={imageUrl} imageWidth={imageWidth} imageHeight={imageHeight} /> : null}

        {newGameEngine && !Device.isRelease && showDebugInfo ? (
          <CustomFastText style={styles.TestLabel}>
            {roomName} || {configId} || {coinType === COIN_TYPE.CASH ? 'Cash' : 'Play Chips'}
          </CustomFastText>
        ) : null}

        <View style={styles.DetailsContainer}>
          {showCustomPracticeBadge && <View style={styles.PracticeIndicator} />}

          <View style={styles.ContentContainer}>
            {dataItems.map((dataItem) => (
              <DataItem key={dataItem.key} {...dataItem} styles={styles} isLoading={isLoading} isDark={isDark} testID={testID} />
            ))}
          </View>
        </View>

        {showCustomPracticeBadge ? <PracticeGameBadge styles={styles} /> : null}

         {isFlash ? <FlashBadge styles={styles} /> : null}
        {isFlash && isRit ? <RITBadge styles={styles} gameId={gameId} /> : null}

        <GameTypeBadge testID={testID} gameId={gameId} styles={styles} />

        {isFlash && showFlashFooter ? <FlashFooter styles={styles} linearGradientColors={isDark ? darkFlashFooterColors : lightFlashFooterColors} /> : null}

      </Container>
    </CustomShadowedView>
  )
}

export const CashGameListItem = memo(GameListItemComponent)
