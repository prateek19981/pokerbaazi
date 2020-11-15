import * as React from 'react'
import {
  forwardRef,
  FunctionComponent as Component,
  memo,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react'
import { Text, TouchableOpacity, View, TextInput, ActivityIndicator, StyleSheet } from 'react-native'
import { Button } from 'react-native-elements'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { RangeSlider, SwipeModal } from '@components'
import { colors, Icon } from '@theme'
import { SafeAreaView } from 'react-native-safe-area-context'
import { PokerModalHandHistoryComponentProps } from './poker-modal-hand-history.props'
import { styles } from './poker-modal-hand-history-style'
import { HandDetail, HandSummary, CustomisedTabBar, HandDetailProps } from './components'
import LeftArrowIcon from './assets/left-arrow.svg'
import RightArrowIcon from './assets/right-arrow.svg'
import { Device } from '@utils'

export const PokerModalHandHistoryComponent = memo(forwardRef((props: PokerModalHandHistoryComponentProps, ref) => {

  const store = useStores()
  const table = store.PokerTables.getActiveTable()
  const { handHistory, smallBlind, bigBlind } = props
  const handHistoryRef = useRef({})
  const tabsRef = useRef([]).current
  const activeTabIndex = useRef(0)
  const currentHandIndex = useRef(0)

  const headerHandIdTextRef = useRef(null)
  const footerRecordIndexRef = useRef(null)
  const swipeModalRef = useRef(null)
  const loaderRef = useRef(null)

  const updateNewRecord = (newIndex) => {
    tabsRef[activeTabIndex.current].updateHandIndex(newIndex)
    headerHandIdTextRef.current.setNativeProps({ text: `${handHistory[newIndex].handId}` })
    footerRecordIndexRef.current.setNativeProps({ text: `${handHistory.length - newIndex} / ${handHistory.length}` })
  }

  useEffect(() => {
    if (handHistory) {
      loaderRef.current.setNativeProps({ display: 'none' })
      handHistoryRef.current = handHistory
      if (handHistory.length) {
        tabsRef[activeTabIndex.current].setNoRecordAvailable(false)
        updateNewRecord(currentHandIndex.current)
      } else {
        tabsRef[activeTabIndex.current].setNoRecordAvailable(true)
      }
    } else {
      loaderRef.current.setNativeProps({ display: 'flex' })
    }
  }, [handHistory.length])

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

  useImperativeHandle(ref, () => ({
    show: swipeModalRef.current.show,
    hide: swipeModalRef.current.hide
  }))

  return (
    <SwipeModal
      ref={swipeModalRef}
      onBackdropPress={() => store.PokerTables.setShowHandHistory(false)}
      horizontal={true}
      onModalHide={() => store.PokerTables.setShowHandHistory(false)}
      animationOffset={-100}
      slideDirection={'left'}
      showHeader={false}
      containerStyle={styles.ModalContainer}
    >
      <SafeAreaView
        style={styles.SafeAreaContainer}
        edges={Device.isIOS ? ['top', 'right', 'bottom', 'left'] : ['top', 'right', 'left']}
      >
        <View style={styles.Container} >
          <View style={styles.HeaderContainer} >
            <View style={styles.HeaderTextContainer} >
              <Icon name={'table-hands'} size={26} color={colors.palette.whiteFF}/>
              <Text style={styles.HeaderText} >Hand History</Text>
            </View>
            <View style={styles.HeaderInfoContainer}>
              <View style={styles.StakeContainer} >
                <TextInput editable={false} style={styles.StakeText}>Stakes </TextInput>
                <TextInput editable={false} style={styles.IdText}>
                  ({smallBlind}/{bigBlind} {table.gameTitle})
                </TextInput>
              </View>
              <View style={styles.IdContainer}>
                <TextInput editable={false} style={styles.StakeText}>Hand ID </TextInput>
                <TextInput ref={headerHandIdTextRef} editable={false} style={styles.IdText}/>
              </View>
            </View>
          </View>
          <View style={styles.TabContainer} >
            <CustomisedTabBar
              onTabPress={onTabPress}
              state={{
                routes: [
                  { name: 'Hand Summary' },
                  { name: 'Hand Detail' }
                ]
              }}
              tabs={[
                { Tab: HandSummary, props: { ref: (ref) => { tabsRef[0] = ref }, handHistoryRef } },
                { Tab: HandDetail, props: { ref: (ref) => { tabsRef[1] = ref }, handHistoryRef } },
              ]}
            />
            <View ref={loaderRef} style={[styles.AbsoluteCenter, { display: 'none' }]}>
              <ActivityIndicator/>
            </View>
          </View>
          <View style={styles.FooterContainer} >
            <View style={styles.FooterActionContainer} >
              <View style={styles.ArrowButtonContainer}>
                <TouchableOpacity onPress={goToPreviousHand}>
                  <LeftArrowIcon height={30} width={30}/>
                </TouchableOpacity>
                <TextInput ref={footerRecordIndexRef} style={styles.RecordText} editable={false}/>
                <TouchableOpacity onPress={goToNextHand}>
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
