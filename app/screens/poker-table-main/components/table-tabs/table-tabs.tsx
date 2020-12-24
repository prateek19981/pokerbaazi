import React, { useCallback, useEffect, useRef } from 'react'
import { TabsProps } from './table-tabs.props'
import { styles } from './table-tabs.styles'
import { PokerTableView } from './../../../../models/poker-tables/poker-table-view'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import Reanimated, {
  Value,
  Easing,
  timing,
  useCode,
  block,
  call,
  cond,
  set,
  abs,
  add,
  sub,
  divide,
  multiply,
  floor,
  round,
  lessThan,
  neq,
  interpolate, debug,
} from 'react-native-reanimated'
import uniq from 'lodash/uniq'

import { Image, Text, TouchableOpacity, View } from 'react-native'
import { IconCard, Loader } from '@components'
import { colors, Icon } from '@theme'
import { Device } from '@utils'

const tableTabsButtonNormal = require('./assets/table-switch-normal.png')
const tableTabsButtonActive = require('./assets/table-switch-active.png')

export const TableTabs: React.FunctionComponent<TabsProps> = observer(props => {
  const { state, navigation, position, handleOpenTable, handleJoinSimilarTable, onActiveScreenChange, maximumTabs = 3, tabAnimationDuration = 200 } = props
  const store = useStores()
  const tabs = new Array(maximumTabs || state.routes.length).fill(0)
  const screensCount = useRef({ current: 0, prev: 0 }).current

  const tableTabTimers = store.PokerTables.openTables.map(table => table.tableTabTimer)
  const enabledTablesCount = store.PokerTables.openTables.filter(table => !table.exitInProgress).length

  const tabAnimatedValue = useRef(new Value<number>(state.routes.length)).current
  const prevTabAnimatedValue = useRef(new Value<number>(0)).current
  const exclamationOpacity = useRef(tabs.map(_ => new Value<number>(0))).current
  const loaderOpacity = useRef(new Value<number>(0)).current
  const positionOffset = useRef(new Value<number>(0)).current
  const positionOffsetNeg = useRef(new Value<number>(0)).current

  const AnimatedTouchableOpacity = Reanimated.createAnimatedComponent(TouchableOpacity)

  const updateTabStatus = useCallback(
    ([value]) => {
      function limit(v) {
        v = Math.max(v, 0)
        v = Math.min(screensCount.current - 1, v)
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
      prevTabAnimatedValue.setValue(screensCount.current)
      onActiveScreenChange && onActiveScreenChange(result)
    },
    [onActiveScreenChange],
  )
  useEffect(() => {
    exclamationOpacity.forEach((opacity, index) => {
      timing(
        opacity,
        {
          toValue: tableTabTimers[index] ? 1 : 0,
          duration: 75,
          easing: Easing.linear
        },
      ).start()
    })
  }, [tableTabTimers])

  useEffect(() => {
    if (screensCount.current !== enabledTablesCount) {
      screensCount.prev = screensCount.current
      screensCount.current = enabledTablesCount
      if (!store.PokerTables.isTableExitInProgress) {
        timing(
          tabAnimatedValue,
          {
            toValue: enabledTablesCount,
            duration: tabAnimationDuration,
            easing: Easing.linear,
          },
        ).start()
      }
    }
  }, [state, enabledTablesCount])

  useEffect(() => {
    timing(
      loaderOpacity,
      {
        toValue: (store.PokerTables.isJoinSimilarInProgress || enabledTablesCount === maximumTabs) ? 1 : 0,
        duration: tabAnimationDuration,
        easing: Easing.linear
      },
    ).start()
  }, [store.PokerTables.isJoinSimilarInProgress, enabledTablesCount])

  useEffect(() => {
    if (store.PokerTables.isJoinSimilarInProgress || screensCount.prev === screensCount.current) {
      screensCount.prev = screensCount.current
      timing(
        positionOffset,
        {
          toValue: store.PokerTables.isJoinSimilarInProgress ? 1 : 0,
          duration: tabAnimationDuration,
          easing: Easing.linear,
        },
      ).start()
    }
  }, [store.PokerTables.isJoinSimilarInProgress])

  useEffect(() => {
    tabAnimatedValue.setValue(enabledTablesCount)
    prevTabAnimatedValue.setValue(enabledTablesCount)
    if (store.PokerTables.isTableExitInProgress) {
      positionOffsetNeg.setValue(1)
    } else {
      positionOffsetNeg.setValue(0)
    }
  }, [store.PokerTables.isTableExitInProgress])

  const precision = 0.001

  const main = useRef(new Value<number>(0)).current
  const newMin = useRef(new Value<number>(0)).current
  const newMax = useRef(new Value<number>(0)).current
  const newMid = useRef(new Value<number>(0)).current
  const oldMid = useRef(new Value<number>(0)).current

  useCode(() => {
    return [
      set(main, position),
      set(positionOffset, 0),
      cond(
        lessThan(abs(sub(main, round(main))), precision),
        [set(newMid, round(main))],
        [
          set(newMin, floor(main)),
          set(newMax, add(newMin, 1)),
          set(newMid, add(newMin, divide(sub(newMax, newMin), 2))),
        ],
      ),
      cond(neq(newMid, oldMid), [
        call([newMid], updateTabStatus),
      ]),
      set(oldMid, newMid),
    ]
  }, [position])

  const joinAnimationValue = interpolate(
    tabAnimatedValue, {
      inputRange: [0, maximumTabs - 1, maximumTabs - 0.5, maximumTabs + 1],
      outputRange: [1, 1, 0, 0]
    })

  const tabTranslation = interpolate(tabAnimatedValue, {
    inputRange: [0, 1, 2, maximumTabs],
    outputRange: [39, 39, 0, 0]
  })

  return (
    <View style={styles.TableTabs}>

      {tabs.map((_, index: number) => {
        const table = index < store.PokerTables.openTables.length ? store.PokerTables.openTables[index] : null
        const isFocused = state.index === index
        const range = tabs.map((_, i) => i)

        const opacity = interpolate(sub(add(position, positionOffset), positionOffsetNeg), {
          inputRange: range, outputRange: range.map(i => (i === index ? 1 : 0)),
        })
        const interpolationConfig = { inputRange: [index - 1, index + (index === (maximumTabs - 1) ? 0.25 : 0), index + 1, index + 2], outputRange: [0, 0, 1, 1] }
        const tabAnimationValue = interpolate(tabAnimatedValue, interpolationConfig)

        return (
          <Reanimated.View
            key={table?.id || index}
            style={[
              styles.PokerTableTabsButton,
              {
                opacity: index ? tabAnimationValue : 1,
                transform: [
                  { scale: index ? tabAnimationValue : 1 },
                  { translateX: multiply(tabTranslation, index ? 0 : Device.tableScale) }
                ]
              },
            ]}
          >
            <TouchableOpacity
              activeOpacity={1}
              disabled={isFocused}
              onPress={() => handleOpenTable(table)}
              style={styles.Button}
            >
              <Image
                style={styles.PokerTableTabsButtonImage}
                source={tableTabsButtonNormal}
                fadeDuration={0}
                resizeMode={'contain'}
              />

              <Reanimated.Image
                style={[styles.PokerTableTabsButtonImage, { opacity }]}
                source={tableTabsButtonActive}
                fadeDuration={0}
                resizeMode={'contain'}
              />

              {table?.tableTabCards ? (
                <View style={styles.TabCardsContainer}>
                  {table.tableTabCards.map((item, index) => (
                    <IconCard key={item + index} card={item} deck={'tab'} style={styles.TabCard} />
                  ))}
                </View>
              ) : (
                <Text style={styles.PokerTableTabsButtonTitle}>{table?.gameTitle}</Text>
              )}

            </TouchableOpacity>

            <Reanimated.View style={[
              styles.UserTurnNotification,
              { opacity: exclamationOpacity[index], transform: [{ scale: exclamationOpacity[index] }] }
            ]}>
              <Text style={styles.Exclamation}>!</Text>
            </Reanimated.View>

          </Reanimated.View>
        )
      })}
      {/* <Reanimated.View */}
      {/*  style={[ */}
      {/*    styles.JoinSimilarTableTabButton, */}
      {/*    { */}
      {/*      opacity: joinAnimationValue, */}
      {/*      transform: [ */}
      {/*        { scale: joinAnimationValue }, */}
      {/*        { translateX: multiply(tabTranslation, -Device.tableScale) } */}
      {/*      ] */}
      {/*    }, */}
      {/*  ]} */}
      {/* > */}
      <AnimatedTouchableOpacity activeOpacity={1} style={[styles.Button, styles.JoinSimilarTableTabButton, {
        opacity: joinAnimationValue,
        transform: [
          { scale: joinAnimationValue },
          { translateX: multiply(tabTranslation, -Device.tableScale) }
        ]
      }]} onPress={handleJoinSimilarTable} disabled={store.PokerTables.isJoinSimilarInProgress || enabledTablesCount === maximumTabs}>
        <Image
          style={styles.PokerTableTabsButtonImage}
          source={tableTabsButtonNormal}
          fadeDuration={0}
          resizeMode={'contain'}
        />

        <Reanimated.Image
          style={[styles.PokerTableTabsButtonImage,
            {
              opacity: sub(positionOffset, sub(tabAnimatedValue, prevTabAnimatedValue))
            }]}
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
            <Image resizeMode={'contain'} source={tableTabsButtonNormal} style={styles.PokerTableTabsButtonImage} />
            <Loader blockStyle={styles.LoaderBlockStyle} borderStyle={styles.LoaderBorderStyle} count={5}/>
          </View>
        </Reanimated.View>
      </AnimatedTouchableOpacity>
      {/* </Reanimated.View> */}

    </View>
  )
})
