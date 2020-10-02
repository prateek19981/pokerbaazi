import React, { useCallback, useEffect, useRef } from 'react'
import { TabsProps } from './poker-table-tabs.props'
import { styles } from './poker-table-tabs.styles'

import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import Reanimated, {
  abs,
  add,
  call,
  cond,
  divide,
  floor,
  lessThan,
  neq,
  round,
  set,
  sub,
  useCode,
} from 'react-native-reanimated'
import uniq from 'lodash/uniq'

import { Image, Text, TouchableOpacity, View } from 'react-native'
import { IconCard } from '@components'
import { colors, Icon } from '@theme'

const tableTabsButtonNormal = require('./assets/table-switch-normal.png')
const tableTabsButtonActive = require('./assets/table-switch-active.png')

export const PokerTableTabs: React.FunctionComponent<TabsProps> = observer(props => {
  const { state, navigation, position, handleOpenTable, handleJoinSimilarTable, onActiveScreenChange, gameVariant } = props
  const store = useStores()
  const screensCount = useRef(0)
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

      onActiveScreenChange && onActiveScreenChange(result)
    },
    [onActiveScreenChange],
  )

  useEffect(() => {
    screensCount.current = state.routes.length
  }, [state])
  const precision = 0.001

  const main = useRef(new Reanimated.Value<number>(0)).current
  const newMin = useRef(new Reanimated.Value<number>(0)).current
  const newMax = useRef(new Reanimated.Value<number>(0)).current
  const newMid = useRef(new Reanimated.Value<number>(0)).current
  const oldMid = useRef(new Reanimated.Value<number>(0)).current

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
      cond(neq(newMid, oldMid), call([newMid], updateTabStatus)),
      set(oldMid, newMid),
    ]
  }, [position])

  return (
    <View style={styles.PokerTableTabs}>

      {state.routes.map((route, index) => {
        const isFocused = state.index === index
        const range = state.routes.map((_, i) => i)

        const opacity = range.length <= 1 ? 1 : Reanimated.interpolate(position, {
          inputRange: range,
          outputRange: range.map(i => (i === index ? 1 : 0)),
        })

        const table = store.PokerTables.getTable(index)
        const cards = table && table.userCards.length > 0 ? table.userCards : null

        return (
          <TouchableOpacity
            key={`tab-${index}`}
            activeOpacity={1}
            disabled={isFocused}
            onPress={() => handleOpenTable(route)}
            style={styles.PokerTableTabsButton}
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

            {table.tableTabTimer && table.index !== state.index && (
              <View style={styles.UserTurnNotification}>
                <Text style={styles.Exclamation}>!</Text>
              </View>
            )}

            {cards && table.isPlaying ? (
              <View style={styles.TabCardsContainer}>
                {cards.map(item => (
                  <IconCard key={item} card={item} style={styles.TabCards} />
                ))}
              </View>
            ) : (
              <Text style={styles.PokerTableTabsButtonTitle}>{`${gameVariant}`}</Text>
            )}
          </TouchableOpacity>
        )
      })}

      {store.PokerTables.canJoinTables && (
        <TouchableOpacity style={styles.PokerTableTabsButton} onPress={handleJoinSimilarTable}>
          <Image resizeMode={'contain'} source={tableTabsButtonNormal} style={styles.PokerTableTabsButtonImage} />
          <Icon style={styles.PokerTableTabsButtonJoinIcon} name={'addition'} color={colors.palette.whiteFF} />
          <Text style={styles.PokerTableTabsButtonJoinTitle}>Join Similar</Text>
        </TouchableOpacity>
      )}

    </View>
  )
})
