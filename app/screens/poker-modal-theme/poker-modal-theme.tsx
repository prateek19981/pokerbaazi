import React, { FunctionComponent as Component, useEffect, useRef, useState } from 'react'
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

export const PokerModalTheme: Component = observer(() => {
  const [themeItemsList, setThemeItemsList] = useState(themeTabItems)
  const [cardsItemsList, setCardsItemsList] = useState(cardsTabItems)
  const [cardBackItemsList, setCardBackItemsList] = useState(cardBackTabItems)

  const store = useStores()

  const themeRef = useRef(null)

  const getValue = async () => {
    const resultTheme = await Storage.load('themeItemsList', true)
    if (resultTheme) {
      setThemeItemsList([...resultTheme])
    }
    const resultCard = await Storage.load('cardsItemsList', true)
    if (resultCard) {
      setCardsItemsList([...resultCard])
    }
    const resultCardBack = await Storage.load('cardBackItemsList', true)
    if (resultCardBack) {
      setCardBackItemsList([...resultCardBack])
    }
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

    setThemeItemsList(themeTabItems)
    setCardsItemsList(cardsTabItems)
    setCardBackItemsList(cardBackTabItems)
  }

  useEffect(() => {
    if (store.PokerModals.showThemeSettings) {
      themeRef.current.show()
    } else themeRef.current.hide()
  }, [store.PokerModals.showThemeSettings])

  useEffect(() => {
    getValue().catch(error => console.error(error))
  }, [])

  const updateThemeActiveItems = currIndex => {
    const copyList = [...themeItemsList]
    for (let index = 0; index < copyList.length; index++) {
      if (index === currIndex) {
        copyList[index].isActive = !themeItemsList[index].isActive
      } else {
        copyList[index].isActive = false
      }
    }
    setThemeItemsList(copyList)
  }

  const updateCardActiveItems = currIndex => {
    const copyList = [...cardsItemsList]
    for (let index = 0; index < copyList.length; index++) {
      if (index === currIndex) {
        copyList[index].isActive = !cardsItemsList[index].isActive
      } else {
        copyList[index].isActive = false
      }
    }
    setCardsItemsList(copyList)
  }

  const updateCardBackActiveItems = currIndex => {
    const copyList = [...cardBackItemsList]
    for (let index = 0; index < copyList.length; index++) {
      if (index === currIndex) {
        copyList[index].isActive = !cardBackItemsList[index].isActive
      } else {
        copyList[index].isActive = false
      }
    }
    setCardBackItemsList(copyList)
  }

  const renderTheme = () => {
    return themeItemsList.map((item, index) => {
      return (
        <TouchableOpacity
          onPress={() => updateThemeActiveItems(index)}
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
          onPress={() => updateCardActiveItems(index)}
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
          onPress={() => updateCardBackActiveItems(index)}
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

  const [tabItemsList, setTabActiveItems] = useState([
    { name: 'Themes', isActive: true },
    { name: 'Cards', isActive: false },
    { name: 'Card Back', isActive: false },
  ])
  const [selectedTabIndex, setSelectedTabIndex] = useState(0)
  const updateTabActiveItems = currIndex => {
    const copyList = [...tabItemsList]
    for (let index = 0; index < copyList.length; index++) {
      copyList[index].isActive = index === currIndex
    }
    setTabActiveItems(copyList)
  }

  const renderTabsData = () => {
    const selectedTabIndex = tabItemsList.findIndex(item => item.isActive)
    switch (selectedTabIndex) {
      case 0:
        return renderTheme()
      case 1:
        return renderCards()
      case 2:
        return renderCardBack()
      default:
        return null
    }
  }

  return (
    <SwipeModal
      ref={themeRef}
      onBackdropPress={() => {
        store.PokerModals.setShowThemeSettings(false)
      }}
      onModalHide={() => {
        store.PokerModals.setShowThemeSettings(false)
      }}
      showHeader={false}
      animationOffset={-300}
      containerStyle={styles.Modal}
    >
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
                {item.isActive ? <View style={styles.BlueBarView} /> : null}
              </TouchableOpacity>
            ))}
          </View>
          <View style={styles.ThemesContainer}>{renderTabsData()}</View>
        </View>
        <View style={styles.Bottom}>{renderFooter()}</View>
      </View>
    </SwipeModal>
  )
})
