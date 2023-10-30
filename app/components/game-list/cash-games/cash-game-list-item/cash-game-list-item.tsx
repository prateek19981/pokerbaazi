import React, { memo, useCallback } from 'react'
import { View, ViewStyle } from 'react-native'
import { FadeInLeft } from 'react-native-reanimated'

import { convertNumberToCommasKLC, Device, images } from '@utils'
import { COIN_TYPE, GAME_ID, GAME_LIST_TYPE, GameVariantColorPresets, GameVariants } from '@constants'
import { colors, useTheme } from '@theme'
import { AnimationType, CustomImage, CustomShadowedView, CustomText, CustomTouchable, CustomTouchableOpacity } from '../../../custom-native-components'

import { CustomShimmerPlaceholder } from '../../../custom-shimmer-placeholder'

import { makeStyles } from './cash-game-list-item.styles'
import { useStores } from '@models'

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
}

const darkShimmerColors = [colors.palette.black1C, colors.palette.grey1D, colors.palette.black1C]
const lightShimmerColors = [colors.palette.greyEC, colors.palette.greyFA, colors.palette.greyEC]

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
          <CustomText style={styles.BigLabelContentValue}>{value}</CustomText>
        </View>
        <CustomText style={styles.BigLabelContentText}>{label}</CustomText>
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
            <CustomText testID={`${testID}-${label}-${value}`} style={styles.ContentValue}>
              {value}
            </CustomText>
          ) : (
            <CustomShimmerPlaceholder style={styles.ShimmerValuePlaceholder} shimmerColors={shimmerColors} />
          )}
          {showActiveTableBadge ? (
            <View testID={`${testID}-${label}-active-badge`} style={styles.PlayingIconWrapper}>
              <CustomImage style={styles.PlayingIcon} source={images['image_open_table_white']} />
              <CustomText style={styles.PlayingIconValue}>{activeTableCount}</CustomText>
            </View>
          ) : null}
        </View>
        <CustomText testID={`${testID}-${label}`} style={styles.ContentText}>
          {label}
        </CustomText>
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
      <CustomText style={styles.GameTypeBadgeText}>{GameVariants[gameId] || GameVariants[1]}</CustomText>
    </View>
  )
}

const PracticeGameBadge = (props: any) => {
  const { styles } = props
  return (
    <View style={styles.PracticeGameContainer}>
      <View style={styles.PracticeGameBadge}>
        <CustomText style={styles.PracticeGameBadgeText}>PRACTICE GAME</CustomText>
      </View>
      <CustomText style={styles.PracticeGameBadgeHelperText}>Play for free & practice your skills</CustomText>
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
  } = props

  const {
    gameId = 0,
    playersCount = 0,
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
    anonymous
  } = item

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
      value: playersCount || 0,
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
    <CustomShadowedView>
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
          (gameId === GAME_ID.SUPER_HOLD_EM || imageUrl) && styles.SuperVIPCardView,
        ]}
      >
        {imageUrl ? <VipBadge styles={styles} imageUrl={imageUrl} imageWidth={imageWidth} imageHeight={imageHeight} /> : null}

        {newGameEngine && !Device.isRelease && showDebugInfo ? (
          <CustomText style={styles.TestLabel}>
            {roomName} || {configId} || {coinType === COIN_TYPE.CASH ? 'Cash' : 'Play Chips'}
          </CustomText>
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

        <GameTypeBadge testID={testID} gameId={gameId} styles={styles} />

      </Container>
    </CustomShadowedView>
  )
}

export const CashGameListItem = memo(GameListItemComponent)
