import React, { forwardRef, MutableRefObject, useEffect, useImperativeHandle, useRef } from 'react'
import { Text, View } from 'react-native'
import { ScrollView } from 'react-native-gesture-handler'

import { CustomImage, CustomImageRef, CustomTouchableOpacity, IconCard, SwipeModal } from '@components'
import { useStores } from '@models'
import { images, TRACK_EVENTS, trackCustomEvent } from '@utils'
import { translate } from '@translate'

import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'
import { styles } from './poker-modal-theme.styles'
import { cashTableThemeNames } from '../../../../models/app-assets-config/table-themes-assets-config'
import { Logger } from '@baazi-games/rn-services-logger'

const tabPreviews = {
  classic: images['image_table_preview_1'],
  modern: images['image_table_preview_2'],
  futuristic: images['image_table_preview_3'],
  retro: images['image_table_preview_4'],
  theme5: images['image_table_preview_5'],
  theme6: images['image_table_preview_6'],
}

const tabThumbs = {
  classic: images['image_table_thumb_1'],
  modern: images['image_table_thumb_2'],
  futuristic: images['image_table_thumb_3'],
  retro: images['image_table_thumb_4'],
  theme5: images['image_table_thumb_5'],
  theme6: images['image_table_thumb_6'],
}

const tabItems = [
  { name: 'Themes', isActive: true },
  { name: 'Cards', isActive: false },
  { name: 'Card Back', isActive: false },
]

const cardsTabItems = [
  { key: 'classic', name: 'Classic', isActive: false, card: 'KD' },
  { key: 'fullColor', name: 'Minimal', isActive: false, card: 'KD' },
  { key: 'fourColor', name: '4 Color', isActive: false, card: 'KD' },
  { key: 'bigFoot', name: 'Full Color', isActive: false, card: 'KD' },
]

const cardBackTabItems = [
  { key: 'classic', name: 'Classic', isActive: false, card: 'CB' },
  { key: 'fullColor', name: 'Green', isActive: false, card: 'CB' },
  { key: 'fourColor', name: 'Retro', isActive: false, card: 'CB' },
  { key: 'bigFoot', name: 'Black', isActive: false, card: 'CB' },
]

interface PokerModalThemeRef {
  show: (themeConfig) => void
  hide: () => void
}

interface PokerModalThemeProps {
  componentsRef: SharedComponentsRef
  ref:PokerModalThemeRef
}

