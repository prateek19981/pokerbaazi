import React, { useEffect, useRef, useState } from 'react'
// import AsyncStorage from '@react-native-community/async-storage'
import { Button } from 'react-native-elements'
import { StyleSheet, View, ViewStyle } from 'react-native'
import { colors } from '@theme'
import { mockEvents } from './mock-events'

const styles = StyleSheet.create({
  TestsPlayerContainer: {
    position: 'absolute',
    bottom: 50,
    left: 70,
    right: 70,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,
  TestsPlayerContainer2: {
    position: 'absolute',
    bottom: 20,
    left: 70,
    right: 70,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  TextButton: {
    width: 20,
    height: 20,
    backgroundColor: colors.transparent,
    marginBottom: 10,
    marginHorizontal: 5,
    padding: 0,
  } as ViewStyle,
})

export const useGameTestCase = (defaultDelay = undefined) => {
  const self = useRef({
    timer: null,
    nextIndex: 0,
    testCase: mockEvents,
    recordTestCase: mockEvents,
    isRecord: false,
    isPlaying: false,
    cb: null
  }).current

  const [isPlaying, setPlaying] = useState(false)
  const [isRecording, setRecording] = useState(false)

  const play = (isNext = true) => {
    const data = self.testCase[self.nextIndex]
    if (data) {
      self.cb && self.cb(data.event, data.params)
      isNext ? self.nextIndex++ : self.nextIndex--
    }
  }

  const runTimer = (delay) => {
    self.timer = setTimeout(() => {
      const { params, event } = self.testCase[self.nextIndex]
      play()
      const nextEvent = self.testCase[self.nextIndex + 1]

      if (nextEvent) {
        const nextDelay = (nextEvent.params.timestamp || params.timestamp) - params.timestamp
        runTimer(defaultDelay || nextDelay)
      }
    }, delay)
  }

  useEffect(() => {
    return () => {
      self.timer && clearTimeout(self.timer)
    }
  }, [self.timer])

  const togglePlay = () => {
    setPlaying(!isPlaying)
    if (isPlaying) {
      clearTimeout(self.timer)
      self.timer = null
    } else {
      runTimer(defaultDelay)
    }
  }

  const next = () => {
    play()
  }

  const prev = () => {
    play(false)
  }

  const addCallBack = (cb) => {
    self.cb = cb
  }

  const showCurrentEvent = () => {
    if (__DEV__) {
      console.tron.log({
        nextEvent: self.testCase[self.nextIndex],
        nextIndex: self.nextIndex,
        all: self.testCase
      })
    }
  }

  const toggleRecord = async () => {
    if (isRecording) {
      self.isRecord = false
      setRecording(false)
      if (__DEV__) {
        console.tron.log('recorded', self.recordTestCase)
      }
      // AsyncStorage.setItem('recording', JSON.stringify(self.testCase))
    } else {
      self.isRecord = true
      setRecording(true)
    }
  }

  // const init = async () => {
  //   try {
  //     const data = await AsyncStorage.getItem('recording')
  //     if (data) {
  //       self.testCase = JSON.parse(data)
  //     }
  //   } catch (error) {

  //   }
  // }

  // useEffect(() => {
  //   init()
  // }, [])

  const eventListener = async (event, params) => {
    if (self.isRecord) {
      self.recordTestCase.push({ event, params })
    }
  }

  const reset = async () => {
    if (self.cb) {
      self.nextIndex = 0
      self.cb('resetGameTable', {
        timestamp: Date.now()
      })
    }
  }

  const renderButtons = () => (
    <>
      <View style={styles.TestsPlayerContainer}>
        <Button buttonStyle={styles.TextButton} onPress={prev} title={'\u23EA'}/>
        <Button buttonStyle={styles.TextButton} onPress={togglePlay} title={isPlaying ? '\u23F8' : '\u25B6'}/>
        <Button buttonStyle={styles.TextButton} onPress={next} title={'\u23E9'}/>
      </View>
      <View style={styles.TestsPlayerContainer2}>
        <Button buttonStyle={styles.TextButton} onPress={reset} title={'res'}/>
        <Button buttonStyle={styles.TextButton} onPress={showCurrentEvent} title={'log'}/>
        <Button buttonStyle={styles.TextButton} onPress={toggleRecord} title={isRecording ? '\u23F9' : '\u23FA' }/>
      </View>
    </>

  )

  return {
    eventListener,
    addCallBack,
    renderButtons,
  }
}
