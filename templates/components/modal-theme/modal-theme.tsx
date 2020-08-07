import React, { FunctionComponent as Component, useState, memo } from 'react'
import { observer } from 'mobx-react-lite'
import {
  Image,
  TextInput,
  TouchableOpacity,
  View,
  ViewStyle,
  Text,
  ImageBackground,
} from 'react-native'
// import { useNavigation } from "@react-navigation/native"
// import { useStores } from "../models"
import { styles } from './modal-theme.styles'
import Modal from 'react-native-modal'
import { colors } from '../../../app/theme'

interface ModalThemeProps {
  visible?: boolean
  toggleModal?: () => void
}

export const ModalTheme: Component<ModalThemeProps> = memo(props => {
    // Pull in one of our MST stores
    // const { someStore, anotherStore } = useStores()
    // OR
    // const rootStore = useStores()

    // Pull in navigation via hook
    // const navigation = useNavigation()

    let themeTabItems
    let tabItems
    let cardsTabItems
    let cardBackTabItems
    let cardImageSources

    const renderTheme = () =>
      themeTabItems.map((item, index) => {
        return (
          <TouchableOpacity
            onPress={() => updateThemeActiveItems(index)}
            key={'tab' + index}
            style={[
              styles.Themes,
              item.isActive ? styles.ThemeBorderBlue : styles.ThemeBorderBlack,
            ]}
            activeOpacity={1}
          >
            <View style={styles.ThemesSmallImageContainer}>
              <Image style={{ alignSelf: 'center' }} source={require('./assets/small_table.png')} />
            </View>
            <View style={styles.ThemesItems}>
              <Text style={styles.ThemesLabel}>{item.name}</Text>
            </View>
          </TouchableOpacity>
        )
      })

    const renderCards = () =>
      cardsTabItems.map((item, index) => {
        return (
          <TouchableOpacity
            onPress={() => updateCardActiveItems(index)}
            key={'tab' + index}
            style={[
              styles.Themes,
              item.isActive ? styles.ThemeBorderBlue : styles.ThemeBorderBlack,
            ]}
            activeOpacity={1}
          >
            <View style={styles.ThemesSmallImageContainer}>
              <Image style={{ alignSelf: 'center' }} source={cardImageSources[index]} />
            </View>
            <View style={styles.ThemesItems}>
              <Text style={styles.ThemesLabel}>{item.name}</Text>
            </View>
          </TouchableOpacity>
        )
      })

    const renderCardBack = () =>
      cardBackTabItems.map((item, index) => {
        return (
          <TouchableOpacity
            onPress={() => updateCardBackActiveItems(index)}
            key={'tab' + index}
            style={[
              styles.Themes,
              item.isActive ? styles.ThemeBorderBlue : styles.ThemeBorderBlack,
            ]}
            activeOpacity={1}
          >
            <View style={styles.ThemesSmallImageContainer}>
              <Image style={{ alignSelf: 'center' }} source={require('./assets/small_table.png')} />
            </View>
            <View style={styles.ThemesItems}>
              <Text style={styles.ThemesLabel}>{item.name}</Text>
            </View>
          </TouchableOpacity>
        )
      })

    tabItems = [
      {
        name: 'Themes',
        isActive: true,
        callee: renderTheme,
      },
      {
        name: 'Cards',
        isActive: false,
        callee: renderCards,
      },
      {
        name: 'Card Back',
        isActive: false,
        callee: renderCardBack,
      },
    ]

    cardImageSources = [
      require('./assets/heart_13.png'),
      require('./assets/club_4.png'),
      require('./assets/diamond_13.png'),
      require('./assets/heart_13.png'),
    ]

    themeTabItems = [
      {
        name: 'Classic',
        isActive: false,
      },
      {
        name: 'Modern',
        isActive: false,
      },
      {
        name: 'Futuristic',
        isActive: false,
      },
      {
        name: 'Retro',
        isActive: false,
      },
    ]

    cardsTabItems = [
      {
        name: 'Classic',
        isActive: false,
      },
      {
        name: 'Full Color',
        isActive: false,
      },
      {
        name: '4 Color',
        isActive: false,
      },
      {
        name: 'Big Foot',
        isActive: false,
      },
    ]
    cardBackTabItems = [
      {
        name: 'Classic',
        isActive: false,
      },
      {
        name: 'Modern',
        isActive: false,
      },
      {
        name: 'Futuristic',
        isActive: false,
      },
      {
        name: 'Retro',
        isActive: false,
      },
    ]

    const [themeItemsList, setThemeActiveItems] = useState(themeTabItems)
    const [cardsItemsList, setCardsActiveItems] = useState(cardsTabItems)
    const [cardBackItemsList, setCardBackActiveItems] = useState(cardBackTabItems)
    const [tabItemsList, setTabActiveItems] = useState(tabItems)

    const updateTabActiveItems = currIndex => {
      const copyList = [...tabItemsList]
      for (let index = 0; index < copyList.length; index++) {
        if (index == currIndex) {
          copyList[index].isActive = true
        } else {
          copyList[index].isActive = false
        }
      }
      setTabActiveItems(copyList)
    }

    const updateThemeActiveItems = currIndex => {
      const copyList = [...themeItemsList]
      for (let index = 0; index < copyList.length; index++) {
        if (index == currIndex) {
          copyList[index].isActive = !themeItemsList[index].isActive
        } else {
          copyList[index].isActive = false
        }
      }
      setThemeActiveItems(copyList)
    }

    const updateCardActiveItems = currIndex => {
      const copyList = [...cardsItemsList]
      for (let index = 0; index < copyList.length; index++) {
        if (index == currIndex) {
          copyList[index].isActive = !cardsItemsList[index].isActive
        } else {
          copyList[index].isActive = false
        }
      }
      setCardsActiveItems(copyList)
    }

    const updateCardBackActiveItems = currIndex => {
      const copyList = [...cardBackItemsList]
      for (let index = 0; index < copyList.length; index++) {
        if (index == currIndex) {
          copyList[index].isActive = !cardBackItemsList[index].isActive
        } else {
          copyList[index].isActive = false
        }
      }
      setCardBackActiveItems(copyList)
    }

    const renderFooter = () => (
      <View style={styles.Footer}>
        <TouchableOpacity style={[styles.ButtonContainer, styles.ButtonOrange]}>
          <Text style={styles.ButtonText}>Reset</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.ButtonContainer, styles.ButtonGreen]}>
          <Text style={styles.ButtonText}>Apply</Text>
        </TouchableOpacity>
      </View>
    )

    // const renderItems = list => {
    //   const tabs = { tab1: null, tab2: null, tab3: null }
    //   for (let index = 0; index < list.length; index++) {
    //     // if (list[index].isActive) {
    //     console.log('Tab Name', list[index].name)
    //     tabs['tab' + index] = list[index].callee()
    //     // }
    //   }
    //   return tabs
    // }

    return (
      <Modal
        backdropColor={colors.palette.black_90}
        useNativeDriver={false}
        isVisible={props.visible}
        backdropOpacity={1}
        backdropTransitionOutTiming={0}
        swipeDirection={['down']}
        // swipeThreshold={100}
        scrollOffset={10}
        propagateSwipe={true}
        hideModalContentWhileAnimating={true}
        onSwipeComplete={() => {
          props.toggleModal()
        }}
        onBackdropPress={() => {
          props.toggleModal()
        }}
        style={styles.Modal}
      >
        {/*<View style={styles.Modal}>*/}
        <View style={styles.Wrapper}>
          <View style={styles.Header}>
            <View style={styles.Nodge} />
            <Text style={styles.Title}>Table Themes</Text>
          </View>
          <View style={styles.Container}>
            <View style={styles.TableView}>
              <Image source={require('./assets/small_table_1.png')} />
              <View style={styles.CardView}>
                <Image source={require('./assets/spade_14.png')} />
                <Image source={require('./assets/club_4_small.png')} />
                <Image source={require('./assets/spade_14.png')} />
                <Image source={require('./assets/club_4_small.png')} />
                <Image source={require('./assets/spade_14.png')} />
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
            <View style={styles.ThemesContainer}>
              {tabItemsList.map((tabs, index) => tabs.isActive && tabs.callee())}
            </View>
          </View>
          <View style={styles.Bottom}>{renderFooter()}</View>
        </View>
        {/*</View>*/}
      </Modal>
    )
  },
)
