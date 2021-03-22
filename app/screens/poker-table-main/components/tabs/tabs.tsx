import React, { memo, forwardRef, Ref, useCallback, useEffect, useImperativeHandle, useRef } from 'react'
import { Animated, Easing, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import FastImage from 'react-native-fast-image'

import { useStores } from '@models'
import { IconCard, Loader, LottieView, CustomImage } from '@components'
import { Device, images } from '@utils'
import { colors, Icon } from '@theme'
import { translate } from '../../../../i18n'

import { TabsProps } from './tabs.props'
import { styles } from './tabs.styles'
import loader from './assets/table-tab-loader.json'

const AnimatedCustomImage = Animated.createAnimatedComponent(FastImage)
const AnimatedTextInput = Animated.createAnimatedComponent(TextInput)

export const Tabs: React.FunctionComponent<TabsProps> = memo(forwardRef((props, ref) => {
  const {
    onTabPress,
    onJoinSimilarPress,
    maximumTabs = 3,
    animationDuration = 200,
    openTables = [],
    position,
    onActiveScreenChange
  } = props

  const store = useStores()

  const activeTabsCount = useRef(0)
  const positionAnimationEnabled = useRef(new Animated.Value<number>(1)).current
  const currentTheme = store.PokerTables.pokerTableSettings.currentTheme?.frontCardType
  const tabCards = new Array(5).fill('')
  const tabsInfo = useRef(new Array(maximumTabs).fill(0).map((_, i) => ({
    active: false,
    visiblity: new Animated.Value<number>(openTables.length > i ? 1 : 0),
    highlightOpacity: new Animated.Value<number>(0),
    turnIndicatorOpacity: new Animated.Value<number>(0),
    cardsOpacity: new Animated.Value<number>(0),
    tabCardsRef: [],
    tabTitleRef: null,
    gameId: 0
  }))).current

  const joinSimilarInfo = useRef({
    visiblity: new Animated.Value<number>(1),
    highlightOpacity: new Animated.Value<number>(0),
    translation: new Animated.Value<number>(0),
  }).current

  const loaderRef = useRef(null)
  const loaderOpacity = useRef(new Animated.Value<number>(0)).current

  const showHighlight = useRef((index: number, duration = animationDuration) => {
    if (index < maximumTabs && tabsInfo[index].active) {
      if (duration) {
        Animated.timing(
          tabsInfo[index].highlightOpacity,
          {
            toValue: 1,
            duration,
            easing: Easing.linear,
            useNativeDriver: true
          }).start()
      } else {
        tabsInfo[index].highlightOpacity.setValue(1)
      }
    }
  }).current

  const hideHighlight = useRef((index: number, duration = animationDuration) => {
    if (index < maximumTabs && tabsInfo[index].active) {
      if (duration) {
        Animated.timing(
          tabsInfo[index].highlightOpacity,
          {
            toValue: 0,
            duration,
            easing: Easing.linear,
            useNativeDriver: true
          }).start()
      } else {
        tabsInfo[index].highlightOpacity.setValue(0)
      }
    }
  }).current

  const setHighlight = useRef((index: number, duration = animationDuration) => {
    if (index < maximumTabs && tabsInfo[index].active) {
      if (duration) {
        tabsInfo.forEach((tabInfo, i) => {
          Animated.timing(
            tabInfo.highlightOpacity,
            {
              toValue: index === i ? 1 : 0,
              duration,
              easing: Easing.linear,
              useNativeDriver: true
            }).start()
        })
      } else {
        tabsInfo[index].highlightOpacity.setValue(1)
        tabsInfo.forEach((_, i) => tabsInfo[i].highlightOpacity.setValue(index === i ? 1 : 0))
      }
    }
  }).current

  const insertButton = useRef((duration = animationDuration) => {
    if (activeTabsCount.current < maximumTabs) {
      showHighlight(activeTabsCount.current)
      if (duration) {
        positionAnimationEnabled.setValue(0)
        Animated.timing(
          tabsInfo[activeTabsCount.current].visiblity,
          {
            toValue: 1,
            duration,
            easing: Easing.linear,
            useNativeDriver: true
          }).start(() => {
          positionAnimationEnabled.setValue(1)
        })
      } else {
        tabsInfo[activeTabsCount.current].visiblity.setValue(1)
      }
      tabsInfo[activeTabsCount.current].active = true
      activeTabsCount.current++
    } else {
      console.warn(`Maximum (${maximumTabs}) number of tabs already added.`)
    }
  }).current

  const removeButton = useRef((index: number, duration = animationDuration) => {
    if (index < maximumTabs && tabsInfo[index].active) {
      tabsInfo[index].active = false
      if (duration) {
        Animated.timing(
          tabsInfo[index].visiblity,
          {
            toValue: 0,
            duration,
            easing: Easing.linear,
            useNativeDriver: true
          }).start()
      } else {
        tabsInfo[index].visiblity.setValue(0)
      }
      activeTabsCount.current--
    }
  }).current

  const showJoinSimilarButton = useRef((duration = animationDuration) => {
    if (duration) {
      Animated.timing(
        joinSimilarInfo.visiblity,
        {
          toValue: 1,
          duration,
          easing: Easing.linear,
          useNativeDriver: true
        }).start()
    } else {
      joinSimilarInfo.visiblity.setValue(1)
    }
  }).current

  const hideJoinSimilarButton = useRef((duration = animationDuration) => {
    if (duration) {
      Animated.timing(
        joinSimilarInfo.visiblity,
        {
          toValue: 0,
          duration,
          easing: Easing.linear,
          useNativeDriver: true
        }).start()
    } else {
      joinSimilarInfo.visiblity.setValue(0)
    }
  }).current

  const showJoinSimilarLoader = useRef((duration = animationDuration) => {
    loaderRef.current.play()
    if (duration) {
      Animated.timing(
        loaderOpacity,
        {
          toValue: 1,
          duration,
          easing: Easing.linear,
          useNativeDriver: true
        }).start()
    } else {
      loaderOpacity.setValue(1)
    }
  }).current

  const hideJoinSimilarLoader = useRef((duration = animationDuration) => {
    if (duration) {
      Animated.timing(
        loaderOpacity,
        {
          toValue: 0,
          duration,
          easing: Easing.linear,
          useNativeDriver: true
        }).start(() => {
        loaderRef.current.reset()
      })
    } else {
      loaderOpacity.setValue(0)
      loaderRef.current.reset()
    }
  }).current

  const showJoinSimilarHighlight = useRef((duration = animationDuration) => {
    if (duration) {
      Animated.timing(
        joinSimilarInfo.highlightOpacity,
        {
          toValue: 1,
          duration,
          easing: Easing.linear,
          useNativeDriver: true
        }).start()
    } else {
      joinSimilarInfo.highlightOpacity.setValue(1)
    }
    showJoinSimilarLoader()
  }).current

  const hideJoinSimilarHighlight = useRef((duration = animationDuration) => {
    if (duration) {
      Animated.timing(
        joinSimilarInfo.highlightOpacity,
        {
          toValue: 0,
          duration,
          easing: Easing.linear,
          useNativeDriver: true
        }).start()
    } else {
      joinSimilarInfo.highlightOpacity.setValue(0)
    }
    hideJoinSimilarLoader()
  }).current

  const showTurnIndicator = useRef((index: number, duration = animationDuration) => {
    if (duration) {
      Animated.timing(
        tabsInfo[index].turnIndicatorOpacity,
        {
          toValue: 1,
          duration,
          easing: Easing.linear,
          useNativeDriver: true
        }).start()
    } else {
      tabsInfo[index].turnIndicatorOpacity.setValue(1)
    }
  }).current

  const hideTurnIndicator = useRef((index: number, duration = animationDuration) => {
    if (duration) {
      Animated.timing(
        tabsInfo[index].turnIndicatorOpacity,
        {
          toValue: 0,
          duration,
          easing: Easing.linear,
          useNativeDriver: true
        }).start()
    } else {
      tabsInfo[index].turnIndicatorOpacity.setValue(0)
    }
  }).current

  const showCards = useRef((index: number, cards: string[], duration = animationDuration) => {
    tabsInfo[index].tabCardsRef.forEach((cardRef, index) => {
      if (cards[index]) {
        cardRef.setIcon(cards[index])
        cardRef.setNativeProps({ display: 'flex' })
      } else {
        cardRef.setNativeProps({ display: 'none' })
      }
    })
    Animated.timing(tabsInfo[index].cardsOpacity, {
      toValue: 1,
      duration,
      easing: Easing.linear,
      useNativeDriver: true
    }).start()
  }).current

  const hideCards = useRef((index: number, duration = animationDuration) => {
    Animated.timing(tabsInfo[index].cardsOpacity, {
      toValue: 0,
      duration,
      easing: Easing.linear,
      useNativeDriver: true
    }).start()
  }).current

  const setGameId = useRef((index: number, gameId: number) => {
    const tabInfo = tabsInfo[index]
    if ((index >= 0) && (index < maximumTabs) && tabInfo.gameId !== gameId) {
      tabInfo.gameId = gameId
      tabInfo.tabTitleRef.setNativeProps({ text: translate(`gameVariants.variant-${gameId}`).toUpperCase() })
      tabInfo.tabCardsRef.forEach(card => card.setNativeProps({ style: gameId === 1 ? styles.TabCard : styles.TabCardPLO }))
    }
  }).current

  useImperativeHandle(ref, () => ({
    insertButton,
    removeButton,
    showHighlight,
    hideHighlight,
    setHighlight,
    showJoinSimilarButton,
    hideJoinSimilarButton,
    showJoinSimilarHighlight,
    hideJoinSimilarHighlight,
    showJoinSimilarLoader,
    hideJoinSimilarLoader,
    showTurnIndicator,
    hideTurnIndicator,
    showCards,
    hideCards,
    setGameId,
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
                opacity: tabInfo.visiblity,
                transform: [
                  { scale: tabInfo.visiblity },
                  { translateX: index === 0 ? Animated.multiply(Animated.subtract(1, tabsInfo[1].visiblity), 39 * Device.tableScale) : 0 }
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
                fadeDuration={0}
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
              <AnimatedTextInput
                ref={ref => { tabInfo.tabTitleRef = ref }}
                style={[styles.PokerTableTabsButtonTitle, { opacity: Animated.subtract(1, tabInfo.cardsOpacity) }]}
                editable={false}
                focusable={false}
                underlineColorAndroid={null}
              />
              <TouchableOpacity onPress={() => onTabPress && onTabPress(index)} style={styles.Touchable}/>
            </View>

            <Animated.View style={[
              styles.UserTurnNotification,
              { opacity: tabInfo.turnIndicatorOpacity, transform: [{ scale: tabInfo.turnIndicatorOpacity }] }
            ]}>
              <Text style={styles.Exclamation}>!</Text>
            </Animated.View>

          </Animated.View>
        )
      })}
      <Animated.View
        style={[
          styles.JoinSimilarTableTabButton,
          {
            opacity: Animated.subtract(joinSimilarInfo.visiblity, tabsInfo[tabsInfo.length - 1].visiblity),
            transform: [
              { scale: Animated.subtract(joinSimilarInfo.visiblity, tabsInfo[tabsInfo.length - 1].visiblity) },
              { translateX: Animated.multiply(Animated.subtract(1, tabsInfo[1].visiblity), -39 * Device.tableScale) }
            ]
          },
        ]}
      >
        <TouchableOpacity
          activeOpacity={1}
          style={styles.Button}
          onPress={() => onJoinSimilarPress && onJoinSimilarPress()}>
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
            <Text style={styles.PokerTableTabsButtonJoinTitle}>Join Similar</Text>
          </Animated.View>
          <Animated.View style={[styles.JoinSimilarSubContainer, { opacity: loaderOpacity.interpolate({ inputRange: [0, 0.49, 1], outputRange: [0, 0, 1] }) }]}>
            <View style={styles.Button}>
              <CustomImage resizeMode={'contain'} source={images['image_table_switch_normal']} style={styles.PokerTableTabsButtonImage} />
              <LottieView ref={loaderRef} source={loader} loop={true} style={styles.LoaderBlockStyle}/>
            </View>
          </Animated.View>
        </TouchableOpacity>
      </Animated.View>

    </View>
  )
}), () => true)
