import * as React from 'react'
import { TextInput, Text, View, StyleSheet, ViewStyle, TextStyle, Pressable } from 'react-native'
import { storiesOf } from '@storybook/react-native'
import { Story, UseCase } from '../../views'
import { Tabs } from '../../../app/screens/poker-table-main/components/tabs/tabs'
import { useCallback, useRef } from 'react'
import { Button } from 'react-native-elements'
import { styles } from './table-tabs.styles'
import { Easing, timing } from 'react-native-reanimated'

declare const module

storiesOf('Table Tabs', module).add('Table Tabs', () => {
  const tabs = useRef(null)
  const tabsHighlight = useRef([false, false, false]).current
  const userTurn = useRef([false, false, false]).current
  const joinSimilar = useRef({ loader: false, highlight: false }).current
  const buttons = new Array(3).fill(0)
  const insertButton = useCallback(() => { tabs.current.insertButton('Tab') }, [])

  const removeButton = useCallback((index) => { tabs.current.removeButton(index) }, [])

  const toggleHighlight = useCallback((index) => {
    tabsHighlight[index] = !tabsHighlight[index]
    if (tabsHighlight[index]) {
      tabs.current.showHighlight(index)
    } else {
      tabs.current.hideHighlight(index)
    }
  }, [])

  const setHighlight = useCallback((index) => {
    console.log(index)
    tabs.current.setHighlight(index)
    tabsHighlight.forEach((_, i) => { tabsHighlight[i] = index === i })
  }, [])

  const toggleJoinSimilarHighlight = useCallback(() => {
    joinSimilar.loader = !joinSimilar.loader
    if (joinSimilar.loader) {
      tabs.current.showJoinSimilarHighlight()
    } else {
      tabs.current.hideJoinSimilarHighlight()
    }
  }, [])

  const toggleJoinSimilarLoader = useCallback(() => {
    joinSimilar.highlight = !joinSimilar.highlight
    if (joinSimilar.highlight) {
      tabs.current.showJoinSimilarLoader()
    } else {
      tabs.current.hideJoinSimilarLoader()
    }

  }, [])

  const toggleUserTurn = useCallback((index) => {
    userTurn[index] = !userTurn[index]
    if (userTurn[index]) {
      tabs.current.showTurnIndicator(index)
    } else {
      tabs.current.hideTurnIndicator(index)
    }
  }, [])

  return (
    <View style={{ flex: 1, paddingBottom: 50 }}>
      <View style={styles.TabsContainer}>
        <Tabs
          ref={tabs}
          onJoinSimilarPress={insertButton}
          onTabPress={setHighlight}
        />
      </View>
      <Story>
        <UseCase text={'Insert Tabs'} style={styles.Container}>
          <Button title="Insert Tab"
            onPress={insertButton}
            titleStyle={styles.ButtonTitle}
            containerStyle={styles.ButtonContainer}
          />
        </UseCase>

        <UseCase text={'Remove Tabs'} style={styles.Container}>
          {buttons.map((_, index) =>
            <Button
              key={`remove-${index}`}
              title={`${index}`}
              onPress={() => removeButton(index)}
              titleStyle={styles.ButtonTitle}
              containerStyle={styles.ButtonContainer}
            />)}
        </UseCase>

        <UseCase text={'Toggle User Turn'} style={styles.Container}>
          {buttons.map((_, index) =>
            <Button
              key={`remove-${index}`}
              title={`${index}`}
              onPress={() => toggleUserTurn(index)}
              titleStyle={styles.ButtonTitle}
              containerStyle={styles.ButtonContainer}
            />)}
        </UseCase>

        <UseCase text={'Toggle Highlight'} style={styles.Container}>
          {buttons.map((_, index) =>
            <Button
              key={`highlight-${index}`}
              title={`${index}`}
              onPress={() => toggleHighlight(index)}
              titleStyle={styles.ButtonTitle}
              containerStyle={styles.ButtonContainer}
            />)}
        </UseCase>

        <UseCase text={'Set Highlight & Remove Other Highlights'} style={styles.Container}>
          {buttons.map((_, index) =>
            <Button
              key={`highlight-${index}`}
              title={`${index}`}
              onPress={() => setHighlight(index)}
              titleStyle={styles.ButtonTitle}
              containerStyle={styles.ButtonContainer}
            />)}
        </UseCase>
        <UseCase text={'Join Similar'} style={styles.JoinSimilarContainer}>
          <Button
            title={`Toggle Highlight`}
            onPress={toggleJoinSimilarHighlight}
            titleStyle={styles.ButtonTitle}
            containerStyle={styles.ButtonContainer}
          />
          <Button
            title={`Toggle Loader`}
            onPress={toggleJoinSimilarLoader}
            titleStyle={styles.ButtonTitle}
            containerStyle={styles.ButtonContainer}
          />
        </UseCase>
      </Story>
    </View>
  )
})
