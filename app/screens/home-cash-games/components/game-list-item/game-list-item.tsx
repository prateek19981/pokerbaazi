import React, { memo, useRef } from 'react'
import { Text, View } from 'react-native'

import { CardView, CustomGradient, CustomImage } from '@components'
import { AudioPlayer, convertNumberToCommasKLC, Device, images } from '@utils'
import { COIN_TYPE, GameVariants, GAME_LIST_TYPE } from '@constants'
import { colors, useTheme } from '@theme'

import Presets from './game-list-item.presets'
import { ListItemProps } from './game-list-item.props'
import { makeStyles } from './game-list-item.styles'
import ZoomIcon from '../../assets/round-image.svg'
import Badge from '../../assets/rectangle.svg'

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
  const { type, imageSource, label, value, containerStyle, styles } = props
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
        <Text style={styles.ContentValue}>{value}</Text>
        <Text style={styles.ContentText}>{label}</Text>
      </View>
    )
  }
}

const ZoomBadge = (props: { styles: any }) => {
  const { styles } = props
  return (
    <View style={styles.ZoomBadgeContainer}>
      <View style={styles.ZoomGameTypeBadge}>
        <ZoomIcon />
      </View>
      <View style={styles.Badge}>
        <Badge width={136} height={20} />
      </View>
      <View style={styles.ZoomBadgeText}>
        <Text style={styles.GameTypeBadgeText}>Fast play with </Text>
        <Text style={styles.FlashBadgeText}>FLASH</Text>
      </View>
    </View>
  )
}

const GameTypeBadge = (props:any) => {
  const { styles, gameId } = props
  const label = (GameVariants[gameId] || GameVariants[1]).toUpperCase()

  return (
    <View style={[styles.GameTypeBadge, Presets[gameId]]}>
      <Text style={styles.GameTypeBadgeText}>{label}</Text>
    </View>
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

const RitBadge = (props:any) => {
  const { styles } = props
  return (
    <View style={styles.RITBlock}>
      <CustomImage source={images['rit_icon']} height={10} width={27}/>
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

  const { item, onPress, gameListType = GAME_LIST_TYPE.CASH_GAME } = props

  const { gameId = 0, playersCount = 0, minBuyIn = 0, coinType = COIN_TYPE.CASH, imageUrl, imageWidth, imageHeight, listType, isRit, roomName } = item

  const isZoomGame = listType === GAME_LIST_TYPE.ZOOM_GAME
  const isPracticeGame = coinType === COIN_TYPE.PRACTICE

  const showCustomPracticeBadge = isPracticeGame && gameListType === GAME_LIST_TYPE.CASH_GAME

  const onItemPress = useRef(() => {
    AudioPlayer.playClickSound()
    onPress(item)
  }).current

  const dataItems = [
    {
      key: 'blinds',
      type: 'default',
      imageSource: images['image_cash_games_blinds_icon'],
      value: getBlindsText(item),
      label: 'Blinds',
      containerStyle: styles.TopContent,
    },
    {
      key: 'playing',
      type: 'default',
      imageSource: images['image_cash_games_players_icon'],
      value: playersCount || 0,
      label: 'Playing',
      containerStyle: styles.MiddleContent,
    },
    isPracticeGame ? {
      key: 'min-buy-in',
      type: 'big-label',
      value: 'FREE',
      label: 'Buy-in',
      containerStyle: styles.BottomContentFree,
    } : {
      key: 'min-buy-in',
      type: 'default',
      imageSource: images['image_cash_games_buy_in_icon'],
      value: convertNumberToCommasKLC(minBuyIn, true, false, false),
      label: 'Min Buy-in',
      containerStyle: styles.BottomContent,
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

        { (isRit && isZoomGame) ? <RitBadge styles={styles}/> : null}

        { showCustomPracticeBadge ? <PracticeGameBadge styles={styles} /> : null }

      </CardView>

      <GameTypeBadge gameId={gameId} styles={styles}/>

      {isZoomGame ? <ZoomBadge styles={styles}/> : null}

    </View>
  )
}

export const GameListItem = memo(GameListItemComponent)
