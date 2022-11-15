import React, { memo, useCallback } from 'react'
import { View } from 'react-native'

import { convertNumberToCommasKLC, Device, images } from '@utils'
import { COIN_TYPE, GAME_LIST_TYPE, GameVariantColorPresets, GameVariants } from '@constants'
import { colors, useTheme } from '@theme'
import { CustomGradient } from '../../../custom-gradient/custom-gradient'
import { CustomImage, CustomPressable, CustomText } from '../../../custom-native-components'
import { PulsatingDot } from '../../../pulsating-dot'

import { ListItemProps } from './cash-game-list-item.props'
import { makeStyles } from './cash-game-list-item.styles'
import { CustomShimmerPlaceholder } from '../../../custom-shimmer-placeholder'
import { Layout, SlideInLeft, SlideInRight } from 'react-native-reanimated'

const darkShimmerColors = [colors.palette.black1C, colors.palette.grey1D, colors.palette.black1C]
const lightShimmerColors = [colors.palette.greyEC, colors.palette.greyFA, colors.palette.greyEC]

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
  const { type, imageSource, label, value, containerStyle, styles, activeTableCount = 0, isLoading = false, isDark = false } = props
  const showActiveTableBadge: boolean = (label === 'Blinds' && activeTableCount)
  const isDataLoading = isLoading && ['Min Buy-in', 'Playing'].includes(label)
  const shimmerColors = isDark ? darkShimmerColors : lightShimmerColors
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
        <View style={styles.ContentIconContainer}><CustomImage style={styles.ContentIcon} source={imageSource} /></View>
        <View style={styles.PlayingCountContainer}>
          {
            !isDataLoading
              ? <CustomText style={styles.ContentValue}>{value}</CustomText>
              : <CustomShimmerPlaceholder style={styles.ShimmerValuePlaceholder} shimmerColors={shimmerColors} />
          }
          {
            showActiveTableBadge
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
}

const GameTypeBadge = (props:any) => {
  const { styles, gameId } = props

  return (
    <View style={[styles.GameTypeBadge, GameVariantColorPresets[gameId]]}>
      <CustomText style={styles.GameTypeBadgeText}>{GameVariants[gameId] || GameVariants[1]}</CustomText>
    </View>
  )
}

const LeaderBoardActiveBadge = (props:any) => {
  const { styles } = props
  const gradient = [colors.palette.green44A, colors.palette.green2FC]
  return (
    <CustomGradient
      colors={gradient}
      useAngle={true}
      angle={120}
      style={styles.ActiveBadge}
      locations={[0.1, 1]}
    >
      <PulsatingDot />
      <CustomText style={styles.ActiveBadgeText}>Leaderboards Active</CustomText>
    </CustomGradient>
  )
}

const PracticeGameBadge = (props:any) => {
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

const ZoomBadge = (props:any) => {
  const { styles, isRit = false } = props
  return (
    <View style={styles.ZoomBadge}>
      {isRit &&
        <View style={styles.RITBlock}>
          <CustomImage source={images['rit_icon']} height={10} width={27}/>
        </View>
      }
      <View style={styles.ZoomBadgeContainer}>
        <CustomImage resizeMode={'contain'} style={styles.FlashLogo} source={images['image_flash_logo']} />
      </View>
    </View>
  )
}

const VipBadge = (props:any) => {
  const { isDark = false, styles, imageUrl, imageWidth = 0, imageHeight = 0 } = props
  let gradient = [colors.palette.grey56, colors.palette.black00]
  if (!isDark) {
    gradient = [colors.palette.blueE8, colors.palette.blueE8]
  }
  return (
    <CustomGradient colors={gradient} style={styles.CardViewGradient} >
      <View style={styles.VipTagView}>
        <CustomImage resizeMode={'contain'} style={{ width: imageWidth, height: imageHeight }} source={{ uri: imageUrl }} />
      </View>
    </CustomGradient>
  )
}

const GameListItemComponent: React.FunctionComponent<ListItemProps> = (props) => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { item, onPress, gameListType = GAME_LIST_TYPE.CASH_GAME, activeTableCount = 0, isLoading = false, isRecentlyPlayed = false } = props

  const { gameId = 0, playersCount = 0, minBuyIn = 0, coinType = COIN_TYPE.CASH, imageUrl, imageWidth, imageHeight, listType, isRit, roomName, isActiveLeaderBoard } = item

  const isZoomGame = item.gameType === GAME_LIST_TYPE.ZOOM_GAME
  const isPracticeGame = coinType === COIN_TYPE.PRACTICE

  const showCustomPracticeBadge = isPracticeGame && gameListType === GAME_LIST_TYPE.CASH_GAME

  const onItemPress = useCallback(() => {
    onPress(item)
  }, [item])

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

  return (
      <CustomPressable
        entering={SlideInRight}
        exiting={isRecentlyPlayed ? null : SlideInLeft}
        layout={Layout.springify()}
        unstable_pressDelay={150}
        animated={true}
        cardView={true}
        onPress={onItemPress}
        style={[styles.Container, styles.CardView, showCustomPracticeBadge && styles.CardViewCustomPractice, isZoomGame && styles.CardViewZoom] }
      >
        { imageUrl ? <VipBadge isDark={isDark} styles={styles} imageUrl={imageUrl} imageWidth={imageWidth} imageHeight={imageHeight} /> : null }

        { isZoomGame ? <CustomImage resizeMode={'contain'} style={styles.ZoomListBackgroundImg} source={images['image_zoom_list']} /> : null }

        { isZoomGame && !Device.isRelease ? <CustomText style={styles.TestLabel}>{roomName}</CustomText> : null }

        <View style={styles.DetailsContainer}>

          { showCustomPracticeBadge && <View style={styles.PracticeIndicator} /> }

          <View style={styles.ContentContainer}>
            { dataItems.map((dataItem) => <DataItem key={dataItem.key} {...dataItem} styles={styles} isLoading={isLoading} isDark={isDark} />) }
          </View>

        </View>

        {isActiveLeaderBoard && isZoomGame ? <LeaderBoardActiveBadge styles={styles}/> : null}

        { isZoomGame ? <ZoomBadge isRit={isRit} styles={styles}/> : null}

        { showCustomPracticeBadge ? <PracticeGameBadge styles={styles} /> : null }

        <GameTypeBadge gameId={gameId} styles={styles}/>

      </CustomPressable>

  )
}

export const CashGameListItem = memo(GameListItemComponent)
