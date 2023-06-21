import React, { useEffect, useRef } from 'react'
import { ActivityIndicator, Animated, Easing, StyleSheet, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { useStores } from '@models'
import { CaptureShot, Device, generateBranchObjectLink, REDIRECTION_TYPE, RNShare, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'

import { Shorts } from '../shorts'
import { PokerShuffledOverlay, } from './components'

import { styles } from './poker-shuffled-modal.styles'

const shareMessage = `Hey, have you checked out #PokerBaaziShuffled2022 yet? Don't miss out on your favourite moments on the felts.\n\nHere's what my #PokerBaaziShuffled2022 looks like! Check out yours on PokerBaazi app now.\n__LINK__`
const referShareCustomMetadata = {
  'redirection_type': REDIRECTION_TYPE.MODAL,
  'redirection_url': 'PokerShuffledModal'
}
export const PokerShuffledModal = observer(() => {

  const store = useStores()
  const {
    isShuffleModalVisible,
    shuffleLastUpdated,
    showGeneric,
  } = store.PokerShuffledStore

  const overlayRef = useRef(null)
  const shortsRef = useRef(null)
  const animationRef = useRef(null)
  const animatedValue = useRef(new Animated.Value(0)).current
  const branchLinkRef = useRef(null)
  const activeScreenKey = useRef(null)

  const onActiveIndexChanged = (index, screen) => {
    activeScreenKey.current = screen.key
  }

  const getBranchData = async () => {
    if (!branchLinkRef.current) {
      const branchLinkData = await generateBranchObjectLink(
        "PokerBaazi Shuffled '22",
        "Check out your Shuffled '22",
        referShareCustomMetadata,
        "share",
        "Poker_shuffle",
        "Poker_shuffle_campaign",
        "https://www.pokerbaazi.com/promotions",
      )
      if (branchLinkData.url) {
        branchLinkRef.current = branchLinkData.url
      }
    }
  }

  const onPressShare = async () => {

    trackCustomEventFirebase(TRACK_EVENTS.POKER_SHUFFLED_SHARE_CLICKED, store.AuthStore, { screenId: activeScreenKey.current })

    overlayRef.current.hideButtons()
    shortsRef.current.hideIndicators()
    const imageUri = await CaptureShot.captureScreen({
      format: 'jpg',
      result: 'data-uri',
      quality: 0.8,
    })
    overlayRef.current.showButtons()
    shortsRef.current.showIndicators()

    if (imageUri) {
      await getBranchData()
      const options: any = {
        title: 'PokerBaazi Shuffled \'22',
        subject: 'PokerBaazi Shuffled \'22',
        url: imageUri,
        type: 'image/jpeg',
      }

      if (Device.isAndroid) {
        options.filename = `PokerBaazi-Shuffled-22-${activeScreenKey.current}`
        options.message = branchLinkRef.current
          ? shareMessage.replace('__LINK__', branchLinkRef.current)
          : shareMessage.replace('__LINK__', "")
      }

      await RNShare.open(options)
    }
  }

  const onClosePress = () => {
    store.PokerShuffledStore.setShuffleModalVisible(false)
  }

  useEffect(() => {
    if (isShuffleModalVisible) {
      store.PokerShuffledStore.fetchPokerShuffleData()
    }
  }, [isShuffleModalVisible])

  useEffect(() => {

    if (isShuffleModalVisible && shuffleLastUpdated) {
      animatedValue.setValue(0)
      animationRef.current = Animated.loop(
        Animated.timing(animatedValue, { toValue: 1, duration: 5000, useNativeDriver: true, easing: Easing.linear }),
      )
      animationRef.current.start()
    } else {
      animationRef.current?.stop()
      animatedValue.setValue(0)
    }

  }, [isShuffleModalVisible && shuffleLastUpdated])

  useEffect(() => {
    return () => animationRef.current?.stop()
  }, [])

  if (!isShuffleModalVisible) {
    return null
  }

  if (!shuffleLastUpdated && !showGeneric) {
    return (
      <View style={styles.EmptyView}>
        <ActivityIndicator style={StyleSheet.absoluteFill} size={'large'}/>
        <PokerShuffledOverlay showShareButton={false} onClosePress={onClosePress} />
      </View>
    )
  }

  // const commonProps = { animatedValue }

  const screens : { key:string, Component:any, props:any }[] = []

  if (showGeneric) {
    // Push Generic screens here
  } else {
    // Push User specific screens here
  }

  return (
    <View style={styles.Container}>
      <Shorts ref={shortsRef} screens={screens} onActiveIndexChanged={onActiveIndexChanged}/>
      <PokerShuffledOverlay ref={overlayRef} onPressShare={onPressShare} onClosePress={onClosePress} />
    </View>
  )
})
