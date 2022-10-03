import React, { useCallback, useRef } from 'react'
import { Animated, View } from 'react-native'

import { CustomButton } from '@components'
import { GameVariants, GameVariantsCards } from '@constants'

import { Story, UseCase } from '../../views'

import { Tabs } from '../../../app/screens/poker-tables/poker-table-main/components/tabs/tabs'
import { styles } from './table-tabs.styles'

export const TableTabsStory = () => {
  const tabs = useRef(null)

  const userTurn = useRef([false, false, false]).current
  const userCards = useRef([false, false, false]).current
  const gameIds = useRef([1, 1, 1]).current

  const position = useRef(new Animated.Value(0)).current

  const joinSimilar = useRef({ loader: false, highlight: false }).current
  const buttons = new Array(3).fill(0)

  const insertButton = useCallback(() => { tabs.current.insertButton('Tab') }, [])

  const removeButton = useCallback((index) => { tabs.current.removeButton(index) }, [])

  const setGameId = useCallback((index, gameId) => {
    tabs.current.setGameId(index, gameId)
    gameIds[index] = gameId
  }, [])

  const toggleCards = useCallback((index) => {
    userCards[index] = !userCards[index]
    if (userCards[index]) {
      tabs.current.showCards(index, ['9S', '10S', 'JS', 'QS', 'KS', 'AS'].slice(0, GameVariantsCards[gameIds[index]]))
    } else {
      tabs.current.hideCards(index)
    }
  }, [])

  const toggleJoinSimilarHighlight = useCallback(() => {
    joinSimilar.loader = !joinSimilar.loader
    tabs.current.toggleJoinSimilarHighlight(joinSimilar.loader)
  }, [])

  const toggleJoinSimilarLoader = useCallback(() => {
    joinSimilar.highlight = !joinSimilar.highlight
    tabs.current.toggleJoinSimilarLoader(joinSimilar.highlight)
  }, [])

  const toggleUserTurn = useCallback((index) => {
    userTurn[index] = !userTurn[index]
    tabs.current.toggleTurnTimer(index, userTurn[index] ? 1 : 0)
    tabs.current.setTabTimer(index, userTurn[index] ? 15 : 0)
  }, [])

  const onTabPress = useRef((index) => position.setValue(index)).current

  return (
    <View style={styles.Container}>
      <View style={styles.TabsContainer}>
        <View style={ styles.TabsSubContainer}>
        <Tabs
          ref={tabs}
          onTabPress={onTabPress}
          onJoinSimilarPress={insertButton}
          position={position}
        />
        </View>
      </View>
      <Story>
        <UseCase text={'Insert Tabs'} style={styles.UseContainer}>
          <CustomButton
            type={'solid'}
            title={'Insert Tab'}
            onPress={insertButton}
            titleStyle={styles.ButtonTitle}
            containerStyle={styles.ButtonContainer}
          />
        </UseCase>

        <UseCase text={'Remove Tabs'} style={styles.UseContainer}>
          {buttons.map((_, index) =>
            <CustomButton
              key={`remove-${index}`}
              title={`${index}`}
              onPress={() => removeButton(index)}
              titleStyle={styles.ButtonTitle}
              containerStyle={styles.ButtonContainer}
            />)}
        </UseCase>

        <UseCase text={'Toggle User Turn'} style={styles.UseContainer}>
          {buttons.map((_, index) =>
            <CustomButton
              key={`remove-${index}`}
              title={`${index}`}
              onPress={() => toggleUserTurn(index)}
              titleStyle={styles.ButtonTitle}
              containerStyle={styles.ButtonContainer}
            />)}
        </UseCase>

        <UseCase text={'Toggle Cards'} style={styles.UseContainer}>
          {buttons.map((_, index) =>
            <CustomButton
              key={`highlight-${index}`}
              title={`${index}`}
              onPress={() => toggleCards(index)}
              titleStyle={styles.ButtonTitle}
              containerStyle={styles.ButtonContainer}
            />)}
        </UseCase>

        {
          buttons.map((_, index) => (
            <UseCase key={`set-game-id-${index}`} text={`Set Game Variant - Tab ${index}`} style={styles.UseContainer}>
              {Object.keys(GameVariants).map((gameId) =>
                <CustomButton
                  key={`set-game-id-${gameId}`}
                  title={`${GameVariants[gameId]}`}
                  onPress={() => setGameId(index, gameId)}
                  titleStyle={styles.ButtonTitle}
                  containerStyle={styles.ButtonContainer}
                />)}
            </UseCase>
          ))
        }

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
