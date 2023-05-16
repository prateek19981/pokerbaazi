import React, { forwardRef, memo, useImperativeHandle, useRef } from 'react'
import { View } from 'react-native'
import Animated, { interpolate, runOnJS, useAnimatedReaction, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import uniq from 'lodash/uniq'

import { CustomImage, CustomLottieView, CustomText, CustomTextInput, CustomTouchableOpacity, IconCard, Icon, ReanimatedCustomImage } from '@components'
import { images } from '@utils'
import { colors } from '@theme'
import { GAME_ID, GameVariants } from '@constants'
import { Logger } from '@services'

import loader from '../assets/table-tab-loader.json'

import { TabsProps } from './tabs.props'
import { styles } from './tabs.styles'

interface TabsInfoRef {
  active: boolean
  gameId: number
  viewRef
}

let cache = []

const limit = (v, activeTabsCount) => {
  v = Math.max(v, 0)
  v = Math.min(activeTabsCount - 1, v)
  return v
}

const compare = (a1, a2) => {
  return a1.length === a2.length && a1.every((v, i) => v === a2[i])
}

const tabCards = new Array(6).fill('')

const Tab = forwardRef((props : any, ref) => {
  const { tabInfo, index, position, activeTabsCount, joinSimilarHighlightOpacity, centerTabVisibility, animationDuration, onTabPress } = props

  const tabCardsRef = useRef([]).current
  const tabTitleRef = useRef(null)
  const tabTimerRef = useRef(null)
  const totalPotAmountRef = useRef(null)

  const visibility = useSharedValue(index === 0 ? 1 : 0)
  const turnIndicatorOpacity = useSharedValue(0)
  const cardsOpacity = useSharedValue(0)
  const isZoomGame = useSharedValue(0)
  const totalPotAmountOpacity = useSharedValue(0)

  const setTabVisibility = useRef((toValue:number, duration = animationDuration) => {
    if (duration) {
      visibility.value = withTiming(toValue, { duration })
    } else {
      visibility.value = toValue
    }
  }).current

  const setTurnIndicator = useRef((toValue:number, duration = animationDuration) => {
    if (duration) {
      turnIndicatorOpacity.value = withTiming(toValue, { duration })
    } else {
      turnIndicatorOpacity.value = toValue
    }
  }).current

  const showTabCards = useRef((cards: string[], duration = animationDuration) => {
    tabCardsRef.forEach((cardRef, index) => {
      if (cards[index]) {
        cardRef?.setIcon(cards[index])
        cardRef?.setNativeProps({ display: 'flex' })
      } else {
        cardRef?.setNativeProps({ display: 'none' })
      }
    })
    if (duration) {
      cardsOpacity.value = withTiming(1, { duration })
    } else {
      cardsOpacity.value = 1
    }
  }).current

  const hideTabCards = useRef((duration = animationDuration) => {
    if (duration) {
      cardsOpacity.value = withTiming(0, { duration })
    } else {
      cardsOpacity.value = 0
    }
  }).current

  const updatedTabTimer = useRef((value:number|string) => {
    tabTimerRef.current?.setNativeProps({ text: `${value}` })
  }).current

  const setTabGameId = useRef((gameId: number, isZoom = false) => {

    if (isZoom) {
      isZoomGame.value = 1
      tabTitleRef.current?.setNativeProps({ text: '' })
    } else {
      isZoomGame.value = 0
      tabInfo.gameId = gameId
      tabTitleRef.current?.setNativeProps({ text: gameId === 21 ? 'SUPER' : GameVariants[gameId].toUpperCase() })
    }
    tabCardsRef.forEach(card => {
      card?.setNativeProps({
        style: gameId === GAME_ID.HOLD_EM
          ? styles.TabCard
          : gameId === GAME_ID.PLO_6
            ? styles.TabCardPLO6
            : styles.TabCardPLO
      })
    })
  }).current

  const updateTabPotAmount = useRef((amount, hidePot, duration = 150) => {
    const isHide = hidePot || (amount === '0' || amount === '0BB')
    const toValue = isHide ? 0 : 1
    const text = isHide ? '' : `${amount}`

    if (!tabInfo) return

    totalPotAmountRef.current?.setNativeProps({ text })

    if (toValue === totalPotAmountOpacity.value) return

    if (duration) {
      totalPotAmountOpacity.value = withTiming(toValue, { duration })
    } else {
      totalPotAmountOpacity.value = toValue
    }

  }).current

  const tabHighlightStyle = useAnimatedStyle(() => {
    const tabsRange = Array(activeTabsCount.value).fill(0).map((_, i) => i)
    const inputRange = [-1, ...tabsRange, activeTabsCount.value]
    const outputRange = [index === (activeTabsCount.value - 1) ? 1 : 0, ...tabsRange.map(i => index === i ? 1 : 0), index === 0 ? 1 : 0]
    return {
      opacity: interpolate(position.value, inputRange, outputRange) - joinSimilarHighlightOpacity.value
    }
  })

  const tabAnimatedStyle = useAnimatedStyle(() => {
    return {
      opacity: visibility.value,
      transform: [
        { scale: visibility.value },
        { translateX: index === 0 ? (1 - centerTabVisibility.value) * 39 : 0 }
      ]
    }
  }, [])

  const zoomLogoAnimatedStyle = useAnimatedStyle(() => {
    return { opacity: isZoomGame.value - cardsOpacity.value }
  }, [])

  const cardsAnimatedStyle = useAnimatedStyle(() => {
    return { opacity: cardsOpacity.value }
  }, [])

  const tabTitleAnimatedStyle = useAnimatedStyle(() => {
    return { opacity: 1 - cardsOpacity.value }
  }, [])

  const turnIndicatorAnimatedStyle = useAnimatedStyle(() => {
    return {
      opacity: turnIndicatorOpacity.value,
      transform: [
        { scale: turnIndicatorOpacity.value }
      ]
    }
  }, [])

  const potAmountAnimatedStyle = useAnimatedStyle(() => {
    return {
      opacity: totalPotAmountOpacity.value,
      transform: [
        { scale: totalPotAmountOpacity.value }
      ]
    }
  }, [])

  useImperativeHandle(ref, () => ({
    setTabVisibility,
    setTurnIndicator,
    showTabCards,
    hideTabCards,
    setTabGameId,
    updatedTabTimer,
    updateTabPotAmount,

  }))

  return (
    <Animated.View style={[styles.PokerTableTabsButton, tabAnimatedStyle]}>
      <View style={styles.Button}>
        <CustomImage style={styles.PokerTableTabsButtonImage} source={images.image_table_switch_normal} fadeDuration={0} resizeMode={'contain'} />

        <ReanimatedCustomImage
          style={[styles.PokerTableTabsButtonImage, tabHighlightStyle]}
          source={images.image_table_switch_active}
          resizeMode={'contain'}
        />

        <Animated.View style={[styles.TabCardsContainer, cardsAnimatedStyle]} pointerEvents={'none'}>
          {tabCards.map((item, cardIndex) => (
            <IconCard
              ref={ref => { tabCardsRef[cardIndex] = ref }}
              key={item + cardIndex}
              card={item}
              deck={'tab'}
            />
          ))}
        </Animated.View>
        <Animated.View style={[styles.PokerTableTabsButtonTitleContainer, tabTitleAnimatedStyle]}>
          <CustomTextInput
            ref={tabTitleRef}
            style={styles.PokerTableTabsButtonTitle}
            editable={false}
            focusable={false}
            underlineColorAndroid={null}
          />
        </Animated.View>
        <ReanimatedCustomImage source={images['image_flash_logo']} style={[styles.ZoomLogoImage, zoomLogoAnimatedStyle]} resizeMode={'contain'} />
        <CustomTouchableOpacity onPress={() => onTabPress?.(index)} style={styles.Touchable}/>
      </View>

      <Animated.View style={[styles.UserTurnNotification, turnIndicatorAnimatedStyle]}>
        <CustomTextInput
          ref={tabTimerRef}
          style={styles.Exclamation}
          focusable={false}
          underlineColorAndroid={null}
          editable={false}
        />
      </Animated.View>

      <Animated.View style={[styles.ChipContainer, potAmountAnimatedStyle]}>
        <CustomTextInput ref={totalPotAmountRef} style={styles.ChipAmount} editable={false} underlineColorAndroid={null}/>
        <CustomImage source={images.image_chip_default} style={styles.Chip} />
      </Animated.View>

    </Animated.View>
  )
})

export const Tabs: React.FunctionComponent<TabsProps> = memo(forwardRef((props, ref) => {

  const { onTabPress, onJoinSimilarPress, maximumTabs = 3, animationDuration = 200, position, onActiveScreenChange } = props

  const tabsRange = new Array(maximumTabs).fill(0).map((_, i) => i)

  const tabsInfo = useRef<TabsInfoRef[]>(tabsRange.map(() => ({
    active: false,
    gameId: 0,
    viewRef: null
  }))).current

  const activeTabsCount = useSharedValue(0)
  const centerTabVisibility = useSharedValue(0)
  const lastTabVisibility = useSharedValue(0)
  const joinSimilarHighlightOpacity = useSharedValue(0)
  const loaderOpacity = useSharedValue(0)
  const activeTabsCountValue = useRef(0)

  const loaderRef = useRef(null)

  const insertTab = useRef((duration = animationDuration) => {
    if (activeTabsCountValue.current < maximumTabs) {
      if (activeTabsCountValue.current === maximumTabs - 1) {
        lastTabVisibility.value = withTiming(1, { duration })
      } else if (activeTabsCountValue.current === 1) {
        centerTabVisibility.value = withTiming(1, { duration })
      }
      tabsInfo[activeTabsCountValue.current]?.viewRef?.setTabVisibility(1, duration)
      tabsInfo[activeTabsCountValue.current].active = true

      activeTabsCountValue.current++
      activeTabsCount.value = activeTabsCountValue.current
    } else {
      Logger.warn(`Maximum (${maximumTabs}) number of tabs already added.`)
    }
  }).current

  const hideCards = useRef((index: number, duration = animationDuration) => {
    if (!tabsInfo[index]) return
    tabsInfo[index]?.viewRef?.hideTabCards(duration)
  }).current

  const toggleTurnTimer = useRef((index: number, toValue: number, duration = animationDuration) => {
    if (!tabsInfo[index]) return
    tabsInfo[index]?.viewRef?.setTurnIndicator(toValue, duration)
  }).current

  const removeTab = useRef((index: number, duration = animationDuration) => {
    hideCards(index, 0)
    toggleTurnTimer(index, 0, 0)
    if (index < maximumTabs && tabsInfo[index].active) {
      tabsInfo[index].active = false
      if (activeTabsCountValue.current === maximumTabs) {
        lastTabVisibility.value = withTiming(0, { duration })
      } else if (activeTabsCountValue.current === 2) {
        centerTabVisibility.value = withTiming(0, { duration })
      }
      tabsInfo[index]?.viewRef?.setTabVisibility(0, duration)

      activeTabsCountValue.current--
      activeTabsCount.value = activeTabsCountValue.current
    }
  }).current

  const resetLoader = useRef(() => {
    loaderRef.current?.reset()
  }).current

  const toggleJoinSimilarLoader = useRef((toValue: number, duration = animationDuration) => {
    loaderRef?.current?.play()
    if (duration) {
      loaderOpacity.value = withTiming(toValue, { duration }, () => !toValue && runOnJS(resetLoader)())
    } else {
      loaderOpacity.value = toValue
      !toValue && loaderRef.current?.reset()
    }
  }).current

  const toggleJoinSimilarHighlight = useRef((toValue: number, duration = animationDuration) => {
    if (duration) {
      joinSimilarHighlightOpacity.value = withTiming(toValue, { duration })
    } else {
      joinSimilarHighlightOpacity.value = toValue
    }
    toggleJoinSimilarLoader(toValue)
  }).current

  const showCards = useRef((index: number, cards: string[], duration = animationDuration) => {
    tabsInfo[index]?.viewRef?.showTabCards(cards, duration)
  }).current

  const setGameId = useRef((index: number, gameId: number, isZoom = false) => {
    const tabInfo = tabsInfo[index]
    if ((index >= 0) && (index < maximumTabs) && tabInfo.gameId !== gameId) {
      tabInfo?.viewRef?.setTabGameId(gameId, isZoom)
    }
  }).current

  const setTabTimer = useRef((tableIndex: number, time: number|string) => {
    tabsInfo[tableIndex]?.viewRef?.updatedTabTimer(time)
  }).current

  const updateTotalPotAmount = useRef((index, amount, hidePot, duration = 150) => {
    tabsInfo[index]?.viewRef?.updateTabPotAmount(amount, hidePot, duration)
  }).current

  const positionListener = useRef((position) => {
    let result = []
    const progress = position.value % 1
    const start = 0.1

    if (progress >= start && progress <= (1 - start)) {
      const tableOne = Math.floor(position.value)
      const tableTwo = Math.ceil(position.value)
      result.push(limit(tableOne, activeTabsCountValue.current))
      result.push(limit(tableTwo, activeTabsCountValue.current))

      result = uniq(result)
    } else {
      const tableOne = Math.floor(position.value)
      result.push(limit(tableOne, activeTabsCountValue.current))
    }

    if (!compare(cache, result)) {
      cache = result
      onActiveScreenChange(result)
    }
  }).current

  useAnimatedReaction(
    () => position,
    (position) => runOnJS(positionListener)(position),
    [onActiveScreenChange]
  )

  const joinSimilarTabAnimatedStyle = useAnimatedStyle(() => {
    return {
      opacity: 1 - lastTabVisibility.value,
      transform: [
        { scale: 1 - lastTabVisibility.value },
        { translateX: (1 - centerTabVisibility.value) * -39 }
      ]
    }
  }, [])

  const joinSimilarHighlightAnimatedStyle = useAnimatedStyle(() => {
    return { opacity: joinSimilarHighlightOpacity.value }
  }, [])

  const joinSimilarAddAnimatedStyle = useAnimatedStyle(() => {
    return { opacity: interpolate(loaderOpacity.value, [0, 0.5, 1], [1, 0, 0]) }
  }, [])

  const joinSimilarLoaderAnimatedStyle = useAnimatedStyle(() => {
    return { opacity: interpolate(loaderOpacity.value, [0, 0.49, 1], [0, 0, 1]) }
  }, [])

  useImperativeHandle(ref, () => ({
    insertTab,
    removeTab,
    toggleJoinSimilarHighlight,
    toggleTurnTimer,
    showCards,
    hideCards,
    setGameId,
    setTabTimer,
    updateTotalPotAmount,
    toggleJoinSimilarLoader,
    getCurrentTabsCount: () => activeTabsCountValue.current
  }))

  return (
    <View style={styles.TableTabs}>
        {tabsInfo.map((tabInfo, index) => (
         <Tab
           ref={ref => { tabsInfo[index].viewRef = ref }}
           key={`tab-${index}`}
           tabInfo={tabInfo}
           index={index}
           position={position}
           tabsRange={tabsRange}
           joinSimilarHighlightOpacity={joinSimilarHighlightOpacity}
           onTabPress={onTabPress}
           centerTabVisibility={centerTabVisibility}
           activeTabsCount={activeTabsCount}
         />
        ))}

      <Animated.View style={[styles.JoinSimilarTableTabButton, joinSimilarTabAnimatedStyle]}>
        <CustomTouchableOpacity activeOpacity={1} style={styles.Button} onPress={onJoinSimilarPress}>
          <CustomImage style={styles.PokerTableTabsButtonImage} source={images.image_table_switch_normal} fadeDuration={0} resizeMode={'contain'} />

          <ReanimatedCustomImage style={[styles.PokerTableTabsButtonImage, joinSimilarHighlightAnimatedStyle]} source={images.image_table_switch_active} resizeMode={'contain'} />

          <Animated.View style={[styles.JoinSimilarSubContainer, joinSimilarAddAnimatedStyle]}>
            <Icon style={styles.PokerTableTabsButtonJoinIcon} name={'addition'} color={colors.palette.whiteFF} />
            <CustomText style={styles.PokerTableTabsButtonJoinTitle}>Join Similar</CustomText>
          </Animated.View>
          <Animated.View style={[styles.JoinSimilarSubContainer, joinSimilarLoaderAnimatedStyle]}>
            <View style={styles.Button}>
              <CustomLottieView ref={loaderRef} source={loader} loop={true} style={styles.LoaderBlockStyle}/>
            </View>
          </Animated.View>
        </CustomTouchableOpacity>
      </Animated.View>

    </View>
  )
}), () => true)
