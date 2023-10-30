import React, { memo, useCallback } from 'react'
import { View, ViewStyle } from 'react-native'
import { FadeInLeft } from 'react-native-reanimated'

import { convertNumberToCommasKLC, Device, images } from '@utils'
import { COIN_TYPE, GAME_ID, GAME_LIST_TYPE, GameVariantColorPresets, GameVariants } from '@constants'
import { colors, useTheme } from '@theme'
import { AnimationType, CustomImage, CustomText, CustomTouchable, CustomTouchableOpacity } from '../../../custom-native-components'
import { CustomShimmerPlaceholder } from '../../../custom-shimmer-placeholder'

import { makeStyles } from './flash-game-list-item.styles'
import { useStores } from '@models'

const darkShimmerColors = [colors.palette.black1C, colors.palette.grey1D, colors.palette.black1C]
const lightShimmerColors = [colors.palette.greyEC, colors.palette.greyFA, colors.palette.greyEC]

interface ListItemProps {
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

const PracticeBadge = () => {
  const styles = makeStyles(colors, false)
  return (
    <View style={styles.PracticeGameBadge}>
      <CustomText style={styles.PracticeGameBadgeText}>PRACTICE GAME</CustomText>
    </View>
  )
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
  const { type, ImageSource, label, value, containerStyle, styles, activeTableCount = 0, isLoading = false, isDark = false, iconType = 'image', roomName } = props
  const showActiveTableBadge: boolean = (label === 'Blinds' && activeTableCount)
  const isDataLoading = isLoading && ['Min Buy-in', 'Playing'].includes(label)
  const shimmerColors = isDark ? darkShimmerColors : lightShimmerColors
  if (type === 'big-label') {
    return (
      <View testID={`games-lobby-flash-item-${roomName}-${label}-big-label`} style={containerStyle}>
        <View style={styles.BigLabelContainer}>
          <CustomText style={styles.BigLabelContentValue}>{value}</CustomText>
        </View>
        <CustomText style={styles.BigLabelContentText}>{label}</CustomText>
      </View>
    )
  } else {
    return (
      <View style={containerStyle}>
        <View testID={`games-lobby-flash-item-${roomName}-${label}-image`} style={styles.ContentIconContainer}>
          {
            iconType === 'image'
              ? <CustomImage style={styles.ContentIcon} source={ImageSource} />
              : <ImageSource width={14} height={14} style={styles.ContentIconSvg} />
          }
        </View>
        <View style={styles.PlayingCountContainer}>
          {
            !isDataLoading
              ? <CustomText testID={`games-lobby-flash-item-${roomName}-${label}-${value}`} style={styles.ContentValue}>{value}</CustomText>
              : <CustomShimmerPlaceholder style={styles.ShimmerValuePlaceholder} shimmerColors={shimmerColors} />
          }
          {
            showActiveTableBadge
              ? (
                <View testID={`games-lobby-flash-item-${roomName}-${label}-active-badge`} style={styles.PlayingIconWrapper} >
                  <CustomImage style={styles.PlayingIcon} source={images['image_open_table_white']} />
                  <CustomText style={styles.PlayingIconValue}>{activeTableCount}</CustomText>
                </View>
                )
              : null
          }
        </View>
        <CustomText testID={`games-lobby-flash-item-${roomName}-${label}`} style={styles.ContentText}>{label}</CustomText>
      </View>
    )
  }
}

const GameTypeBadge = ({ gameId = 1, styles }) => {

  return (
    <View style={[styles.GameTypeBadge, GameVariantColorPresets[gameId], gameId === GAME_ID.SUPER_HOLD_EM && styles.GameTypeBadgeSuperHoldem]}>
      <CustomText style={styles.GameTypeBadgeText}>{GameVariants[gameId] || GameVariants[1]}</CustomText>
    </View>
  )
}

const FlashExtraBadge = (props:any) => {
  const { styles, showCustomPracticeBadge = false, lbPrize = false } = props
  const helperText = showCustomPracticeBadge
    ? "Play for free & practice your skills"
    : "Fold & Switch To New Table Instantly"
  return (
    <View style={styles.PracticeGameContainer}>
      <CustomText style={styles.PracticeGameBadgeHelperText}>{helperText}</CustomText>
      { showCustomPracticeBadge
        ? <PracticeBadge />
        : lbPrize
          ? <View style={styles.LeaderboardInfoContainer}>
                <View style={styles.LeaderboardEdge} />
                <CustomImage source={images.image_cash_item_leaderboard} style={styles.LeaderboardPrizeIcon} />
                <CustomText style={styles.LeaderboardPrizeText}>{`Win ${convertNumberToCommasKLC(lbPrize)} Daily`}</CustomText>
              </View>
          : null
      }
    </View>
  )
}

const ZoomBadge = (props:any) => {
  const { styles } = props
  return (
    <View style={styles.ZoomBadge}>
      <CustomImage resizeMode={'contain'} style={styles.FlashLogo} source={images['image_flash_logo']} />
    </View>
  )
}

const RITBadge = (props:any) => {
  const { styles, gameId } = props
  const position = gameId === 21 ? { left: 108 } : { left: 86 }
  return (
    <View style={{ ...styles.RITBadge, ...position }}>
      <CustomImage source={images['rit_icon']} height={10} width={27}/>
    </View>
  )
}

const Container = Device.isIOS ? CustomTouchable : CustomTouchableOpacity

const FlashGameListItemComponent: React.FunctionComponent<ListItemProps> = (props) => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { item, onPress, onLongPress, gameListType = GAME_LIST_TYPE.CASH_GAME, activeTableCount = 0, isLoading = false, containerStyle } = props

