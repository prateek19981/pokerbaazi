import React, { useCallback, useRef } from 'react'
import { View } from 'react-native'

import { CustomButton } from '@components'
import { GameVariants, GameVariantsCards } from '@constants'

import { Story, UseCase } from '../../views'

import { styles } from './table-tabs.styles'
import { useSharedValue } from 'react-native-reanimated'
import { TableTabs } from '../../../app/screens/poker-tables/poker-table-main/components'

interface TabsRef {
  insertTab: FunctionType
  removeTab: FunctionType
  setGameId: FunctionType
  showCards: FunctionType
  hideCards: FunctionType
  toggleJoinSimilarHighlight: FunctionType
  toggleJoinSimilarLoader: FunctionType
  toggleTurnTimer: FunctionType
  setTabTimer: FunctionType
}

export const TableTabsStory = () => {
  const tabs = useRef<TabsRef>(null)

  const userTurn = useRef([false, false, false]).current
  const userCards = useRef([false, false, false]).current
  const gameIds = useRef([1, 1, 1]).current

  const position = useSharedValue(0, true)

  const joinSimilar = useRef({ loader: false, highlight: false }).current
  const buttons = Array(3).fill(0)

  const insertTab = useCallback(() => {
    tabs.current?.insertTab()
  }, [])

  const removeTab = useCallback((index: number) => {
    tabs.current?.removeTab(index)
  }, [])

  const setGameId = useCallback((index: number, gameId: number) => {
    tabs.current?.setGameId(index, gameId)
    gameIds[index] = gameId
  }, [])

  const toggleCards = useCallback((index: number) => {
    userCards[index] = !userCards[index]
    if (userCards[index]) {
      tabs.current?.showCards(index, ['9S', '10S', 'JS', 'QS', 'KS', 'AS'].slice(0, GameVariantsCards[gameIds[index]]))
    } else {
      tabs.current?.hideCards(index)
    }
  }, [])

  const toggleJoinSimilarHighlight = useCallback(() => {
    joinSimilar.loader = !joinSimilar.loader
    tabs.current?.toggleJoinSimilarHighlight(joinSimilar.loader ? 1 : 0)
  }, [])

  const toggleJoinSimilarLoader = useCallback(() => {
    joinSimilar.highlight = !joinSimilar.highlight
    tabs.current?.toggleJoinSimilarLoader(joinSimilar.highlight ? 1 : 0)
  }, [])

  const toggleUserTurn = useCallback((index: number) => {
    userTurn[index] = !userTurn[index]
    tabs.current?.toggleTurnTimer(index, userTurn[index] ? 1 : 0)
    tabs.current?.setTabTimer(index, userTurn[index] ? 15 : 0)
  }, [])

  const onTabPress = useRef((index: number) => {
    position.value = index
  }).current

  return (
    <View style={styles.Container}>
      <View style={styles.TabsContainer}>
        <View style={styles.TabsSubContainer}>
          <TableTabs ref={tabs} handleOpenTable={onTabPress}
          onJoinSimilarPress={insertTab}
        />
        </View>
      </View>
      <Story>
        <UseCase text={'Insert Tabs'} style={styles.UseContainer}>
          <CustomButton
            type={'solid'}
            title={'Insert Tab'}
            onPress={insertTab}
            titleStyle={styles.ButtonTitle}
            containerStyle={styles.ButtonContainer}
          />
        </UseCase>

        <UseCase text={'Remove Tabs'} style={styles.UseContainer}>
          {buttons.map((_, index) => (
            <CustomButton
              key={`remove-${index}`}
              title={`${index}`}
              onPress={() => removeTab(index)}
              titleStyle={styles.ButtonTitle}
              containerStyle={styles.ButtonContainer}
            />
          ))}
        </UseCase>

        <UseCase text={'Toggle User Turn'} style={styles.UseContainer}>
          {buttons.map((_, index) => (
            <CustomButton
              key={`remove-${index}`}
              title={`${index}`}
              onPress={() => toggleUserTurn(index)}
              titleStyle={styles.ButtonTitle}
              containerStyle={styles.ButtonContainer}
            />
          ))}
        </UseCase>

        <UseCase text={'Toggle Cards'} style={styles.UseContainer}>
          {buttons.map((_, index) => (
            <CustomButton
              key={`highlight-${index}`}
              title={`${index}`}
              onPress={() => toggleCards(index)}
              titleStyle={styles.ButtonTitle}
              containerStyle={styles.ButtonContainer}
            />
          ))}
        </UseCase>

        {buttons.map((_, index) => (
          <UseCase key={`set-game-id-${index}`} text={`Set Game Variant - Tab ${index}`} style={styles.UseContainer}>
            {Object.keys(GameVariants).map((gameId: string) => (
              <CustomButton
                key={`set-game-id-${gameId}`}
                title={`${GameVariants[gameId]}`}
                onPress={() => setGameId(index, Number(gameId))}
                titleStyle={styles.ButtonTitle}
                containerStyle={styles.ButtonContainer}
              />
            ))}
          </UseCase>
        ))}

        <UseCase text={'Join Similar'} style={styles.JoinSimilarContainer}>
          <CustomButton
            title={`Toggle Highlight`}
            onPress={toggleJoinSimilarHighlight}
            titleStyle={styles.ButtonTitle}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            title={`Toggle Loader`}
            onPress={toggleJoinSimilarLoader}
            titleStyle={styles.ButtonTitle}
            containerStyle={styles.ButtonContainer}
          />
        </UseCase>
      </Story>
    </View>
  )
}
