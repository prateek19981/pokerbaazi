import React, { forwardRef, JSX, Ref, useCallback, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { Image, ImageSourcePropType } from 'react-native'
import { ScrollView } from 'react-native-gesture-handler'

import {
  AICMemberTag,
  AICTagTypes,
  CustomFastText,
  CustomImage,
  CustomImageSource,
  CustomPressable,
  CustomText,
  CustomView,
  IconCard,
  SwipeModal
} from '@components'
import { useStores } from '@models'
import { delay, images, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { translate } from '@translate'

import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'
import { styles } from './poker-modal-theme.styles'
import { ModalAnimation, ModalType, SwipeModalRef } from '@baazi-games/rn-components-swipe-modal'
import { CardType, DeckType } from '@assets'

enum TAB_ITEMS {
  THEMES = 'Themes',
  CARD_FRONT ='Card Front',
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
  { key: 'bigFoot', name: 'Full Color', isActive: false, card: 'KD' }
]

const cardBackThemeData: ICardTheme[] = [
  { key: 'classic', name: 'Classic', isActive: false, card: 'CB' },
  { key: 'fullColor', name: 'Yellow', isActive: false, card: 'CB' },
  { key: 'fourColor', name: 'Retro', isActive: false, card: 'CB' },
  { key: 'bigFoot', name: 'Black', isActive: false, card: 'CB' }
]

export interface ThemeConfigData {
  themeEnabled: boolean
  cardEnabled: boolean
  cardBackEnabled: boolean
  customPreviewImageSource?: CustomImageSource | null
  isOFC?: boolean
}

interface ThemeData extends ThemeConfigData {
  selectedTab: TAB_ITEMS
  selectedTheme: number
  selectedCards: number
  selectedCardBack: number
}

export interface PokerModalThemeRef {
  show: (themeConfig: ThemeConfigData) => void
  hide: () => void
}

interface PokerModalThemeProps {
  componentsRef: SharedComponentsRef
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
  isOFC: false
}

export const PokerModalTheme = forwardRef((_props: PokerModalThemeProps, ref: Ref<PokerModalThemeRef>) => {
  const store = useStores()

  const themeTabItems = store.AppAssetsConfigStore.themeTabItems

  const tableThemeData = themeTabItems.map((themeDeskItem, index) => ({ ...themeDeskItem, imageSource: images[`image_table_preview_${index + 1}`] }))

  const [themeModalData, setThemeModalData] = useState<ThemeData>(InitialThemeModalData)
  const themeModalRef = useRef<SwipeModalRef>(null)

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
  // eslint-disable-next-line react-hooks/exhaustive-deps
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
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [themeModalData])

  const TableThemes = useMemo(() => (
    <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
      {
        tableThemeData.map((item, index) => {
          const isActive = index === themeModalData.selectedTheme
          const isFirst = index === 0
          const isLast = index === tableThemeData.length - 1
          // TODO: [Manish] the logic to be added at the time of BE integration - Phase 2
          const isPremiumTheme = false // !(index % 2)
          const isAICMember = store.AICStore.aicMemberData.aicActiveMember
          const isBasicMember = isPremiumTheme && !isAICMember
          return (
            <CustomPressable
              useRn={true}
              key={'table-theme-' + item.key}
              disabled={isBasicMember}
              onPress={() => setSelectedTheme(index)}
              style={[
                styles.Themes,
                isActive && styles.ThemeBorderBlue,
                isFirst && styles.FirstThemeItem,
                isLast && styles.LastThemeItem
              ]}
            >
              <CustomImage style={[styles.SmallTableImg, isPremiumTheme && !isAICMember && styles.DisabledSmallTableImg]} source={item.imageSource} contentFit={'contain'}/>
              <CustomView style={styles.ThemesLabelContainer}>
                <CustomFastText style={[styles.ThemesLabel, isActive && styles.ThemesActiveLabel]}>{item.name}</CustomFastText>
              </CustomView>
              {isPremiumTheme && <AICMemberTag isAICMember={isAICMember} type={AICTagTypes.Theme} />}
            </CustomPressable>
          )
        })
      }
    </ScrollView>
  // eslint-disable-next-line react-hooks/exhaustive-deps
  ), [themeModalData])

  const CardsFace = useMemo(() => (
    <CustomView style={styles.CardsContainer}>
      {
        cardsThemeData.map((item, index) => {
          const isActive = index === themeModalData.selectedCards
          return (
            <CustomPressable
              useRn={true}
              onPress={() => { setSelectedCards(index) }}
              key={'card-theme-' + item.key}
              style={[styles.Cards, isActive && styles.ThemeBorderBlue]}
            >
              <IconCard cardType={item.card} deckType={item.key} style={[styles.CardIcon, styles.CardIconFront]} contentFit={'contain'}/>
              <CustomText style={[styles.ThemesLabel, isActive && styles.ThemesActiveLabel]}>{item.name}</CustomText>
            </CustomPressable>
          )
        })
      }
    </CustomView>
  // eslint-disable-next-line react-hooks/exhaustive-deps
  ), [themeModalData])

  const CardsBack = useMemo(() => (
    <CustomView style={styles.CardsContainer}>
      {
        cardBackThemeData.map((item, index) => {
          const isActive = index === themeModalData.selectedCardBack
          return (
            <CustomPressable
              useRn={true}
              onPress={() => setSelectedCardsBack(index)}
              key={'tab' + index}
              style={[styles.Cards, isActive && styles.ThemeBorderBlue]}
            >
              <IconCard deckType={item.key} style={styles.CardIcon} contentFit={'contain'}/>
              <CustomText style={[styles.ThemesLabel, isActive && styles.ThemesActiveLabel]}>{item.name}</CustomText>
            </CustomPressable>
          )
        })
      }
    </CustomView>
  // eslint-disable-next-line react-hooks/exhaustive-deps
  ), [themeModalData])

  const Footer = useMemo(() => {
    const isDisabled =
      (themeModalData.selectedTab === TAB_ITEMS.THEMES && !themeModalData.themeEnabled) ||
      (themeModalData.selectedTab === TAB_ITEMS.CARD_FRONT && !themeModalData.cardEnabled) ||
      (themeModalData.selectedTab === TAB_ITEMS.CARD_BACK && !themeModalData.cardBackEnabled)

    return (
      <CustomView style={styles.Bottom}>
        {
          isDisabled
            ? <CustomView style={styles.FooterText}>
              <CustomFastText style={styles.DisableText}>{translate('tableTourneyMessages.tourneyThemeDisabled')}</CustomFastText>
            </CustomView>
            : <CustomView style={styles.FooterButton}>
              <CustomPressable useRn={true} style={[styles.ButtonContainer, styles.ButtonRed]} onPress={resetThemes}>
                <CustomFastText style={styles.ButtonText}>Reset</CustomFastText>
              </CustomPressable>
              <CustomPressable useRn={true} style={[styles.ButtonContainer, styles.ButtonGreen]} onPress={applyTheme}>
                <CustomFastText style={styles.ButtonText}>Apply</CustomFastText>
              </CustomPressable>
            </CustomView>
        }
      </CustomView>
    )
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [themeModalData])

  const ThemePreview = useMemo(() => {
    let imageSource: ImageSourcePropType
    if (themeModalData.customPreviewImageSource) {
      imageSource = themeModalData.customPreviewImageSource as ImageSourcePropType
    } else {
      imageSource = tableThemeData[themeModalData.selectedTheme].imageSource
    }

    const isFrontCard = themeModalData.selectedTab === TAB_ITEMS.CARD_FRONT
    const isBackCard = themeModalData.selectedTab === TAB_ITEMS.CARD_BACK

    return (
      <CustomView style={styles.TableView}>
        <Image style={styles.ThemeImage} source={imageSource} />
        {isFrontCard || isBackCard
          ? (
            <CustomView style={styles.CardView}>
              {isFrontCard
                ? (
                  <IconCard cardType={'KD'} deckType={cardsThemeData[themeModalData.selectedCards].key} style={styles.CardPreviewImage} contentFit={'cover'} />
                )
                : null}
              {isBackCard
                ? (
                  <IconCard deckType={cardsThemeData[themeModalData.selectedCardBack].key} style={styles.CardPreviewImage} />
                )
                : null}
            </CustomView>
          )
          : null}
      </CustomView>
    )
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [themeModalData])

  const ThemeTabs = useMemo(() => {
    const tabs: TAB_ITEMS[] = []
    if (themeModalData.themeEnabled) tabs.push(TAB_ITEMS.THEMES)
    if (themeModalData.cardEnabled) tabs.push(TAB_ITEMS.CARD_FRONT)
    if (themeModalData.cardBackEnabled) tabs.push(TAB_ITEMS.CARD_BACK)
    if (!tabs.length) return null

    return (
      <CustomView style={styles.TabContainer}>
        {tabs.map((item) => (
          <CustomPressable useRn={true} key={`theme-tab-${item}`} style={styles.Tabs} onPress={() => setSelectedTab(item)}>
            <CustomText style={[styles.TabText, item === themeModalData.selectedTab && styles.SelectedTabText]}>{item}</CustomText>
            {item === themeModalData.selectedTab ? <CustomView style={styles.BlueBarView} /> : null}
          </CustomPressable>
        ))}
        <CustomView style={styles.BlackBarView} />
      </CustomView>
    )
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [themeModalData])

  const TabContent = useMemo(() => {
    let ContentComponent: JSX.Element
    switch (themeModalData.selectedTab) {
      case TAB_ITEMS.THEMES:
        ContentComponent = TableThemes
        break
      case TAB_ITEMS.CARD_FRONT:
        ContentComponent = CardsFace
        break
      case TAB_ITEMS.CARD_BACK:
        ContentComponent = CardsBack
        break
      default:
        ContentComponent = TableThemes
    }

    return (
      <CustomView style={styles.TabComponentContainer}>
        {ContentComponent}
      </CustomView>
    )
  // eslint-disable-next-line react-hooks/exhaustive-deps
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
      selectedTab: configData.themeEnabled ? TAB_ITEMS.THEMES : TAB_ITEMS.CARD_FRONT,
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
      <CustomView style={styles.Container}>
        <CustomView style={styles.Header}>
          <CustomText style={styles.Title}>Table Themes</CustomText>
        </CustomView>
        {ThemePreview}
        {ThemeTabs}
        {TabContent}
        {Footer}
      </CustomView>
    </SwipeModal>
  )
})

PokerModalTheme.displayName = 'PokerModalTheme'
