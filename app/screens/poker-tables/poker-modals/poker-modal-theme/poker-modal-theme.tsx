import React, { forwardRef, useCallback, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { View } from 'react-native'
import { ScrollView } from 'react-native-gesture-handler'

import { CustomImage, CustomPressable, CustomText, IconCard, SwipeModal } from '@components'
import { useStores } from '@models'
import { delay, images, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { translate } from '@translate'

import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'
import { styles } from './poker-modal-theme.styles'
import { ModalAnimation, ModalType } from '@baazi-games/rn-components-swipe-modal'
import { CardType, DeckType } from '@assets'

enum TAB_ITEMS {
  THEMES = 'Themes',
  CARDS ='Cards',
  CARD_BACK = 'Card Back',
  NONE = 'none'
}

interface ICardTheme {
  key: DeckType
  name: string
  isActive: boolean
  card: CardType
}

const cardsThemeData: ICardTheme[] = [
  { key: 'classic', name: 'Classic', isActive: false, card: 'KD' },
  { key: 'fullColor', name: 'Minimal', isActive: false, card: 'KD' },
  { key: 'fourColor', name: '4 Color', isActive: false, card: 'KD' },
  { key: 'bigFoot', name: 'Full Color', isActive: false, card: 'KD' },
]

const cardBackThemeData: ICardTheme[] = [
  { key: 'classic', name: 'Classic', isActive: false, card: 'CB' },
  { key: 'fullColor', name: 'Yellow', isActive: false, card: 'CB' },
  { key: 'fourColor', name: 'Retro', isActive: false, card: 'CB' },
  { key: 'bigFoot', name: 'Black', isActive: false, card: 'CB' },
]

export interface ThemeConfigData {
  themeEnabled: boolean
  cardEnabled: boolean
  cardBackEnabled: boolean
  customPreviewImageSource?: any
  isOFC?: boolean
}

interface ThemeData extends ThemeConfigData {
  selectedTab: TAB_ITEMS
  selectedTheme: number
  selectedCards: number
  selectedCardBack: number
}

interface PokerModalThemeRef {
  show: (themeConfig: ThemeConfigData) => void
  hide: () => void
}

interface PokerModalThemeProps {
  componentsRef: SharedComponentsRef
  ref: PokerModalThemeRef
}

const InitialThemeModalData: ThemeData = {
  selectedTab: TAB_ITEMS.NONE,
  selectedTheme: 0,
  selectedCards: 0,
  selectedCardBack: 0,
  themeEnabled: false,
  cardEnabled: false,
  cardBackEnabled: false,
  customPreviewImageSource: null,
  isOFC: false,
}

export const PokerModalTheme = forwardRef((props: PokerModalThemeProps, ref) => {
  const store = useStores()

  const themeTabItems = store.AppAssetsConfigStore.themeTabItems

  const tableThemeData = themeTabItems.map((themeDeskItem, index) => {
    return { ...themeDeskItem, imageSource: images[`image_table_preview_${index + 1}`] }
  })

  const [themeModalData, setThemeModalData] = useState<ThemeData>(InitialThemeModalData)
  const themeModalRef = useRef(null)

  const setSelectedTab = useCallback((selectedTab: TAB_ITEMS) => {
    setThemeModalData({ ...themeModalData, selectedTab })
  }, [themeModalData])

  const setSelectedTheme = useCallback((selectedTheme: number) => {
    setThemeModalData({ ...themeModalData, selectedTheme })
  }, [themeModalData])

  const setSelectedCards = useCallback((selectedCards: number) => {
    setThemeModalData({ ...themeModalData, selectedCards })
  }, [themeModalData])

  const setSelectedCardsBack = useCallback((selectedCardBack: number) => {
    setThemeModalData({ ...themeModalData, selectedCardBack })
  }, [themeModalData])

  const applyTheme = useCallback(() => {
    const selectedThemeName = tableThemeData[themeModalData.selectedTheme].name
    const selectedThemeKey = tableThemeData[themeModalData.selectedTheme].key

    const selectedCardsName = cardsThemeData[themeModalData.selectedCards].name
    const selectedCardsKey = cardsThemeData[themeModalData.selectedCards].key

    const selectedCardBackName = cardBackThemeData[themeModalData.selectedCardBack].name
    const selectedCardBackKey = cardBackThemeData[themeModalData.selectedCardBack].key

    trackCustomEventFirebase(TRACK_EVENTS.GAME_THEME_APPLIED, store.AuthStore,
      {
        tableThemeName: selectedThemeName,
        cardFrontThemeName: selectedCardsName,
        cardBackThemeName: selectedCardBackName
      }
    )

    if (themeModalData.isOFC) {
      store.PokerTables.setOfcThemeSettings(selectedThemeKey, selectedCardsKey, selectedCardBackKey)
    } else {
      store.PokerTables.setThemeSettings(selectedThemeKey, selectedCardsKey, selectedCardBackKey)
    }
    themeModalRef.current?.hide()
  }, [themeModalData])

  const resetThemes = useCallback(() => {

    let selectedCards = 0
    let selectedCardBack = 0
    const selectedTheme = 0

    if (themeModalData.isOFC) {
      selectedCards = 2
      selectedCardBack = 1
      store.PokerTables.setOfcThemeSettings(
        tableThemeData[0].key,
        cardsThemeData[selectedCards].key,
        cardBackThemeData[selectedCardBack].key
      )
    } else {
      store.PokerTables.setThemeSettings(
        tableThemeData[selectedTheme].key,
        cardsThemeData[selectedCards].key,
        cardBackThemeData[selectedCardBack].key
      )
    }

    setThemeModalData({ ...themeModalData, selectedTheme, selectedCards, selectedCardBack })
  }, [themeModalData])

  const TableThemes = useMemo(() => {
    return (
      <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
        {
          tableThemeData.map((item, index) => {
            const isActive = index === themeModalData.selectedTheme
            return (
              <CustomPressable
                useRn={true}
                key={'table-theme-' + item.key}
                onPress={() => setSelectedTheme(index)}
                style={[styles.Themes, isActive ? styles.ThemeBorderBlue : styles.ThemeBorderBlack]}
              >
                <CustomImage style={styles.SmallTableImg} source={item.imageSource} contentFit={'contain'}/>
                <CustomText style={styles.ThemesLabel}>{item.name}</CustomText>
              </CustomPressable>
            )
          })
        }
        </ScrollView>
    )
  }, [themeModalData])

  const CardsFace = useMemo(() => {
    return (
      <>
        {
          cardsThemeData.map((item, index) => {
            const isActive = index === themeModalData.selectedCards
            return (
              <CustomPressable
                useRn={true}
                onPress={() => { setSelectedCards(index) }}
                key={'card-theme-' + item.key}
                style={[styles.Themes, isActive ? styles.ThemeBorderBlue : styles.ThemeBorderBlack]}
              >
                <View style={styles.ThemesSmallImageContainer}>
                  <IconCard cardType={item.card} deckType={item.key} style={styles.SmallCardImg} contentFit={'contain'}/>
                </View>
                <CustomText style={styles.ThemesLabel}>{item.name}</CustomText>
              </CustomPressable>
            )
          })
        }
      </>
    )
  }, [themeModalData])

  const CardsBack = useMemo(() => {
    return (
      <>
        {
          cardBackThemeData.map((item, index) => {
            const isActive = index === themeModalData.selectedCardBack
            return (
              <CustomPressable
                useRn={true}
                onPress={() => setSelectedCardsBack(index)}
                key={'tab' + index}
                style={[styles.Themes, isActive ? styles.ThemeBorderBlue : styles.ThemeBorderBlack]}
              >
                <View style={styles.ThemesSmallImageContainer}>
                  <IconCard deckType={item.key} style={styles.SmallCardImg} contentFit={'contain'}/>
                </View>
                <CustomText style={styles.ThemesLabel}>{item.name}</CustomText>
              </CustomPressable>
            )
          })
        }
      </>
    )
  }, [themeModalData])

  const Footer = useMemo(() => {
    const isDisabled =
      (themeModalData.selectedTab === TAB_ITEMS.THEMES && !themeModalData.themeEnabled) ||
      (themeModalData.selectedTab === TAB_ITEMS.CARDS && !themeModalData.cardEnabled) ||
      (themeModalData.selectedTab === TAB_ITEMS.CARD_BACK && !themeModalData.cardBackEnabled)

    return (
      <View style={styles.Bottom}>
        {
          isDisabled
            ? <View style={styles.FooterText}>
                <CustomText style={styles.DisableText}>{translate('tableTourneyMessages.tourneyThemeDisabled')}</CustomText>
              </View>
            : <View style={styles.FooterButton}>
                <CustomPressable useRn={true} style={[styles.ButtonContainer, styles.ButtonRed]} onPress={resetThemes}>
                  <CustomText style={styles.ButtonText}>Reset</CustomText>
                </CustomPressable>
                <CustomPressable useRn={true} style={[styles.ButtonContainer, styles.ButtonGreen]} onPress={applyTheme}>
                  <CustomText style={styles.ButtonText}>Apply</CustomText>
                </CustomPressable>
              </View>
        }
      </View>
    )
  }, [themeModalData])

  const ThemePreview = useMemo(() => {
    let imageSource
    if (themeModalData.customPreviewImageSource) {
      imageSource = themeModalData.customPreviewImageSource
    } else {
      imageSource = tableThemeData[themeModalData.selectedTheme].imageSource
    }
    return (
      <View style={styles.TableView}>
        <CustomImage style={styles.ThemeImage} source={imageSource} contentFit={'cover'}/>
        <View style={styles.CardView}>
          <IconCard cardType={'KD'} deckType={cardsThemeData[themeModalData.selectedCards].key} style={styles.CardPreviewImage} contentFit={'cover'}/>
          <IconCard deckType={cardsThemeData[themeModalData.selectedCardBack].key} style={styles.CardPreviewImage}/>
        </View>
      </View>
    )
  }, [themeModalData])

  const ThemeTabs = useMemo(() => {
    const tabs = []
    if (themeModalData.themeEnabled) tabs.push(TAB_ITEMS.THEMES)
    if (themeModalData.cardEnabled) tabs.push(TAB_ITEMS.CARDS)
    if (themeModalData.cardBackEnabled) tabs.push(TAB_ITEMS.CARD_BACK)
    if (!tabs.length) return null
    return (
      <>
        <View style={styles.TabContainer}>
          {tabs.map((item) => (
            <CustomPressable useRn={true} key={`theme-tab-${item}`} style={styles.Tabs} onPress={() => setSelectedTab(item)}>
              <CustomText style={styles.TabItems}>{item}</CustomText>
              {item === themeModalData.selectedTab ? <View style={styles.BlueBarView} /> : null}
            </CustomPressable>
          ))}
        </View>
      </>
    )
  }, [themeModalData])

  const TabContent = useMemo(() => {
    let ContentComponent
    switch (themeModalData.selectedTab) {
      case TAB_ITEMS.THEMES:
        ContentComponent = TableThemes
        break
      case TAB_ITEMS.CARDS:
        ContentComponent = CardsFace
        break
      case TAB_ITEMS.CARD_BACK:
        ContentComponent = CardsBack
        break
      default:
        ContentComponent = TableThemes
    }

    return (
      <View style={styles.TabComponentContainer}>
        <View style={styles.TabComponent}>
          {ContentComponent}
        </View>
      </View>
    )
  }, [themeModalData])

  const show = useRef((configData: ThemeConfigData) => {
    let selectedTheme = 0
    let selectedCardBack = 0
    let selectedCards = 0

    const { currentTheme, ofcTheme } = store.PokerTables.pokerTableSettings
    if (currentTheme) {
      const { backgroundType, frontCardType, backCardType } = configData.isOFC ? ofcTheme : currentTheme
      selectedTheme = tableThemeData.findIndex((item) => item.key === backgroundType) || 0
      selectedCards = cardsThemeData.findIndex((item) => item.key === frontCardType) || 0
      selectedCardBack = cardBackThemeData.findIndex((item) => item.key === (configData.isOFC ? 'fullColor' : backCardType)) || 0
    }

    setThemeModalData({
      selectedTab: configData.themeEnabled ? TAB_ITEMS.THEMES : TAB_ITEMS.CARDS,
      selectedTheme,
      selectedCards,
      selectedCardBack,
      customPreviewImageSource: configData.customPreviewImageSource || null,
      ...configData
    })
  }).current

  const hide = useRef(() => {
    themeModalRef.current?.hide()
  }).current

  const onModalHide = useRef(async () => {
    await delay(500)
    setThemeModalData(InitialThemeModalData)
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  if (themeModalData.selectedTab === TAB_ITEMS.NONE) {
    return null
  }

  return (
    <SwipeModal
      isVisible={true}
      ref={themeModalRef}
      onBackdropPress={hide}
      onModalHide={onModalHide}
      showHeader={false}
      modalStyle={styles.ModalStyle}
      containerStyle={styles.Modal}
      modalType={ModalType.REANIMATED}
      inOutAnimation={ModalAnimation.SLIDE}
      animationOffset={-150}
      tag={'PokerModalTheme'}
    >
      <View style={styles.Container}>
        <View style={styles.Header}>
          <View style={styles.Nudge} />
          <CustomText style={styles.Title}>Table Themes</CustomText>
        </View>
        {ThemePreview}
        {ThemeTabs}
        {TabContent}
        {Footer}
      </View>
    </SwipeModal>
  )
})
