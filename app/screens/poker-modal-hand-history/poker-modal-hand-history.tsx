import * as React from 'react'
import { FunctionComponent as Component, useCallback, useEffect, useState } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { Button } from 'react-native-elements'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { RangeSlider, SwipeModal } from '@components'
import { colors, Icon } from '@theme'
import { SafeAreaView } from 'react-native-safe-area-context'
import { PokerModalHandHistoryProps } from './poker-modal-hand-history.props'
import { styles } from './poker-modal-hand-history-style'
import { HandDetail, HandSummary, CustomisedTabBar } from './components'
import LeftArrowIcon from './assets/left-arrow.svg'
import RightArrowIcon from './assets/right-arrow.svg'
import { Device } from '@utils'

export const PokerModalHandHistory: Component<PokerModalHandHistoryProps> = observer(() => {
  const [hands, setHands] = useState([])
  const [currentHandIndex, setCurrentHandIndex] = useState(0)
  const store = useStores()
  const table = store.PokerTables.getActiveTable() || {}

  useEffect(() => {
    (async () => {
      if (table && store.PokerModals.showHandHistory) {
        await table.getGameHandHistory()
      }
    })()
  }, [table, store.PokerModals.showHandHistory])

  useEffect(() => {
    setHands(Object.keys(table.handStrengthDetails?.handStrengthDetails || []))
  }, [table.handStrengthDetails])

  const goToNextHand = () => {
    if (currentHandIndex < hands.length - 1) {
      setCurrentHandIndex(currentHandIndex + 1)
    }
  }

  const goToPreviousHand = () => {
    if (currentHandIndex > 0) {
      setCurrentHandIndex(currentHandIndex - 1)
    }
  }

  return (
    <SwipeModal
      isVisible={!!store.PokerModals.showHandHistory}
      onBackdropPress={() => {
        store.PokerModals.setShowHandHistory(false)
      }}
      horizontal={true}
      onModalHide={() => {
        store.PokerModals.setShowHandHistory(false)
      }}
      animationOffset={100}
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
                <Text style={styles.IdText}>
                  <Text style={styles.StakeText}>Stakes </Text>
                  {`(${table.smallBlind}/${table.bigBlind} NLH)`}
                </Text>
              </View>
              <View style={styles.IdContainer} >
                <Text style={styles.IdText}>
                  <Text style={styles.StakeText}>Hand ID </Text>
                  {hands[currentHandIndex]}
                </Text>
              </View>
            </View>
          </View>
          <View style={styles.TabContainer} >
            <CustomisedTabBar
              state={{
                routes: [
                  { name: 'Hand Summary', key: 'Summary' },
                  { name: 'Hand Detail', key: 'Detail' }
                ]
              }}
              tabs={[
                { Tab: HandSummary, props: { handRecord: (table.handStrengthDetails?.handStrengthDetails || [])[hands[currentHandIndex]] } },
                { Tab: HandDetail, props: { handRecord: (table.handStrengthDetails?.handStrengthDetails || [])[hands[currentHandIndex]] } },
              ]}
            />
          </View>
          <View style={styles.FooterContainer} >
            <View style={styles.FooterActionContainer} >
              <View style={styles.ArrowButtonContainer}>
                <TouchableOpacity onPress={goToPreviousHand}>
                  <LeftArrowIcon height={30} width={30}/>
                </TouchableOpacity>
                <Text style={styles.RecordText} >{`${currentHandIndex + 1} / ${hands.length}`}</Text>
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
})
