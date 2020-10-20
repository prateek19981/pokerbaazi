import * as React from 'react'
import { FunctionComponent as Component, useCallback, useEffect, useState } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { RangeSlider, SwipeModal } from '@components'
import { colors, Icon } from '@theme'
import { Button } from 'react-native-elements'
import { PokerModalHandHistoryProps } from './poker-modal-hand-history.props'
import { styles } from './poker-modal-hand-history-style'
import { HandDetail, HandSummary, CustomisedTabBar } from './components'
import LeftArrowIcon from './assets/left-arrow.svg'
import RightArrowIcon from './assets/right-arrow.svg'
import UpSliderIcon from './assets/up-slider.svg'
import DownSliderIcon from './assets/down-slider.svg'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'

const Tab = createBottomTabNavigator()

export const PokerModalHandHistory: Component<PokerModalHandHistoryProps> = observer(() => {
  const [isSliderVisible, setSliderVisible] = useState(false)
  const store = useStores()
  const table = store.PokerTables.getActiveTable()

  useEffect(() => {
    (async () => {
      if (table && store.PokerModals.showHandHistory) {
        await table.getGameHandHistory()
      }
    })()
  }, [table, store.PokerModals.showHandHistory])

  const toggleSlider = useCallback(() => {
    setSliderVisible(!isSliderVisible)
  }, [setSliderVisible, isSliderVisible])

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
      <View style={styles.Container} >
        <View style={styles.HeaderContainer} >
          <View style={styles.HeaderTextContainer} >
            <Icon name={'table-hands'} size={26} color={colors.palette.whiteFF}/>
            <Text style={styles.HeaderText} >Hand History</Text>
          </View>
          <View style={styles.HeaderInfoContainer}>
            <View style={styles.StakeContainer} >
              <Text style={styles.StakeText}>Stakes</Text>
              <Text style={styles.IdText}>(25/50 NLH)</Text>
            </View>
            <View style={styles.IdContainer} >
              <Text style={styles.IdText} >12456790</Text>
            </View>
          </View>
        </View>
        <View style={styles.TabContainer} >
          <Tab.Navigator tabBar={props => <CustomisedTabBar {...props} />}>
            <Tab.Screen name="Hand Summary" component={HandSummary} />
            <Tab.Screen name="Hand Details" component={HandDetail} />
          </Tab.Navigator>
        </View>
        {isSliderVisible &&
          <View style={styles.RangeSliderCotainer}>
            <RangeSlider
              horizontal={true}
              type={'value'}
              sliderMin={0}
              sliderMax={100}
              step={1}
              handleSize={21}
              barWidth={4}
              snapping={true}
              inActiveColor={colors.palette.yellow42}
              activeColor={colors.palette.black27}
              value={55}
              onValueChange={(value) => {}}
              debounceDelay={16}
            />
          </View>
        }
        <View style={styles.FooterContainer} >
          <View style={styles.FooterActionContainer} >
            <View style={styles.ArrowButtonContainer}>
              <TouchableOpacity onPress={() => {}}>
                <LeftArrowIcon height={30} width={30}/>
              </TouchableOpacity>
              <Text style={styles.RecordText} >23/50</Text>
              <TouchableOpacity onPress={() => {}}>
                <RightArrowIcon height={30} width={30}/>
              </TouchableOpacity>
            </View>
            <View style={styles.SlideContainer}>
              <TouchableOpacity onPress={toggleSlider}>
                {isSliderVisible ? <UpSliderIcon height={20} width={17}/> : <DownSliderIcon height={20} width={17}/>}
              </TouchableOpacity>
              <Text style={styles.SliderText}>Slider</Text>
            </View>
          </View>
        </View>
      </View>
    </SwipeModal>
  )
})
