import React, { memo } from 'react'
import { Text, View } from 'react-native'
import Reanimated, { Layout, SlideInDown, SlideOutRight } from 'react-native-reanimated'

import { CardView, CustomImage } from '@components'
import { AudioPlayer, convertNumberToCommasKLC, Device, images } from '@utils'
import { COIN_TYPE, GameVariants, GAME_LIST_TYPE } from '@constants'

import Presets from './game-list-item.presets'
import { ListItemProps } from './game-list-item.props'
import { makeStyles } from './game-list-item.styles'
import ZoomIcon from '../../assets/round-image.svg'
import Badge from '../../assets/rectangle.svg'

const GameListItemComponent: React.FunctionComponent<ListItemProps> = (props) => {
  const { item, onPress, isPlaceholder, gameListType = GAME_LIST_TYPE.CASH_GAME } = props
  const {
    gameId = 0,
    bigBlind = 1,
    smallBlind = 1,
    playersCount = 0,
    minBuyIn = 0,
    coinType = COIN_TYPE.CASH,
  } = item
  const isZoomGame = item.listType === GAME_LIST_TYPE.ZOOM_GAME

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const showCustomPracticeBadge = gameListType === GAME_LIST_TYPE.CASH_GAME && coinType === COIN_TYPE.PRACTICE

  const getContentValue = (item) => {
    if (item) {
      return `${convertNumberToCommasKLC(smallBlind, true, false, false, false)}/${convertNumberToCommasKLC(
        bigBlind,
        true,
        false,
        false,
        false,
      )}`
    } else {
      return 0
    }
  }

  const onItemPress = (item) => {
    AudioPlayer.playClickSound()
    onPress(item)
  }

  return (
    <Reanimated.View
      entering={SlideInDown.duration(500)}
      exiting={SlideOutRight.duration(500)}
      layout={Layout.springify()}
      style={styles.Container}
    >
      <CardView
        isTouchable={true} shadowRatio={0.1} onPress={() => onItemPress(item)}
        style={[styles.CardView, showCustomPracticeBadge && styles.CardViewCustomPractice, isZoomGame && styles.CardViewZoom]}
      >
        {item?.backgroundImageUrl ? (<CustomImage resizeMode={'cover'}
          source={{ uri: item.backgroundImageUrl }}
          style={styles.CardBackground}/>) : null}
        {isZoomGame && (
          <CustomImage resizeMode={'contain'} style={styles.ZoomListBackgroundImg} source={images['image_zoom_list']} />
        )}
        {isZoomGame && (Device.isDebug || Device.isStaging) ? <Text style={styles.TestLabel}>{item.roomName}</Text> : null}
        <View style={{ flexDirection: 'row' }}>
          { showCustomPracticeBadge && <View style={styles.PracticeIndicator} /> }
        <View style={styles.ContentContainer}>
          {!isPlaceholder && (
            <>
              <View style={styles.TopContent}>
                <View style={styles.ContentIconContainer}>
                  <CustomImage
                    style={styles.ContentIcon}
                    source={images['image_cash_games_blinds_icon']}
                  />
                </View>
                <Text style={item.backgroundImageUrl ? styles.ContentValueTag : styles.ContentValue}>
                  {getContentValue(item)}
                </Text>
                <Text style={styles.ContentText}>Blinds</Text>
              </View>
              <View style={styles.MiddleContent}>
                <View style={styles.ContentIconContainer}>
                  <CustomImage
                    style={styles.ContentIcon}
                    source={images['image_cash_games_players_icon']}
                  />
                </View>
                <Text style={item?.backgroundImageUrl ? styles.ContentValueTag : styles.ContentValue}>
                  {item && playersCount}
                </Text>
                <Text style={styles.ContentText}>Playing</Text>
              </View>
              {
                coinType === COIN_TYPE.PRACTICE
                  ? (
                    <View style={styles.BottomContentFree}>
                      <View style={styles.FreeBuyinContainer}>
                        <Text style={styles.ContentValueFree}>FREE</Text>
                      </View>
                      <Text style={styles.ContentTextFree}>Buy-in</Text>
                    </View>
                    )
                  : (
                    <View style={styles.BottomContent}>
                      <View style={styles.ContentIconContainer}>
                        <CustomImage
                          style={styles.ContentIcon}
                          source={images['image_cash_games_buy_in_icon']}
                        />
                      </View>
                      <Text style={item.backgroundImageUrl ? styles.ContentValueTag : styles.ContentValue}>{item && convertNumberToCommasKLC(minBuyIn, true, false, false)}</Text>
                      <Text style={styles.ContentText}>Min Buy-in</Text>
                    </View>
                    )
              }
            </>
          )}
        </View>
        </View>
        {item.isRit && isZoomGame &&
          <View style={styles.RITBlock}>
            <CustomImage source={images['rit_icon']} height={10} width={27}/>
            {/* <Text style={styles.RITText}>Run It Twice</Text> */}
          </View>
        }
        {showCustomPracticeBadge && (
          <View style={styles.PracticeGameContainer}>
            <View style={styles.PracticeGameBadge}>
              <Text style={styles.PracticeGameBadgeText}>PRACTICE GAME</Text>
            </View>
            <Text style={styles.PracticeGameBadgeHelperText}>Play for free & practice your skills</Text>
          </View>
        )}
      </CardView>
      {!isPlaceholder && (
        <View style={[styles.GameTypeBadge, Presets[gameId]]}>
          <Text style={styles.GameTypeBadgeText}>{GameVariants[gameId] ? GameVariants[gameId].toUpperCase() : GameVariants[1].toUpperCase()}</Text>
        </View>
      )}
      {isZoomGame && (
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
      )}
    </Reanimated.View>
  )
}

export const GameListItem = memo(GameListItemComponent)
