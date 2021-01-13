import React, { forwardRef, memo, useEffect, useImperativeHandle, useRef } from 'react'
import { Image, Text, TouchableOpacity, View } from 'react-native'
import { styles } from './poker-modal-theme.styles'
import { SwipeModal } from '@components'
import { useStores } from '@models'
import { tableImage, cardBackImages } from '../../components/icon-card/assets/index'
import { Device } from '@utils'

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
  { key: 'classic', name: 'Classic', isActive: false, url: tableImage.TI1 },
  { key: 'modern', name: 'Modern', isActive: false, url: tableImage.TI2 },
  { key: 'futuristic', name: 'Futuristic', isActive: false, url: tableImage.TI3 },
  { key: 'retro', name: 'Retro', isActive: false, url: tableImage.TI4 },
]

const cardsTabItems = [
  { key: 'classic', name: 'Classic', isActive: false, url: sheart13 },
  { key: 'fullColor', name: 'Full Color', isActive: false, url: club4 },
  { key: 'fourColor', name: '4 Color', isActive: false, url: diamond13 },
  { key: 'bigFoot', name: 'Big Foot', isActive: false, url: heart13 },
]

const cardBackTabItems = [
  { key: 'classic', name: 'Classic', isActive: false, url: cardBackImages.CB1 },
  { key: 'fullColor', name: 'Modern', isActive: false, url: cardBackImages.CB2 },
  { key: 'fourColor', name: 'Futuristic', isActive: false, url: cardBackImages.CB3 },
  { key: 'bigFoot', name: 'Retro', isActive: false, url: cardBackImages.CB4 },
]

export const PokerModalThemeComponent = memo(forwardRef((props: {}, ref) => {
  const store = useStores()

  const themeModalRef = useRef(null)
  const tabRefs = useRef([]).current
  const bottomBarRefs = useRef([]).current
  const themeRefs = useRef([]).current
  const cardRefs = useRef([]).current
  const cardBackRefs = useRef([]).current
  const currentTheme = useRef<Image>(null)
  const currentCardTheme = useRef<Image>(null)
  const currentCardBackTheme = useRef<Image>(null)

  const tabItemsList = useRef(tabItems).current
  const themeItemsList = useRef(themeTabItems).current
  const cardsItemsList = useRef(cardsTabItems).current
  const cardBackItemsList = useRef(cardBackTabItems).current

  const selectedTabIndex = useRef(-1)
  const selectedThemeIndex = useRef(-1)
  const selectedCardIndex = useRef(-1)
  const selectedCardBackIndex = useRef(-1)

  const setThemeImage = useRef((ref, themelist, themeIndex) => {
    if (!ref.current) return
    if (Device.isIOS) {
      ref.current.setNativeProps({ source: [Image.resolveAssetSource(themelist[themeIndex].url)] })
    } else {
      ref.current.setNativeProps({ src: [Image.resolveAssetSource(themelist[themeIndex].url)] })
    }
  }).current

  const setSelectedTheme = useRef((newThemeIndex) => {
    if (newThemeIndex < 0) newThemeIndex = 0
    if (selectedThemeIndex.current !== newThemeIndex) {
      if (selectedThemeIndex.current > -1) {
        themeItemsList[selectedThemeIndex.current].isActive = false
        setThemeImage(currentTheme, themeItemsList, selectedThemeIndex.current)
        themeRefs[selectedThemeIndex.current].setNativeProps({ style: styles.ThemeBorderBlack })
      }
      setThemeImage(currentTheme, themeItemsList, newThemeIndex)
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
        setThemeImage(currentCardTheme, cardsItemsList, selectedCardIndex.current)
        cardRefs[selectedCardIndex.current].setNativeProps({ style: styles.ThemeBorderBlack })
      }
      setThemeImage(currentCardTheme, cardsItemsList, newCardIndex)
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
        setThemeImage(currentCardBackTheme, cardBackItemsList, selectedCardBackIndex.current)
        cardBackRefs[selectedCardBackIndex.current].setNativeProps({ style: styles.ThemeBorderBlack })
      }
      setThemeImage(currentCardBackTheme, cardBackItemsList, newCardBackIndex)
      cardBackItemsList[newCardBackIndex].isActive = true
      cardBackRefs[newCardBackIndex].setNativeProps({ style: styles.ThemeBorderBlue })

      selectedCardBackIndex.current = newCardBackIndex
    }
  }).current

  useImperativeHandle(ref, () => ({
    show: themeModalRef.current.show,
    hide: themeModalRef.current.hide
  }))

  const getValue = () => {
    if (store.PokerTables.pokerTableSettings.currentTheme) {
      const { backgroundType, frontCardType, backCardType } = store.PokerTables.pokerTableSettings.currentTheme
      setSelectedTheme(themeTabItems ? themeTabItems.findIndex(theme => theme.key === backgroundType) : 0)
      setSelectedCards(cardsTabItems ? cardsTabItems.findIndex(card => card.key === frontCardType) : 0)
      setSelectedCardsBack(cardBackTabItems ? cardBackTabItems.findIndex(cardBack => cardBack.key === backCardType) : 0)
    }
  }

  const applyTheme = () => {
    store.PokerTables.setThemeSettings(
      themeItemsList[selectedThemeIndex.current].key,
      cardsItemsList[selectedCardIndex.current].key,
      cardBackItemsList[selectedCardBackIndex.current].key
    )

    store.PokerTables.setShowThemeSettings(false)
  }

  const resetThemes = () => {
    store.PokerTables.setThemeSettings(
      themeItemsList[0].key,
      cardsItemsList[0].key,
      cardBackItemsList[0].key
    )

    setSelectedTheme(0)
    setSelectedCards(0)
    setSelectedCardsBack(0)
  }

  useEffect(() => {
    getValue()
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
            <Image style={styles.SmallTableImg} resizeMode='contain' source={item.url} />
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
            <Image style={styles.SmallTableImg} source={item.url} />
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
            <Image style={styles.SmallTableImg} source={item.url} />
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
        tabRefs[selectedTabIndex.current].setNativeProps({ display: 'none' })
        bottomBarRefs[selectedTabIndex.current].setNativeProps({ opacity: 0 })
      }
      tabItemsList[newIndex].isActive = true
      tabRefs[newIndex].setNativeProps({ display: 'flex' })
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
    store.PokerTables.setShowThemeSettings(false)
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
      <View style={styles.Container}>
        <View style={styles.Header}>
          <View style={styles.Nodge} />
          <Text style={styles.Title}>Table Themes</Text>
        </View>
        <View style={styles.ContentContainer}>
          <View style={styles.TableView}>
            <Image style={styles.themeImage} ref={currentTheme} source={tableImage.TI1 } />
            <View style={styles.CardView}>
              <Image style={styles.cardPreviewImage} ref={currentCardTheme} source={spade14} />
              <Image style={styles.cardBackPreviewImage} ref={currentCardBackTheme} source={club4small} />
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
