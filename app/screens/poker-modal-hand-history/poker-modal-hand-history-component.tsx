import * as React from 'react'
import { forwardRef, FunctionComponent as Component, memo, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { Text, TouchableOpacity, View, TextInput, ActivityIndicator, StyleSheet } from 'react-native'
import { Button } from 'react-native-elements'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { SwipeModal } from '@components'
import { colors, Icon } from '@theme'
import { SafeAreaView } from 'react-native-safe-area-context'
import { PokerModalHandHistoryComponentProps } from './poker-modal-hand-history.props'
import { styles } from './poker-modal-hand-history-style'
import { HandDetail, HandSummary, CustomisedTabBar, HandDetailProps } from './components'
import LeftArrowIcon from './assets/left-arrow.svg'
import RightArrowIcon from './assets/right-arrow.svg'
import { Device } from '@utils'
import { translate } from '../../i18n'
import * as Haptics from 'expo-haptics'

export const PokerModalHandHistoryComponent = memo(forwardRef((props: PokerModalHandHistoryComponentProps, ref) => {

  const store = useStores()
  const { handHistory = [], setHandHistory, smallBlind, bigBlind, gameId } = props
  const handHistoryRef = useRef([])
  const tabsRef = useRef([]).current
  const activeTabIndex = useRef(0)
  const currentHandIndex = useRef(0)

  const headerHandIdTextRef = useRef(null)
  const footerRecordIndexRef = useRef(null)
  const swipeModalRef = useRef(null)
  const loaderContainerRef = useRef(null)
  const loaderRef = useRef(null)
  const mainContainerRef = useRef(null)

  const updateNewRecord = (newIndex) => {
    tabsRef[activeTabIndex.current].updateHandIndex(newIndex)
    headerHandIdTextRef.current.setNativeProps({ text: `${handHistory[newIndex]?.handId || ''}` })
    footerRecordIndexRef.current.setNativeProps({ text: `${handHistory.length - newIndex} / ${handHistory.length}` })
  }

  useEffect(() => {
    mainContainerRef.current.setNativeProps({ display: 'flex' })
    loaderContainerRef.current.setNativeProps({ display: 'none' })
    loaderRef.current.setNativeProps({ animating: false })
    if (handHistory) {
      handHistoryRef.current = handHistory
      if (handHistory.length) {
        tabsRef[activeTabIndex.current].setNoRecordAvailable(false)
        updateNewRecord(currentHandIndex.current)
      } else {
        tabsRef[activeTabIndex.current].setNoRecordAvailable(true)
      }
    }
  }, [handHistory])

  const goToPreviousHand = () => {
    if (currentHandIndex.current < handHistory.length - 1) {
      const nextIndex = currentHandIndex.current + 1
      updateNewRecord(nextIndex)
      currentHandIndex.current = nextIndex
    }
  }

  const goToNextHand = () => {
    if (currentHandIndex.current > 0) {
      const previousIndex = currentHandIndex.current - 1
      updateNewRecord(previousIndex)
      currentHandIndex.current = previousIndex
    }
  }

  const onTabPress = (index) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).then()
    if (activeTabIndex.current !== index && tabsRef[index].handIndex !== currentHandIndex.current) {
      if (handHistory.length === 0) {
        !!handHistory.length && tabsRef[index].setNoRecordAvailable(true)
      } else {
        tabsRef[index].setNoRecordAvailable(false)
      }
      tabsRef[index].updateHandIndex(currentHandIndex.current)
    }
    activeTabIndex.current = index
  }

  const show = useRef(() => {
    currentHandIndex.current = 0
    loaderContainerRef.current.setNativeProps({ display: 'flex' })
    loaderRef.current.setNativeProps({ animating: true })
    mainContainerRef.current.setNativeProps({ display: 'none' })
    swipeModalRef.current.show()
  }).current

  const hide = useRef(() => {
    swipeModalRef.current.hide()

    loaderContainerRef.current.setNativeProps({ display: 'none' })
    loaderRef.current.setNativeProps({ animating: false })

    currentHandIndex.current = -1
    tabsRef.forEach(tab => { tab.updateHandIndex(currentHandIndex.current) })
    setHandHistory([])
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  const onModalHide = useRef(() => {
    store.PokerTables.setShowHandHistory(false)
  }).current

  return (
    <SwipeModal
      ref={swipeModalRef}
      onBackdropPress={onModalHide}
      horizontal={true}
      onModalHide={onModalHide}
      animationOffset={-100}
      slideDirection={'left'}
      showHeader={false}
      containerStyle={styles.ModalContainer}
    >
      <SafeAreaView
        style={styles.SafeAreaContainer}
        edges={Device.isIOS ? ['top', 'right', 'left'] : ['top', 'right', 'left']}
      >
        <View style={styles.Container} >
          <View style={styles.HeaderContainer} >
            <View style={styles.HeaderTextContainer} >
              <Icon name={'table-hands'} size={26} color={colors.palette.whiteFF}/>
              <Text style={styles.HeaderText} >Hand History</Text>
            </View>
            <View style={styles.HeaderInfoContainer}>
              <View style={styles.StakeContainer} >
                <Text editable={false} style={styles.StakeText}>Stakes </Text>
                <TextInput editable={false} style={styles.IdText}>
                  ({smallBlind}/{bigBlind} {gameId ? translate(`gameVariants.variant-${gameId}`).toUpperCase() : ''})
                </TextInput>
              </View>
              <View style={styles.IdContainer}>
                <Text editable={false} style={styles.StakeText}>Hand ID </Text>
                <TextInput ref={headerHandIdTextRef} editable={false} style={styles.IdText} underlineColorAndroid={null}/>
              </View>
            </View>
          </View>
          <View ref={loaderContainerRef} style={[styles.AbsoluteCenter, { display: 'none' }]}>
            <ActivityIndicator ref={loaderRef} size={'large'}/>
          </View>
          <View ref={mainContainerRef} style={styles.TabContainer} >
            <CustomisedTabBar
              onTabPress={onTabPress}
              state={{ routes: [{ name: 'Summary' }, { name: 'Details' }] }}
              tabs={[
                { Tab: HandSummary, props: { ref: (ref) => { tabsRef[0] = ref }, handHistoryRef } },
                { Tab: HandDetail, props: { ref: (ref) => { tabsRef[1] = ref }, handHistoryRef } },
              ]}
            />

          </View>
          <View style={styles.FooterContainer} >
            <View style={styles.FooterActionContainer} >
              <View style={styles.ArrowButtonContainer}>
                <TouchableOpacity onPress={goToPreviousHand} activeOpacity={0.6}>
                  <LeftArrowIcon height={30} width={30}/>
                </TouchableOpacity>
                <TextInput ref={footerRecordIndexRef} style={styles.RecordText} editable={false} underlineColorAndroid={null}/>
                <TouchableOpacity onPress={goToNextHand} activeOpacity={0.6}>
                  <RightArrowIcon height={30} width={30}/>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </SafeAreaView>
    </SwipeModal>
  )
}))
