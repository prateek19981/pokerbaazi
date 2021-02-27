import React, { memo, forwardRef, Ref, useCallback, useEffect, useImperativeHandle, useRef } from 'react'
import { Text, TextInput, TouchableOpacity, View } from 'react-native'
import Reanimated, { Value, Easing, timing, useCode, call, cond, set, abs, add, sub, divide, multiply, floor, round, lessThan, neq, interpolate, eq } from 'react-native-reanimated'
import { between } from 'react-native-redash'
import { observer } from 'mobx-react-lite'
import uniq from 'lodash/uniq'
import FastImage from 'react-native-fast-image'

import { useStores } from '@models'
import { IconCard, Loader, LottieView, CustomImage } from '@components'
import { Device, images } from '@utils'
import { colors, Icon } from '@theme'
import { translate } from '../../../../i18n'

import { TabsProps } from './tabs.props'
import { styles } from './tabs.styles'
import loader from './assets/table-tab-loader.json'

const tableTabsButtonNormal = images['image_table_switch_normal']
const tableTabsButtonActive = images['image_table_switch_active']

const ReanimatedCustomImage = Reanimated.createAnimatedComponent(FastImage)
const ReanimatedTextInput = Reanimated.createAnimatedComponent(TextInput)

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
  const positionAnimationEnabled = useRef(new Value<number>(1)).current
  const currentTheme = store.PokerTables.pokerTableSettings.currentTheme?.frontCardType
  const tabCards = new Array(5).fill('')
  const tabsInfo = useRef(new Array(maximumTabs).fill(0).map((_, i) => ({
    active: false,
    visiblity: new Value<number>(openTables.length > i ? 1 : 0),
    highlightOpacity: new Value<number>(0),
    turnIndicatorOpacity: new Value<number>(0),
    cardsOpacity: new Value<number>(0),
    tabCardsRef: [],
    tabTitleRef: null,
    gameId: 0
  }))).current

  const joinSimilarInfo = useRef({
    visiblity: new Value<number>(1),
    highlightOpacity: new Value<number>(0),
    translation: new Value<number>(0),
  }).current

  const loaderRef = useRef(null)
  const loaderOpacity = useRef(new Value<number>(0)).current

  const showHighlight = useRef((index: number, duration = animationDuration) => {
    if (index < maximumTabs && tabsInfo[index].active) {
      if (duration) {
        timing(
          tabsInfo[index].highlightOpacity,
          {
            toValue: 1,
            duration,
            easing: Easing.linear,
          }).start()
      } else {
        tabsInfo[index].highlightOpacity.setValue(1)
      }
    }
  }).current

  const hideHighlight = useRef((index: number, duration = animationDuration) => {
    if (index < maximumTabs && tabsInfo[index].active) {
      if (duration) {
        timing(
          tabsInfo[index].highlightOpacity,
          {
            toValue: 0,
            duration,
            easing: Easing.linear,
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
          timing(
            tabInfo.highlightOpacity,
            {
              toValue: index === i ? 1 : 0,
              duration,
              easing: Easing.linear,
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
        timing(
          tabsInfo[activeTabsCount.current].visiblity,
          {
            toValue: 1,
            duration,
            easing: Easing.linear,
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
        timing(
          tabsInfo[index].visiblity,
          {
            toValue: 0,
            duration,
            easing: Easing.linear,
          }).start()
      } else {
        tabsInfo[index].visiblity.setValue(0)
      }
      activeTabsCount.current--
    }
  }).current

  const showJoinSimilarButton = useRef((duration = animationDuration) => {
    if (duration) {
      timing(
        joinSimilarInfo.visiblity,
        {
          toValue: 1,
          duration,
          easing: Easing.linear,
        }).start()
    } else {
      joinSimilarInfo.visiblity.setValue(1)
    }
  }).current

  const hideJoinSimilarButton = useRef((duration = animationDuration) => {
    if (duration) {
      timing(
        joinSimilarInfo.visiblity,
        {
          toValue: 0,
          duration,
          easing: Easing.linear,
        }).start()
    } else {
      joinSimilarInfo.visiblity.setValue(0)
    }
  }).current

  const showJoinSimilarLoader = useRef((duration = animationDuration) => {
    loaderRef.current.play()
    if (duration) {
      timing(
        loaderOpacity,
        {
          toValue: 1,
          duration,
          easing: Easing.linear,
        }).start()
    } else {
      loaderOpacity.setValue(1)
    }
  }).current

  const hideJoinSimilarLoader = useRef((duration = animationDuration) => {
    if (duration) {
      timing(
        loaderOpacity,
        {
          toValue: 0,
          duration,
          easing: Easing.linear,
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
      timing(
        joinSimilarInfo.highlightOpacity,
        {
          toValue: 1,
          duration,
          easing: Easing.linear,
        }).start()
    } else {
      joinSimilarInfo.highlightOpacity.setValue(1)
    }
    showJoinSimilarLoader()
  }).current

  const hideJoinSimilarHighlight = useRef((duration = animationDuration) => {
    if (duration) {
      timing(
        joinSimilarInfo.highlightOpacity,
        {
          toValue: 0,
          duration,
          easing: Easing.linear,
        }).start()
    } else {
      joinSimilarInfo.highlightOpacity.setValue(0)
    }
    hideJoinSimilarLoader()
  }).current

  const showTurnIndicator = useRef((index: number, duration = animationDuration) => {
    if (duration) {
      timing(
        tabsInfo[index].turnIndicatorOpacity,
        {
          toValue: 1,
          duration,
          easing: Easing.linear,
        }).start()
    } else {
      tabsInfo[index].turnIndicatorOpacity.setValue(1)
    }
  }).current

  const hideTurnIndicator = useRef((index: number, duration = animationDuration) => {
    if (duration) {
      timing(
        tabsInfo[index].turnIndicatorOpacity,
        {
          toValue: 0,
          duration,
          easing: Easing.linear,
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
    timing(tabsInfo[index].cardsOpacity, {
      toValue: 1,
      duration,
      easing: Easing.linear,
    }).start()
  }).current

  const hideCards = useRef((index: number, duration = animationDuration) => {
    timing(tabsInfo[index].cardsOpacity, {
      toValue: 0,
      duration,
      easing: Easing.linear,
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

  const precision = 0.001

  const main = useRef(new Value<number>(0)).current
  const newMin = useRef(new Value<number>(0)).current
  const newMax = useRef(new Value<number>(0)).current
  const newMid = useRef(new Value<number>(0)).current
  const oldMid = useRef(new Value<number>(0)).current

  const updateTabStatus = useCallback(
    ([value]) => {
      function limit(v) {
        v = Math.max(v, 0)
        v = Math.min(activeTabsCount.current - 1, v)
        return v
      }

      let result = []

      if (value % 1 === 0.5) {
        const tableOne = Math.floor(value)
        const tableTwo = Math.ceil(value)
        result.push(limit(tableOne))
        result.push(limit(tableTwo))
        result = uniq(result)
      } else {
        result.push(limit(value))
      }
      if (result.length === 1) {
        setHighlight(result[0], 0)
      }
      onActiveScreenChange(result)
    },
    [onActiveScreenChange],
  )

  useCode(() => {
    return [
      set(main, position),
      cond(
        lessThan(abs(sub(main, round(main))), precision),
        [set(newMid, round(main))],
        [
          set(newMin, floor(main)),
          set(newMax, add(newMin, 1)),
          set(newMid, add(newMin, divide(sub(newMax, newMin), 2))),
        ],
      ),
      cond(eq(positionAnimationEnabled, 1),
        cond(
          between(main, 0, 1, false),
          [
            set(tabsInfo[0].highlightOpacity, sub(1, main)),
            set(tabsInfo[1].highlightOpacity, sub(main, 0)),
            set(tabsInfo[2].highlightOpacity, 0),
          ],
          cond(between(main, 1, 2, false),
            [
              set(tabsInfo[0].highlightOpacity, 0),
              set(tabsInfo[1].highlightOpacity, sub(2, main)),
              set(tabsInfo[2].highlightOpacity, sub(main, 1)),
            ])
        )),
      cond(neq(newMid, oldMid), [
        call([newMid], updateTabStatus),
      ]),
      set(oldMid, newMid),
    ]
  }, [position])

  return (
    <View style={styles.TableTabs}>

      {tabsInfo.map((tabInfo, index: number) => {
        return (
          <Reanimated.View
            key={`tab-${index}`}
            style={[
              styles.PokerTableTabsButton,
              {
                opacity: tabInfo.visiblity,
                transform: [
                  { scale: tabInfo.visiblity },
                  { translateX: index === 0 ? multiply(sub(1, tabsInfo[1].visiblity), 39 * Device.tableScale) : 0 }
                ]
              },
            ]}
          >
            <TouchableOpacity
              activeOpacity={1}
              disabled={openTables.length < 2}
              onPress={() => onTabPress && onTabPress(index)}
              style={styles.Button}
            >
              <CustomImage
                style={styles.PokerTableTabsButtonImage}
                source={tableTabsButtonNormal}
                fadeDuration={0}
                resizeMode={'contain'}
              />

              <ReanimatedCustomImage
                style={[styles.PokerTableTabsButtonImage,
                  { opacity: sub(tabInfo.highlightOpacity, joinSimilarInfo.highlightOpacity) }]}
                source={tableTabsButtonActive}
                fadeDuration={0}
                resizeMode={'contain'}
              />

              <Reanimated.View style={[styles.TabCardsContainer, { opacity: tabInfo.cardsOpacity }]}>
                {tabCards.map((item, cardIndex) => (
                  <IconCard
                    ref={ref => { tabInfo.tabCardsRef[cardIndex] = ref }}
                    key={item + cardIndex}
                    card={item}
                    deck={'tab'}
                  />
                ))}
              </Reanimated.View>
              <ReanimatedTextInput
                ref={ref => { tabInfo.tabTitleRef = ref }}
                style={[styles.PokerTableTabsButtonTitle, { opacity: sub(1, tabInfo.cardsOpacity) }]}
                editable={false}
                focusable={false}
                underlineColorAndroid={null}
              />

            </TouchableOpacity>

            <Reanimated.View style={[
              styles.UserTurnNotification,
              { opacity: tabInfo.turnIndicatorOpacity, transform: [{ scale: tabInfo.turnIndicatorOpacity }] }
            ]}>
              <Text style={styles.Exclamation}>!</Text>
            </Reanimated.View>

          </Reanimated.View>
        )
      })}
      <Reanimated.View
        style={[
          styles.JoinSimilarTableTabButton,
          {
            opacity: sub(joinSimilarInfo.visiblity, tabsInfo[tabsInfo.length - 1].visiblity),
            transform: [
              { scale: sub(joinSimilarInfo.visiblity, tabsInfo[tabsInfo.length - 1].visiblity) },
              { translateX: multiply(sub(1, tabsInfo[1].visiblity), -39 * Device.tableScale) }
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
            source={tableTabsButtonNormal}
            fadeDuration={0}
            resizeMode={'contain'}
          />

          <Reanimated.Image
            style={[styles.PokerTableTabsButtonImage, { opacity: joinSimilarInfo.highlightOpacity }]}
            source={tableTabsButtonActive}
            fadeDuration={0}
            resizeMode={'contain'}
          />

          <Reanimated.View style={[styles.JoinSimilarSubContainer, { opacity: loaderOpacity.interpolate({ inputRange: [0, 0.5, 1], outputRange: [1, 0, 0] }) }]}>
            <Icon style={styles.PokerTableTabsButtonJoinIcon} name={'addition'} color={colors.palette.whiteFF} />
            <Text style={styles.PokerTableTabsButtonJoinTitle}>Join Similar</Text>
          </Reanimated.View>
          <Reanimated.View style={[styles.JoinSimilarSubContainer, { opacity: loaderOpacity.interpolate({ inputRange: [0, 0.49, 1], outputRange: [0, 0, 1] }) }]}>
            <View style={styles.Button}>
              <CustomImage resizeMode={'contain'} source={tableTabsButtonNormal} style={styles.PokerTableTabsButtonImage} />
              {/* <Loader ref={loaderRef} blockStyle={styles.LoaderBlockStyle} borderStyle={styles.LoaderBorderStyle} count={5}/> */}
              {/* <CustomImage resizeMode={'contain'} source={{ uri: Image.resolveAssetSource(require('./assets/table-tab-loader.gif')).uri } } style={{ height: 120, width: 150 }}/> */}
              <LottieView ref={loaderRef} source={loader} loop={true} style={styles.LoaderBlockStyle}/>
            </View>
          </Reanimated.View>
        </TouchableOpacity>
      </Reanimated.View>

    </View>
  )
}), () => true)
