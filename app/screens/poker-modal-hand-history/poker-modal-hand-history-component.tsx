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
import { translate } from '../../i18n'

export const PokerModalHandHistoryComponent = memo(forwardRef((props: PokerModalHandHistoryComponentProps, ref) => {

  const store = useStores()
  const table = store.PokerTables.getActiveTable()

  const tabsRef = useRef([]).current
  const activeTabIndex = useRef(0)
  const handStrengthDetailsRef = useRef({})
  const handsId = useRef([])
  const currentHandIndex = useRef(0)
  const headerHandIDTextRef = useRef(null)
  const footerRecordIndexRef = useRef(null)
  const swipeModalRef = useRef(null)
  const loaderRef = useRef(null)

  const updateNewRecord = (newIndex) => {
    tabsRef[activeTabIndex.current].updateHandID(handsId.current[newIndex])
    headerHandIDTextRef.current.setNativeProps({ text: handsId.current[newIndex] })
    footerRecordIndexRef.current.setNativeProps({ text: `${handsId.current.length - newIndex} / ${handsId.current.length}` })
  }

  useEffect(() => {
    if (props.handStrengthDetails) {
      loaderRef.current.setNativeProps({ display: 'none' })
      handStrengthDetailsRef.current = props.handStrengthDetails
      handsId.current = Object.keys(handStrengthDetailsRef.current)
      if (handsId.current.length === 0) {
        tabsRef[activeTabIndex.current].setNoRecordAvailable(true)
      } else {
        tabsRef[activeTabIndex.current].setNoRecordAvailable(false)
      }
      updateNewRecord(currentHandIndex.current)
    } else {
      loaderRef.current.setNativeProps({ display: 'flex' })
    }
  }, [props.handStrengthDetails])

  const goToPreviousHand = () => {
    if (currentHandIndex.current < handsId.current.length - 1) {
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
    if (activeTabIndex.current !== index && tabsRef[index].currentHandID !== handsId.current[currentHandIndex.current]) {
      if (handsId.current.length === 0) {
        !!props.handStrengthDetails && tabsRef[index].setNoRecordAvailable(true)
      } else {
        tabsRef[index].setNoRecordAvailable(false)
      }
      tabsRef[index].updateHandID(handsId.current[currentHandIndex.current])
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
      onBackdropPress={() => {
        store.PokerModals.setShowHandHistory(false)
      }}
      horizontal={true}
      onModalHide={() => {
        store.PokerModals.setShowHandHistory(false)
      }}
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
                  ({props.smallBlind}/{props.bigBlind} {translate(`gameVariants.variant-${table.gameId}`).toUpperCase()})
                </TextInput>
              </View>
              <View style={styles.IdContainer}>
                <TextInput editable={false} style={styles.StakeText}>Hand ID </TextInput>
                <TextInput ref={headerHandIDTextRef} editable={false} style={styles.IdText}/>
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
                { Tab: HandSummary, props: { ref: (ref) => { tabsRef[0] = ref }, handStrengthDetailsRef } },
                { Tab: HandDetail, props: { ref: (ref) => { tabsRef[1] = ref }, handStrengthDetailsRef } },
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
