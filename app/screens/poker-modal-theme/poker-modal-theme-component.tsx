import React, {
  forwardRef,
  FunctionComponent as Component,
  memo,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react'
import { Image, Text, TouchableOpacity, View } from 'react-native'
import { styles } from './poker-modal-theme.styles'
import { Storage } from '@utils'
import { SwipeModal } from '@components'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'

const sheart13 = require('./assets/heart-13.png')
const club4 = require('./assets/club-4.png')
const diamond13 = require('./assets/diamond-13.png')
const heart13 = require('./assets/heart-13.png')
const smallTable = require('./assets/small-table.png')
const smallTable1 = require('./assets/small-table-1.png')
const spade14 = require('./assets/spade-14.png')
const club4small = require('./assets/club-4-small.png')

const cardImageSources = [sheart13, club4, diamond13, heart13]

const tabItems = [
  { name: 'Themes', isActive: true },
  { name: 'Cards', isActive: false },
  { name: 'Card Back', isActive: false },
]
const themeTabItems = [
  { name: 'Classic', isActive: false },
  { name: 'Modern', isActive: false },
  { name: 'Futuristic', isActive: false },
  { name: 'Retro', isActive: false },
]

const cardsTabItems = [
  { name: 'Classic', isActive: false },
  { name: 'Full Color', isActive: false },
  { name: '4 Color', isActive: false },
  { name: 'Big Foot', isActive: false },
]

const cardBackTabItems = [
  { name: 'Classic', isActive: false },
  { name: 'Modern', isActive: false },
  { name: 'Futuristic', isActive: false },
  { name: 'Retro', isActive: false },
]

export const PokerModalThemeComponent = memo(forwardRef((props: {}, ref) => {
  const store = useStores()

  const themeModalRef = useRef(null)
  const tabRefs = useRef([]).current
  const bottomBarRefs = useRef([]).current
  const themeRefs = useRef([]).current
  const cardRefs = useRef([]).current
  const cardBackRefs = useRef([]).current

  const tabItemsList = useRef(tabItems).current
  const themeItemsList = useRef(themeTabItems).current
  const cardsItemsList = useRef(cardsTabItems).current
  const cardBackItemsList = useRef(cardBackTabItems).current

  const selectedTabIndex = useRef(-1)
  const selectedThemeIndex = useRef(-1)
  const selectedCardIndex = useRef(-1)
  const selectedCardBackIndex = useRef(-1)

  const setSelectedTheme = useRef((newThemeIndex) => {
    if (newThemeIndex < 0) newThemeIndex = 0
    if (selectedThemeIndex.current !== newThemeIndex) {
      if (selectedThemeIndex.current > -1) {
        themeItemsList[selectedThemeIndex.current].isActive = false
        themeRefs[selectedThemeIndex.current].setNativeProps({ style: styles.ThemeBorderBlack })
      }
      themeItemsList[newThemeIndex].isActive = true
      themeRefs[newThemeIndex].setNativeProps({ style: styles.ThemeBorderBlue })

      selectedThemeIndex.current = newThemeIndex
    }
  }).current

  const setSelectedCards = useRef((newCardIndex) => {
    if (newCardIndex < 0) newCardIndex = 0
    if (selectedCardIndex.current !== newCardIndex) {
      if (selectedCardIndex.current > -1) {
        cardsItemsList[selectedCardIndex.current].isActive = false
        cardRefs[selectedCardIndex.current].setNativeProps({ style: styles.ThemeBorderBlack })
      }
      cardsItemsList[newCardIndex].isActive = true
      cardRefs[newCardIndex].setNativeProps({ style: styles.ThemeBorderBlue })

      selectedCardIndex.current = newCardIndex
    }
  }).current

  const setSelectedCardsBack = useRef((newCardBackIndex) => {
    if (newCardBackIndex < 0) newCardBackIndex = 0
    if (selectedCardBackIndex.current !== newCardBackIndex) {
      if (selectedCardBackIndex.current > -1) {
        cardBackItemsList[selectedCardBackIndex.current].isActive = false
        cardBackRefs[selectedCardBackIndex.current].setNativeProps({ style: styles.ThemeBorderBlack })
      }
      cardBackItemsList[newCardBackIndex].isActive = true
      cardBackRefs[newCardBackIndex].setNativeProps({ style: styles.ThemeBorderBlue })

      selectedCardBackIndex.current = newCardBackIndex
    }
  }).current

  useImperativeHandle(ref, () => ({
    show: themeModalRef.current.show,
    hide: themeModalRef.current.hide
  }))

  const getValue = async () => {
    const resultTheme = await Storage.load('themeItemsList', true)
    setSelectedTheme(resultTheme ? resultTheme.findIndex(theme => theme.isActive) : 0)

    const resultCard = await Storage.load('cardsItemsList', true)
    setSelectedCards(resultCard ? resultCard.findIndex(card => card.isActive) : 0)

    const resultCardBack = await Storage.load('cardBackItemsList', true)
    setSelectedCardsBack(resultCardBack ? resultCardBack.findIndex(cardBack => cardBack.isActive) : 0)
  }

  const applyTheme = async () => {
    await Storage.save('themeItemsList', themeItemsList, true)
    await Storage.save('cardsItemsList', cardsItemsList, true)
    await Storage.save('cardBackItemsList', cardBackItemsList, true)
    store.PokerModals.showThemeSettings &&
    store.PokerModals.setShowThemeSettings(false)
  }

  const resetThemes = async () => {
    await Storage.remove('themeItemsList', true)
    await Storage.remove('cardsItemsList', true)
    await Storage.remove('cardBackItemsList', true)

    setSelectedTheme(0)
    setSelectedCards(0)
    setSelectedCardsBack(0)
  }

  useEffect(() => {
    getValue().catch(error => console.error(error))
  }, [])

  const renderTheme = () => {
    return themeItemsList.map((item, index) => {
      return (
        <TouchableOpacity
          ref={ref => { themeRefs[index] = ref }}
          onPress={() => setSelectedTheme(index)}
          key={'tab' + index}
          style={[styles.Themes, item.isActive ? styles.ThemeBorderBlue : styles.ThemeBorderBlack]}
          activeOpacity={1}
        >
          <View style={styles.ThemesSmallImageContainer}>
            <Image style={styles.SmallTableImg} source={smallTable} />
          </View>
          <View style={styles.ThemesItems}>
            <Text style={styles.ThemesLabel}>{item.name}</Text>
          </View>
        </TouchableOpacity>
      )
    })
  }

  const renderCards = () => {
    return cardsItemsList.map((item, index) => {
      return (
        <TouchableOpacity
          ref={ref => { cardRefs[index] = ref }}
          onPress={() => setSelectedCards(index)}
          key={'tab' + item.name}
          style={[styles.Themes, item.isActive ? styles.ThemeBorderBlue : styles.ThemeBorderBlack]}
          activeOpacity={1}
        >
          <View style={styles.ThemesSmallImageContainer}>
            <Image style={styles.SmallTableImg} source={cardImageSources[index]} />
          </View>
          <View style={styles.ThemesItems}>
            <Text style={styles.ThemesLabel}>{item.name}</Text>
          </View>
        </TouchableOpacity>
      )
    })
  }

  const renderCardBack = () => {
    return cardBackItemsList.map((item, index) => {
      return (
        <TouchableOpacity
          ref={ref => { cardBackRefs[index] = ref }}
          onPress={() => setSelectedCardsBack(index)}
          key={'tab' + index}
          style={[styles.Themes, styles.ThemeBorderBlack]}
          activeOpacity={1}
        >
          <View style={styles.ThemesSmallImageContainer}>
            <Image style={styles.SmallTableImg} source={smallTable} />
          </View>
          <View style={styles.ThemesItems}>
            <Text style={styles.ThemesLabel}>{item.name}</Text>
          </View>
        </TouchableOpacity>
      )
    })
  }

  const renderFooter = () => (
    <View style={styles.Footer}>
      <TouchableOpacity style={[styles.ButtonContainer, styles.ButtonOrange]} onPress={resetThemes}>
        <Text style={styles.ButtonText}>Reset</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.ButtonContainer, styles.ButtonGreen]} onPress={applyTheme}>
        <Text style={styles.ButtonText}>Apply</Text>
      </TouchableOpacity>
    </View>
  )

  const updateTabActiveItems = newIndex => {
    if (newIndex !== selectedTabIndex.current) {
      if (selectedTabIndex.current > -1) {
        tabItemsList[selectedTabIndex.current].isActive = false
        tabRefs[selectedTabIndex.current].setNativeProps({ opacity: 0, pointerEvents: 'none' })
        bottomBarRefs[selectedTabIndex.current].setNativeProps({ opacity: 0 })
      }
      tabItemsList[newIndex].isActive = true
      tabRefs[newIndex].setNativeProps({ opacity: 1, pointerEvents: 'auto' })
      bottomBarRefs[newIndex].setNativeProps({ opacity: 1 })
      selectedTabIndex.current = newIndex
    }
  }

  const renderTabsData = () => {

    return (
      <View style={styles.TabComponentContainer}>
        <View ref ={ref => { tabRefs[0] = ref }} style={styles.TabComponent}>{renderTheme()}</View>
        <View ref ={ref => { tabRefs[1] = ref }} style={styles.TabComponent}>{renderCards()}</View>
        <View ref ={ref => { tabRefs[2] = ref }} style={styles.TabComponent}>{renderCardBack()}</View>
      </View>
    )
  }
  const hideModal = useRef(() => {
    store.PokerModals.setShowThemeSettings(false)
  }).current

  useEffect(() => {
    updateTabActiveItems(0)
    return () => {}
  }, [])
  return (
    <SwipeModal
      ref={themeModalRef }
      onBackdropPress={hideModal}
      onModalHide={hideModal}
      showHeader={false}
      animationOffset={-300}
      containerStyle={styles.Modal}
      tag={'PokerModalTheme'}
    >
      {console.log('PokerModalTheme Render')}
      <View style={styles.Container}>
        <View style={styles.Header}>
          <View style={styles.Nodge} />
          <Text style={styles.Title}>Table Themes</Text>
        </View>
        <View style={styles.ContentContainer}>
          <View style={styles.TableView}>
            <Image source={smallTable1} />
            <View style={styles.CardView}>
              <Image source={spade14} />
              <Image source={club4small} />
              <Image source={spade14} />
              <Image source={club4small} />
              <Image source={spade14} />
            </View>
          </View>
          <View style={styles.TabContainer}>
            {tabItemsList.map((item, index) => (
              <TouchableOpacity
                key={'tab' + index}
                style={styles.Tabs}
                activeOpacity={1}
                onPress={() => updateTabActiveItems(index)}
              >
                <Text style={styles.TabItems}>{item.name}</Text>
                <View ref={ref => { bottomBarRefs[index] = ref }} style={styles.BlueBarView} />
              </TouchableOpacity>
            ))}
          </View>
          <View style={styles.ThemesContainer}>{renderTabsData()}</View>
        </View>
        <View style={styles.Bottom}>{renderFooter()}</View>
      </View>
    </SwipeModal>
  )
}))