  const { gameId = 0, playersCount = 0, minBuyIn = 0, coinType = COIN_TYPE.CASH, isRit, roomName, configId, lbPrize } = item

  const store = useStores()
  const { showDebugInfo } = store.DebuggerStore

  const isPracticeGame = coinType === COIN_TYPE.PRACTICE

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
      activeTableCount
    },
    {
      key: 'playing',
      type: 'default',
      iconType: 'image',
      ImageSource: images.image_games_tournament_players,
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
      iconType: 'image',
      ImageSource: images.image_games_tournament_entry,
      value: convertNumberToCommasKLC(minBuyIn, true, false, false),
      label: 'Min Buy-in',
      containerStyle: styles.BottomContent,
      activeTableCount
    }
  ]

  return (
    <Container
      testID={`games-lobby-flash-item-${roomName}`}
      useRn={false}
      entering={FadeInLeft.springify()}
      animationType={Device.isIOS ? AnimationType.PRESS : AnimationType.OPACITY}
      cardView={true}
      onPress={onItemPress}
      onLongPress={onItemLongPress}
      style={[styles.CardViewFlash, containerStyle]}
    >
      <CustomImage resizeMode={'contain'} style={styles.ZoomListBackgroundImg} source={images['image_zoom_list']} />

      {!Device.isRelease && showDebugInfo ? (
        <CustomText style={styles.TestLabel}>
          {roomName} || {configId} || {coinType === COIN_TYPE.CASH ? 'Cash' : 'Play Chips'}
        </CustomText>
      ) : null}

      <View style={styles.DetailsContainer}>
        {showCustomPracticeBadge && <View style={styles.PracticeIndicator} />}

        <View style={styles.ContentContainer}>
          {dataItems.map((dataItem) => (
            <DataItem key={dataItem.key} {...dataItem} styles={styles} isLoading={isLoading} isDark={isDark} roomName={roomName} />
          ))}
        </View>
      </View>

      <ZoomBadge styles={styles} />

      {isRit ? <RITBadge styles={styles} gameId={gameId} /> : null}

      <FlashExtraBadge styles={styles} showCustomPracticeBadge={showCustomPracticeBadge} lbPrize={lbPrize} />

      <GameTypeBadge gameId={gameId} styles={styles} />
    </Container>
  )
}

export const FlashGameListItem = memo(FlashGameListItemComponent)
