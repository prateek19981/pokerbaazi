import React, { memo, useCallback } from 'react'
import { Text, View } from 'react-native'

import { CardView } from '../../../card-view/card-view'
import { CustomGradient } from '../../../custom-gradient/custom-gradient'
import { CustomImage } from '../../../custom-image/custom-image'
import { AudioPlayer, convertNumberToCommasKLC, Device, images } from '@utils'
import { COIN_TYPE, GameVariants, GAME_LIST_TYPE, GameVariantColorPresets } from '@constants'
import { colors, useTheme } from '@theme'

import { ListItemProps } from './cash-game-list-item.props'
import { makeStyles } from './cash-game-list-item.styles'
import { PulsatingDot } from '../../../pulsating-dot'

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
  const { type, imageSource, label, value, containerStyle, styles, activeTableCount = 0 } = props
  const showActiveTableBadge: boolean = (label === 'Playing' && activeTableCount)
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
        <View style={styles.ContentIconContainer}><CustomImage style={styles.ContentIcon} source={imageSource} /></View>
        <View style={styles.PlayingCountContainer}>
          <Text style={styles.ContentValue}>{value}</Text>
          {
            showActiveTableBadge
              ? (
                <View style={styles.PlayingIconWrapper} >
                  <CustomImage style={styles.PlayingIcon} source={images['image_open_table_white']} />
                  <Text style={styles.PlayingIconValue}>{activeTableCount}</Text>
                </View>
                )
              : null
          }
        </View>
        <Text style={styles.ContentText}>{label}</Text>
      </View>
    )
  }
}

const GameTypeBadge = (props:any) => {
  const { styles, gameId } = props
  const label = (GameVariants[gameId] || GameVariants[1]).toUpperCase()

  return (
    <View style={[styles.GameTypeBadge, GameVariantColorPresets[gameId]]}>
      <Text style={styles.GameTypeBadgeText}>{label}</Text>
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
      <Text style={styles.ActiveBadgeText}>Leaderboards Active</Text>
    </CustomGradient>
  )
}

const PracticeGameBadge = (props:any) => {
  const { styles } = props
  return (
    <View style={styles.PracticeGameContainer}>
      <View style={styles.PracticeGameBadge}>
        <Text style={styles.PracticeGameBadgeText}>PRACTICE GAME</Text>
      </View>
      <Text style={styles.PracticeGameBadgeHelperText}>Play for free & practice your skills</Text>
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

  const { item, onPress, gameListType = GAME_LIST_TYPE.CASH_GAME, activeTableCount = 0 } = props

  const { gameId = 0, playersCount = 0, minBuyIn = 0, coinType = COIN_TYPE.CASH, imageUrl, imageWidth, imageHeight, listType, isRit, roomName, isActiveLeaderBoard } = item

  const isZoomGame = listType === GAME_LIST_TYPE.ZOOM_GAME
  const isPracticeGame = coinType === COIN_TYPE.PRACTICE

  const showCustomPracticeBadge = isPracticeGame && gameListType === GAME_LIST_TYPE.CASH_GAME

  const onItemPress = useCallback(() => {
    AudioPlayer.playClickSound()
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
    <View style={styles.Container}>
      <CardView
        isTouchable={true}
        shadowRatio={0.1}
        onPress={onItemPress}
        style={[styles.CardView, showCustomPracticeBadge && styles.CardViewCustomPractice, isZoomGame && styles.CardViewZoom] }
      >
        { imageUrl ? <VipBadge isDark={isDark} styles={styles} imageUrl={imageUrl} imageWidth={imageWidth} imageHeight={imageHeight} /> : null }

        { isZoomGame ? <CustomImage resizeMode={'contain'} style={styles.ZoomListBackgroundImg} source={images['image_zoom_list']} /> : null }

        { isZoomGame && !Device.isRelease ? <Text style={styles.TestLabel}>{roomName}</Text> : null }

        <View style={styles.DetailsContainer}>

          { showCustomPracticeBadge && <View style={styles.PracticeIndicator} /> }

          <View style={styles.ContentContainer}>
            { dataItems.map((dataItem) => <DataItem key={dataItem.key} {...dataItem} styles={styles}/>) }
          </View>

        </View>

        {isActiveLeaderBoard && isZoomGame ? <LeaderBoardActiveBadge styles={styles}/> : null}

        { isZoomGame ? <ZoomBadge isRit={isRit} styles={styles}/> : null}

        { showCustomPracticeBadge ? <PracticeGameBadge styles={styles} /> : null }

      </CardView>

      <GameTypeBadge gameId={gameId} styles={styles}/>

    </View>
  )
}

export const CashGameListItem = memo(GameListItemComponent)
