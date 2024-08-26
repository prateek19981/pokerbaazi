import React, { useCallback, useMemo, useRef, useState } from 'react'
import { View } from 'react-native'
import Reanimated, { Extrapolation, FadeInDown, interpolate, runOnJS, SharedValue, useAnimatedStyle, useSharedValue, withSpring, withTiming } from 'react-native-reanimated'
import { FlatList, Gesture, GestureDetector } from 'react-native-gesture-handler'
import { snapPoint } from 'react-native-redash'

import { CustomFastText, CustomTouchableOpacity, ReanimatedIcon } from '@components'
import { getGameListType, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { StoreRef, useStores } from '@models'
import { GameVariants } from '@constants'

import { AppStaticConfigData } from '../../../../../../models/app-static-config'
import { CHAT_PHRASES_MIN_HEIGHT, HEIGHT_SNAP_POINTS, styles } from './chat-templates.styles'

const ReanimatedGestureFlatList = Reanimated.createAnimatedComponent(FlatList)


interface IHeaderProps {
  toggleList: () => void
  height: SharedValue<number>
}

interface IChatTemplates {
  onClickChatPhrases: (item: string) => void
}

const stripEmojis = (str: string): string =>
  str
    .replace(/([\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDD10-\uDDFF])/g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s/g, '')
    .replace(/[^a-zA-Z ]/g, '')
    .toLowerCase()
    .trim()

const Header = (props: IHeaderProps) => {
  const { toggleList, height } = props

  const animatedStyle = useAnimatedStyle(() => {
    const rotateDeg = interpolate(height.value, HEIGHT_SNAP_POINTS, [270, 90], Extrapolation.CLAMP)
    return {
      transform: [{ rotate: `${rotateDeg}deg` }]
    }
  })

  return (
    <CustomTouchableOpacity style={styles.ExpandButton} onPress={toggleList}>
      <ReanimatedIcon size={30} name={'header-back'} style={[styles.ExpandIcon, animatedStyle]} />
    </CustomTouchableOpacity>
  )
}

export const ChatTemplates = (props: IChatTemplates) => {

  const store = useStores()

  const { onClickChatPhrases } = props
  const isExpanded = useRef(false)
  const [ isHorizontal, setIsHorizontal ] = useState(true)
  const { chatPhrases: chatPhrasesFromConfig = AppStaticConfigData.chatConfig.chatPhrases } = StoreRef.store.AppStaticConfigStore || {}

  const height = useSharedValue(0, true)
  const offset = useSharedValue(0, true)

  const animatedStyle = useAnimatedStyle(() => {
    return {
      height: CHAT_PHRASES_MIN_HEIGHT - height.value
    }
  })

  const sendEvent = (isExpand: boolean) => {

    if(isExpanded.current !== isExpand) {

      isExpanded.current = isExpand
      const table = store.PokerTables.activeTable

      if(table) {
        const gameState = table.c?.gameState || {}
        const eventName = isExpand ? TRACK_EVENTS.GAME_CHAT_TEMPLATE_MESSAGES_EXPAND : TRACK_EVENTS.GAME_CHAT_TEMPLATE_MESSAGES_COLLAPSE
        trackEventCleverTap(eventName, store.AuthStore, {
          game_type: GameVariants[table.gameId] || null,
          list_type: getGameListType(gameState),
          table_id: table.roomId,
          big_blind: gameState?.gameBigBlind,
          min_buy_in: gameState?.gameMinBuyIn,
          max_player: table.numberOfSeats,
          active_player: gameState.userSeats.length,
        })
      }
    }
  }

  const toggleList = useCallback(() => {
    if (isHorizontal) {
      height.value = withSpring(HEIGHT_SNAP_POINTS[0], { mass: 0.5 })
    } else {
      height.value = withTiming(HEIGHT_SNAP_POINTS[1], { duration: 300 })
    }
    sendEvent(isHorizontal)
    setIsHorizontal(!isHorizontal)
  },[isHorizontal])

  const adjustHorizontal = useRef((height: number): void => {
    if (height > -50) {
      setIsHorizontal(true)
    } else {
      setIsHorizontal(false)
    }
  }).current

  const panGesture = useMemo(() => Gesture.Pan()
    .activeOffsetY([-10, 10])
    .onStart(() => {
      offset.value = height.value
    })
    .onChange(({ translationY }) => {
      let newHeight = offset.value + translationY
      if (newHeight < HEIGHT_SNAP_POINTS[0] - 50) {
        newHeight = HEIGHT_SNAP_POINTS[0] - 50
      } else if (newHeight > 0) {
        newHeight = 0
      }
      height.value = newHeight
      runOnJS(adjustHorizontal)(newHeight)
    })
    .onEnd(({ velocityY }) => {
      const snapPointY = snapPoint(height.value, velocityY, HEIGHT_SNAP_POINTS)
      height.value = withSpring(snapPointY, { velocity: velocityY, mass: 0.5 })
      runOnJS(sendEvent)(snapPointY < -50)
      runOnJS(adjustHorizontal)(snapPointY)
    })
  , [])

  const renderItem = useCallback(({ item }) => {
    return (
      <View key={stripEmojis(String(item))} style={styles.ChatItemContainerParent}>
        <CustomTouchableOpacity onPress={() => onClickChatPhrases(item)} style={[styles.ChatItemContainer, !isHorizontal && styles.ChatItemVertical]}>
          <CustomFastText numberOfLines={2} style={styles.ChatItemText}>{item}</CustomFastText>
        </CustomTouchableOpacity>
      </View>
    )
  }, [isHorizontal])

  if (!chatPhrasesFromConfig.length) {
    return null
  }

  return (
    <>
      {!isHorizontal ? (
        <CustomTouchableOpacity activeOpacity={1} onPress={toggleList} style={styles.BackDrop}></CustomTouchableOpacity>
      ) : null}
      <GestureDetector gesture={panGesture}>
        <Reanimated.View style={[styles.Container, animatedStyle]} entering={FadeInDown}>
          <Header toggleList={toggleList} height={height} />
          <ReanimatedGestureFlatList
            data={chatPhrasesFromConfig}
            keyExtractor={(item) => stripEmojis(String(item))}
            renderItem={renderItem}
            style={styles.ListContainer}
            contentContainerStyle={styles.ListContentContainer}
            horizontal={isHorizontal}
            showsHorizontalScrollIndicator={false}
            showsVerticalScrollIndicator={false}
          />
        </Reanimated.View>
      </GestureDetector>
    </>
  )
}