export const PokerModalTheme = forwardRef((props: PokerModalThemeProps, ref) => {
  const store = useStores()

  Logger.info('cashTableThemeNames', store.AppAssetsConfigStore.cashTableThemeNames)

  const themeTabItems = [
    { key: 'classic', name: store.AppAssetsConfigStore.cashTableThemeNames?.theme1 || 'Classic', isActive: false },
    { key: 'modern', name: store.AppAssetsConfigStore.cashTableThemeNames?.theme2 || 'Vegas', isActive: false },
    { key: 'futuristic', name: store.AppAssetsConfigStore.cashTableThemeNames?.theme3 || 'Arena', isActive: false },
    { key: 'retro', name: store.AppAssetsConfigStore.cashTableThemeNames?.theme4 || 'Modern', isActive: false },
    { key: 'theme5', name: store.AppAssetsConfigStore.cashTableThemeNames?.theme5 || 'Space', isActive: false },
    { key: 'theme6', name: store.AppAssetsConfigStore.cashTableThemeNames?.theme6 || 'Zen Mode', isActive: false },
  ]

  const themeModalRef = useRef(null)
  const tabRefs = useRef([]).current
  const bottomBarRefs = useRef([]).current
  const deskRefs = useRef([]).current
  const cardRefs = useRef([]).current
  const cardBackRefs = useRef([]).current
  const currentDeskRef = useRef<CustomImageRef>(null)
  const currentCardTheme = useRef(null)
  const currentCardBackTheme = useRef(null)
  const themeConfig = useRef({ themeEnabled: true, cardEnabled: true, cardBackEnabled: true })
  const footerButtonRef = useRef(null)
  const footerTextRef = useRef(null)

  const tabItemsList = useRef(tabItems).current
  const themeItemsList = useRef(themeTabItems).current
  const cardsItemsList = useRef(cardsTabItems).current
  const cardBackItemsList = useRef(cardBackTabItems).current

  const selectedTabIndex = useRef(-1)
  const selectedThemeIndex = useRef(-1)
  const selectedCardIndex = useRef(-1)
  const selectedCardBackIndex = useRef(-1)

  const setThemeImage = useRef((ref: MutableRefObject<CustomImageRef>, themeList, themeIndex: number) => {
    if (!ref.current) return

    ref.current.setNativeProps({ source: tabPreviews[themeList[themeIndex].key] })

  }).current

  const setSelectedTheme = useRef((newThemeIndex: number) => {
    if (newThemeIndex < 0) newThemeIndex = 0

    if (selectedThemeIndex.current !== newThemeIndex && themeConfig.current.themeEnabled) {
      if (selectedThemeIndex.current > -1) {
        themeItemsList[selectedThemeIndex.current].isActive = false
        setThemeImage(currentDeskRef, themeItemsList, selectedThemeIndex.current)
        deskRefs[selectedThemeIndex.current].setNativeProps({ style: styles.ThemeBorderBlack })
      }
      setThemeImage(currentDeskRef, themeItemsList, newThemeIndex)

      themeItemsList[newThemeIndex].isActive = true
      deskRefs[newThemeIndex].setNativeProps({ style: styles.ThemeBorderBlue })
      selectedThemeIndex.current = newThemeIndex
    }
  }).current

  const setSelectedCards = useRef((newCardIndex) => {
    if (newCardIndex < 0) newCardIndex = 0
    if (selectedCardIndex.current !== newCardIndex && themeConfig.current.cardEnabled) {
      if (selectedCardIndex.current > -1) {
        cardsItemsList[selectedCardIndex.current].isActive = false
        const cardInfo = cardsItemsList[selectedCardIndex.current]
        currentCardTheme.current.setIcon(cardInfo.card, cardInfo.key)
        cardRefs[selectedCardIndex.current].setNativeProps({ style: styles.ThemeBorderBlack })
      }

      const cardInfo = cardsItemsList[newCardIndex]
      currentCardTheme.current.setIcon(cardInfo.card, cardInfo.key)
      cardsItemsList[newCardIndex].isActive = true

      cardRefs[newCardIndex].setNativeProps({ style: styles.ThemeBorderBlue })

      selectedCardIndex.current = newCardIndex
    }
  }).current

  const setSelectedCardsBack = useRef((newCardBackIndex) => {
    if (newCardBackIndex < 0) newCardBackIndex = 0
    if (selectedCardBackIndex.current !== newCardBackIndex && themeConfig.current.cardBackEnabled) {
      if (selectedCardBackIndex.current > -1) {
        cardBackItemsList[selectedCardBackIndex.current].isActive = false

        const cardInfo = cardBackItemsList[selectedCardBackIndex.current]
        currentCardBackTheme.current.setIcon(cardInfo.card, cardInfo.key)
        cardBackRefs[selectedCardBackIndex.current].setNativeProps({ style: styles.ThemeBorderBlack })
      }

      const cardInfo = cardBackItemsList[newCardBackIndex]
      currentCardBackTheme.current.setIcon(cardInfo.card, cardInfo.key)

      cardBackItemsList[newCardBackIndex].isActive = true
      cardBackRefs[newCardBackIndex].setNativeProps({ style: styles.ThemeBorderBlue })

      selectedCardBackIndex.current = newCardBackIndex
    }
  }).current

  const getValue = () => {
    if (store.PokerTables.pokerTableSettings.currentTheme) {
      const { backgroundType, frontCardType, backCardType } = store.PokerTables.pokerTableSettings.currentTheme
      setSelectedTheme(themeTabItems ? themeTabItems.findIndex(theme => theme.key === backgroundType) : 0)
      setSelectedCards(cardsTabItems ? cardsTabItems.findIndex(card => card.key === frontCardType) : 0)
      setSelectedCardsBack(cardBackTabItems ? cardBackTabItems.findIndex(cardBack => cardBack.key === backCardType) : 0)
    }
  }

  const applyTheme = () => {
    trackCustomEvent(TRACK_EVENTS.GAME_THEME_APPLIED, store.AuthStore,
      {
        tableThemeName: themeItemsList[selectedThemeIndex.current].name,
        cardFrontThemeName: cardsItemsList[selectedCardIndex.current].name,
        cardBackThemeName: cardBackItemsList[selectedCardBackIndex.current].name
      }
    )
    store.PokerTables.setThemeSettings(
      themeItemsList[selectedThemeIndex.current].key,
      cardsItemsList[selectedCardIndex.current].key,
      cardBackItemsList[selectedCardBackIndex.current].key
    )

    themeModalRef.current?.hide()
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

  const TableThemes = () => {
    return (
      <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
        {
          themeItemsList.map((item, index) => {
            return (
              <CustomTouchableOpacity
                key={'tab' + index}
                ref={ref => { deskRefs[index] = ref }}
                onPress={() => setSelectedTheme(index)}
                style={[styles.Themes, item.isActive ? styles.ThemeBorderBlue : styles.ThemeBorderBlack]}
                activeOpacity={1}
              >
                <CustomImage style={styles.SmallTableImg} source={tabThumbs[item.key]} />
                <Text style={styles.ThemesLabel}>{item.name}</Text>
              </CustomTouchableOpacity>
            )
          })
        }
        </ScrollView>
    )
  }

  const CardsFace = () => {
    return (
      <>
        {
          cardsItemsList.map((item, index) => {
            return (
              <CustomTouchableOpacity
                ref={ref => { cardRefs[index] = ref }}
                onPress={() => { setSelectedCards(index) }}
                key={'tab' + item.name}
                style={[styles.Themes, item.isActive ? styles.ThemeBorderBlue : styles.ThemeBorderBlack]}
                activeOpacity={1}
              >
                <View style={styles.ThemesSmallImageContainer}>
                  <IconCard card={item.card} deckType={item.key} style={styles.SmallCardImg}/>
                </View>
                <Text style={styles.ThemesLabel}>{item.name}</Text>
              </CustomTouchableOpacity>
            )
          })
        }
      </>
    )
  }

  const CardsBack = () => {
    return (
      <>
        {
          cardBackItemsList.map((item, index) => {
            return (
              <CustomTouchableOpacity
                ref={ref => { cardBackRefs[index] = ref }}
                onPress={() => setSelectedCardsBack(index)}
                key={'tab' + index}
                style={[styles.Themes, styles.ThemeBorderBlack]}
                activeOpacity={1}
              >
                <View style={styles.ThemesSmallImageContainer}>
                  <IconCard deckType={item.key} style={styles.SmallCardImg}/>
                </View>
                <Text style={styles.ThemesLabel}>{item.name}</Text>
              </CustomTouchableOpacity>
            )
          })
        }
      </>
    )
  }

  const Footer = () => (
    <View style={styles.Bottom}>
      <View ref={footerButtonRef} style={styles.FooterButton}>
        <CustomTouchableOpacity style={[styles.ButtonContainer, styles.ButtonOrange]} onPress={resetThemes}>
          <Text style={styles.ButtonText}>Reset</Text>
        </CustomTouchableOpacity>
        <CustomTouchableOpacity style={[styles.ButtonContainer, styles.ButtonGreen]} onPress={applyTheme}>
          <Text style={styles.ButtonText}>Apply</Text>
        </CustomTouchableOpacity>
      </View>
      <View ref={footerTextRef} style={styles.FooterText}>
        <Text style={styles.DisableText}>{translate('tableTourneyMessages.tourneyThemeDisabled')}</Text>
      </View>
    </View>
  )

  const updateConfig = () => {
    const { themeEnabled = true, cardEnabled = true, cardBackEnabled = true } = themeConfig.current
    footerButtonRef.current && footerButtonRef.current.setNativeProps({ display: 'flex' })
    footerTextRef.current && footerTextRef.current.setNativeProps({ display: 'none' })
    if (
      (!themeEnabled && selectedTabIndex.current === 0) ||
      (!cardEnabled && selectedTabIndex.current === 1) ||
      (!cardBackEnabled && selectedTabIndex.current === 2)
    ) {
      footerButtonRef.current && footerButtonRef.current.setNativeProps({ display: 'none' })
      footerTextRef.current && footerTextRef.current.setNativeProps({ display: 'flex' })
    }
  }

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
      updateConfig()
    }
  }

  const ThemePreview = () => {
    return (
      <View style={styles.TableView}>
        <CustomImage style={styles.ThemeImage} ref={currentDeskRef} source={tabPreviews[themeItemsList[0].key] } resizeMode={'contain'}/>
        <View style={styles.CardView}>
          <IconCard ref={currentCardTheme} style={styles.CardPreviewImage}/>
          <IconCard ref={currentCardBackTheme} style={styles.CardPreviewImage}/>
        </View>
      </View>
    )
  }
  const ThemeTabs = () => {
    return (
      <>
        <View style={styles.TabContainer}>
          {tabItemsList.map((item, index) => (
            <CustomTouchableOpacity
              key={`theme-tab-${index}`}
              style={styles.Tabs}
              activeOpacity={1}
              onPress={() => updateTabActiveItems(index)}
            >
              <Text style={styles.TabItems}>{item.name}</Text>
              <View ref={ref => { bottomBarRefs[index] = ref }} style={styles.BlueBarView} />
            </CustomTouchableOpacity>
          ))}
        </View>
        <View style={styles.TabComponentContainer}>
          <View ref ={ref => { tabRefs[0] = ref }} style={styles.TabComponent}><TableThemes/></View>
          <View ref ={ref => { tabRefs[1] = ref }} style={styles.TabComponent}><CardsFace/></View>
          <View ref ={ref => { tabRefs[2] = ref }} style={styles.TabComponent}><CardsBack/></View>
        </View>
      </>
    )
  }

  useEffect(() => {
    updateTabActiveItems(0)
  }, [])

  const show = (configData) => {
    themeConfig.current = { ...themeConfig.current, ...configData }
    updateConfig()
    themeModalRef.current?.show()
  }

  const hide = () => {
    themeModalRef.current?.hide()
  }

  useImperativeHandle(ref, () => ({ show, hide }))

  return (
    <SwipeModal
      ref={themeModalRef}
      onBackdropPress={hide}
      onModalHide={hide}
      showHeader={false}
      animationOffset={-300}
      modalStyle={styles.ModalStyle}
      containerStyle={styles.Modal}
      tag={'PokerModalTheme'}
      onModalOpening={getValue}
    >
      <View style={styles.Container}>
        <View style={styles.Header}>
          <View style={styles.Nudge} />
          <Text style={styles.Title}>Table Themes</Text>
        </View>
        <ThemePreview/>
        <ThemeTabs/>
        <Footer/>
      </View>
    </SwipeModal>
  )
})
