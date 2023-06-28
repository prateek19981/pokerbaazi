import React, { memo, forwardRef, useImperativeHandle, useRef, useEffect } from 'react'
import { Animated, Easing, View } from 'react-native'
import uniq from 'lodash/uniq'

import { IconCard, CustomLottieView, CustomImage, AnimatedCustomImage, CustomTouchableOpacity, CustomText, CustomTextInput, CustomAnimatedTextInput, Icon } from '@components'
import { images } from '@utils'
import { colors } from '@theme'
import { GAME_ID, GameVariants } from '@constants'
import { Logger } from '@services'

import loader from '../assets/table-tab-loader.json'

import { TabsProps } from './tabs.props'
import { styles } from './tabs.styles'

const tabCards = new Array(6).fill('')

interface TabsInfoRef {
  active: boolean
  visibility: Animated.Value
  highlightOpacity: Animated.AnimatedInterpolation
  turnIndicatorOpacity: Animated.Value
  cardsOpacity: Animated.Value
  gameId: number
  tabTimerRef
  tabTitleRef
  isZoom: Animated.Value,
  totalPotAmountRef,
  totalPotAmountOpacity: Animated.Value
  totalPotAmountOpacityValue: number,
  tabCardsRef
}

export const Tabs: React.FunctionComponent<TabsProps> = memo(forwardRef((props, ref) => {
  const {
    onTabPress,
    onJoinSimilarPress,
    maximumTabs = 3,
    animationDuration = 200,
    openTables = [],
    position,
    onActiveScreenChange,
  } = props

  const activeTabsCount = useRef(0)
  const positionAnimationEnabled = useRef(new Animated.Value(1)).current
  const tabsRange = new Array(maximumTabs).fill(0).map((_, i) => i)
  const tabsInfo = useRef<TabsInfoRef[]>(tabsRange.map((tabIndex) => ({
    active: false,
    visibility: new Animated.Value(openTables.length > tabIndex ? 1 : 0),
    highlightOpacity: position.interpolate({ inputRange: tabsRange, outputRange: tabsRange.map(i => i === tabIndex ? 1 : 0) }),
    turnIndicatorOpacity: new Animated.Value(0),
    cardsOpacity: new Animated.Value(0),
    tabCardsRef: [],
    tabTitleRef: null,
    isZoom: new Animated.Value(0),
    tabTimerRef: null,
    gameId: 0,
    totalPotAmountRef: null,
    totalPotAmountOpacityValue: 0,
    totalPotAmountOpacity: new Animated.Value(0)
  }))).current

  const joinSimilarInfo = useRef({
    visibility: new Animated.Value(1),
    highlightOpacity: new Animated.Value(0),
    translation: new Animated.Value(0),
  }).current

  const loaderRef = useRef(null)
  const loaderOpacity = useRef(new Animated.Value(0)).current

  const insertTab = useRef((duration = animationDuration) => {
    if (activeTabsCount.current < maximumTabs) {
      if (duration) {
        positionAnimationEnabled.setValue(0)
        Animated.timing(
          tabsInfo[activeTabsCount.current].visibility,
          {
            toValue: 1,
            duration,
            easing: Easing.linear,
            useNativeDriver: true
          }).start(() => {
          positionAnimationEnabled.setValue(1)
        })
      } else {
        tabsInfo[activeTabsCount.current].visibility.setValue(1)
      }
      tabsInfo[activeTabsCount.current].active = true
      activeTabsCount.current++
    } else {
      Logger.warn(`Maximum (${maximumTabs}) number of tabs already added.`)
    }
  }).current

  const hideCards = useRef((index: number, duration = animationDuration) => {
    if (!tabsInfo[index]) return

    Animated.timing(tabsInfo[index].cardsOpacity, {
      toValue: 0,
      duration,
      easing: Easing.linear,
      useNativeDriver: true
    }).start()
  }).current

  const toggleTurnTimer = useRef((index: number, toValue: number, duration = animationDuration) => {
    if (!tabsInfo[index]) return
    if (duration) {
      Animated.timing(
        tabsInfo[index].turnIndicatorOpacity,
        {
          toValue,
          duration,
          easing: Easing.linear,
          useNativeDriver: true
        }).start()
    } else {
      tabsInfo[index].turnIndicatorOpacity.setValue(toValue)
    }
  }).current

  const removeTab = useRef((index: number, duration = animationDuration) => {
    if (!tabsInfo[index]) return
    hideCards(index, 0)
    toggleTurnTimer(index, 0, 0)
    if (index < maximumTabs && tabsInfo[index].active) {
      tabsInfo[index].active = false
      if (duration) {
        Animated.timing(
          tabsInfo[index].visibility,
          {
            toValue: 0,
            duration,
            easing: Easing.linear,
            useNativeDriver: true
          }).start()
      } else {
        tabsInfo[index].visibility.setValue(0)
      }
      activeTabsCount.current--
    }
  }).current

  const toggleJoinSimilarLoader = useRef((toValue: number, duration = animationDuration) => {
    loaderRef.current.play()
    if (duration) {
      Animated.timing(
        loaderOpacity,
        {
          toValue,
          duration,
          easing: Easing.linear,
          useNativeDriver: true
        }).start(() => {
        !toValue && loaderRef.current.reset()
      })
    } else {
      loaderOpacity.setValue(toValue)
      !toValue && loaderRef.current.reset()
    }
  }).current

  const toggleJoinSimilarHighlight = useRef((toValue: number, duration = animationDuration) => {
    if (duration) {
      Animated.timing(
        joinSimilarInfo.highlightOpacity,
        {
          toValue,
          duration,
          easing: Easing.linear,
          useNativeDriver: true
        }).start()
    } else {
      joinSimilarInfo.highlightOpacity.setValue(toValue)
    }
    toggleJoinSimilarLoader(toValue)
  }).current

  const showCards = useRef((index: number, cards: string[], duration = animationDuration) => {
    if (!tabsInfo[index]) return
    tabsInfo[index]?.tabCardsRef?.forEach((cardRef, index) => {
      if (cards[index]) {
        cardRef.setIcon(cards[index])
        cardRef?.setNativeProps({ display: 'flex' })
      } else {
        cardRef?.setNativeProps({ display: 'none' })
      }
    })
    Animated.timing(tabsInfo[index].cardsOpacity, {
      toValue: 1,
      duration,
      easing: Easing.linear,
      useNativeDriver: true
    }).start()
  }).current

  const setGameId = useRef((index: number, gameId: number, isZoom = false) => {
    if (!tabsInfo[index]) return
    const tabInfo = tabsInfo[index]
    if ((index >= 0) && (index < maximumTabs) && tabInfo.gameId !== gameId) {
      if (isZoom) {
        tabInfo.isZoom.setValue(1)
        tabInfo.tabTitleRef?.setNativeProps({ text: '' })
      } else {
        tabInfo.isZoom.setValue(0)
        tabInfo.gameId = gameId
        tabInfo.tabTitleRef?.setNativeProps({ text: GameVariants[gameId].toUpperCase() })
      }
      tabInfo?.tabCardsRef?.forEach(card => {
        card?.setNativeProps({
          style: gameId === GAME_ID.HOLD_EM
            ? styles.TabCard
            : gameId === GAME_ID.PLO_6
              ? styles.TabCardPLO6
              : styles.TabCardPLO
        })
      })
    }
  }).current

  const setTabTimer = useRef((tableIndex: number, time: number|string) => {
    if (!tabsInfo[tableIndex]) return
    tabsInfo[tableIndex].tabTimerRef?.setNativeProps({ text: `${time}` })
  }).current

  const updateTotalPotAmount = useRef((tableIndex, amount, hidePot) => {
    const isHide = hidePot || (amount === '0' || amount === '0BB')
    const toValue = isHide ? 0 : 1
    const text = isHide ? '' : `${amount}`
    const tabInfo = tabsInfo[tableIndex]

    if (!tabInfo) return

    tabInfo.totalPotAmountRef?.setNativeProps({ text })

    if (toValue === tabInfo.totalPotAmountOpacityValue) return

    Animated.timing(tabInfo.totalPotAmountOpacity, {
      toValue,
      duration: 150,
      easing: Easing.linear,
      useNativeDriver: true
    }).start(() => {
      tabInfo.totalPotAmountOpacityValue = toValue
    })

  }).current

  useEffect(() => {
    let cache = []
    function limit(v) {
      v = Math.max(v, 0)
      v = Math.min(activeTabsCount.current - 1, v)
      return v
    }

    function compare(a1, a2) {
      return a1.length === a2.length && a1.every((v, i) => v === a2[i])
    }

    const listener = ({ value }) => {
      let result = []
      const progress = value % 1
      const start = 0.1

      if (progress >= start && progress <= (1 - start)) {
        const tableOne = Math.floor(value)
        const tableTwo = Math.ceil(value)
        result.push(limit(tableOne))
        result.push(limit(tableTwo))

        result = uniq(result)
      } else {
        const tableOne = Math.floor(value)
        result.push(limit(tableOne))
      }

      if (!compare(cache, result)) {
        cache = result
        onActiveScreenChange(result)
      }
    }

    const animatedListenerId = position.addListener(listener)

    return () => {
      position.removeListener(animatedListenerId)
    }
  }, [onActiveScreenChange])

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
    getCurrentTabsCount: () => activeTabsCount.current
  }))

  return (
    <View style={styles.TableTabs}>
      {tabsInfo.map((tabInfo, index: number) => {

        return (
          <Animated.View
            key={`tab-${index}`}
            style={[
              styles.PokerTableTabsButton,
              {
                opacity: tabInfo.visibility,
                transform: [
                  { scale: tabInfo.visibility },
                  { translateX: index === 0 ? Animated.multiply(Animated.subtract(1, tabsInfo[1].visibility), 39) : 0 }
                ]
              },
            ]}
          >
            <View style={styles.Button}>
              <CustomImage
                style={styles.PokerTableTabsButtonImage}
                source={images['image_table_switch_normal']}
                fadeDuration={0}
                resizeMode={'contain'}
              />

              <AnimatedCustomImage
                style={[styles.PokerTableTabsButtonImage,
                  { opacity: Animated.subtract(tabInfo.highlightOpacity, joinSimilarInfo.highlightOpacity) }]}
                source={images['image_table_switch_active']}
                resizeMode={'contain'}
              />

              <Animated.View style={[styles.TabCardsContainer, { opacity: tabInfo.cardsOpacity }]} pointerEvents={'none'}>
                {tabCards.map((item, cardIndex) => (
                  <IconCard
                    ref={ref => { tabInfo.tabCardsRef[cardIndex] = ref }}
                    key={item + cardIndex}
                    card={item}
                    deck={'tab'}
                  />
                ))}
              </Animated.View>
              <CustomAnimatedTextInput
                ref={ref => { tabInfo.tabTitleRef = ref }}
                style={[styles.PokerTableTabsButtonTitle, { opacity: Animated.subtract(1, tabInfo.cardsOpacity) }]}
                editable={false}
                focusable={false}
                underlineColorAndroid={null}
              />
              <AnimatedCustomImage
                source={images['image_flash_logo']}
                style={[styles.ZoomLogoImage, { opacity: Animated.subtract(tabInfo.isZoom, tabInfo.cardsOpacity) }]}
                resizeMode={'contain'}
              />
              <CustomTouchableOpacity onPress={() => onTabPress?.(index)} style={styles.Touchable}/>
            </View>

            <Animated.View style={[
              styles.UserTurnNotification,
              { opacity: tabInfo.turnIndicatorOpacity, transform: [{ scale: tabInfo.turnIndicatorOpacity }] }
            ]}>
              <CustomTextInput
                ref={ref => { tabInfo.tabTimerRef = ref }}
                style={styles.Exclamation}
                focusable={false}
                underlineColorAndroid={null}
                editable={false}
              />
            </Animated.View>

            <Animated.View style={[styles.ChipContainer, { opacity: tabInfo.totalPotAmountOpacity, transform: [{ scale: tabInfo.totalPotAmountOpacity }] }]}>
              <CustomTextInput ref={ref => { tabInfo.totalPotAmountRef = ref }} style={styles.ChipAmount} editable={false} underlineColorAndroid={null}/>
              <CustomImage source={images.image_chip_default} style={styles.Chip} />
            </Animated.View>

          </Animated.View>
        )
      })}
      <Animated.View
        style={[
          styles.JoinSimilarTableTabButton,
          {
            opacity: Animated.subtract(joinSimilarInfo.visibility, tabsInfo[tabsInfo.length - 1].visibility),
            transform: [
              { scale: Animated.subtract(joinSimilarInfo.visibility, tabsInfo[tabsInfo.length - 1].visibility) },
              { translateX: Animated.multiply(Animated.subtract(1, tabsInfo[1].visibility), -39) }
            ]
          },
        ]}
      >
        <CustomTouchableOpacity
          activeOpacity={1}
          style={styles.Button}
          onPress={onJoinSimilarPress}>
          <CustomImage
            style={styles.PokerTableTabsButtonImage}
            source={images['image_table_switch_normal']}
            fadeDuration={0}
            resizeMode={'contain'}
          />

          <Animated.Image
            style={[styles.PokerTableTabsButtonImage, { opacity: joinSimilarInfo.highlightOpacity }]}
            source={images['image_table_switch_active']}
            fadeDuration={0}
            resizeMode={'contain'}
          />

          <Animated.View style={[styles.JoinSimilarSubContainer, { opacity: loaderOpacity.interpolate({ inputRange: [0, 0.5, 1], outputRange: [1, 0, 0] }) }]}>
            <Icon style={styles.PokerTableTabsButtonJoinIcon} name={'addition'} color={colors.palette.whiteFF} />
            <CustomText style={styles.PokerTableTabsButtonJoinTitle}>Join Similar</CustomText>
          </Animated.View>
          <Animated.View style={[styles.JoinSimilarSubContainer, { opacity: loaderOpacity.interpolate({ inputRange: [0, 0.49, 1], outputRange: [0, 0, 1] }) }]}>
            <View style={styles.Button}>
              <CustomImage resizeMode={'contain'} source={images['image_table_switch_normal']} style={styles.PokerTableTabsButtonImage} />
              <CustomLottieView ref={loaderRef} source={loader} loop={true} style={styles.LoaderBlockStyle}/>
            </View>
          </Animated.View>
        </CustomTouchableOpacity>
      </Animated.View>

    </View>
  )
}), () => true)
