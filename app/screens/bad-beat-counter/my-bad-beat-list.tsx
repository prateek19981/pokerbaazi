import { CustomFlashList, ScreenHeader } from '@components'
import { translate } from '@translate'
import React, { useEffect, useRef, useState } from 'react'
import { View } from 'react-native'
import { BadBeatHandInfoCard, BadBeatHandListHeader, BadBeatType, HandInfoCardHeight, HandInfoCardMargin } from './components'
import { styles } from './my-bad-beat-list.styles'
import { BadBeatListEmptyComponent } from './components/bad-beat-list-empty-component/bad-beat-list-empty-component'
import { useNavigation } from '@react-navigation/native'

interface MyBadBeatListProps {
  route: {
    params: {
      recentBadBeatsGiven: any[]
      recentBadBeatsReceived: any[]
      badBeatType?: BadBeatType
      isPlatformBadBeatAvailable: boolean
    }
  }
}

export const MyBadBeatList: React.FC<MyBadBeatListProps> = ({ route }) => {
  const { recentBadBeatsGiven, recentBadBeatsReceived, badBeatType, isPlatformBadBeatAvailable } = route?.params ?? {}
  const [selectedBadBeatType, setSelectedBadBeatType] = useState<BadBeatType>()
  const navigation = useNavigation()

  const [lastAnimatedHotCardIndex, setLastAnimatedHotCardIndex] = useState(-1)
  const [lastAnimatedColdCardIndex, setLastAnimatedColdCardIndex] = useState(-1)

  const listItemsRef = useRef([])

  // animate first few cards after screen is loaded
  const animateTopCards = (setIndex: any) => {
    setTimeout(() => {
      listItemsRef.current?.[0]?.animate()
      listItemsRef.current?.[1]?.animate()
      setIndex(1)
    }, 500)
  }

  useEffect(() => {
    if (badBeatType !== 'received') {
      handleGivenPress()
    } else {
      handleReceivedPress()
    }
  }, [])

  const handleGivenPress = () => {
    if (selectedBadBeatType !== 'given') {
      setSelectedBadBeatType('given')

      // animate cold cards for the first time
      if (lastAnimatedHotCardIndex === -1) {
        animateTopCards(setLastAnimatedHotCardIndex)
      }
    }
  }

  const handleReceivedPress = () => {
    if (selectedBadBeatType !== 'received') {
      setSelectedBadBeatType('received')

      // animate cold cards for the first time
      if (lastAnimatedColdCardIndex === -1) {
        animateTopCards(setLastAnimatedColdCardIndex)
      }
    }
  }

  const renderBadBeatHandInfo = ({ item, index }) => {
    const i = selectedBadBeatType === 'given' ? lastAnimatedHotCardIndex : lastAnimatedColdCardIndex
    const deckCardsMode = index <= i ? 'highlight' : 'default'
    return (
      <BadBeatHandInfoCard
        ref={(ref: any) => {
          listItemsRef.current[index] = ref
        }}
        data={item}
        deckCardsMode={deckCardsMode}
        isPlatformBadBeatAvailable={isPlatformBadBeatAvailable}
        selectedBadBeatType={selectedBadBeatType}
      />
    )
  }

  // find next visible item on scroll and animate it for the first time
  const onScroll = ({ nativeEvent }) => {
    const listContainerHeight = nativeEvent.layoutMeasurement.height

    const { y } = nativeEvent.contentOffset
    const indexOnScreen = Math.floor((y + listContainerHeight * 0.4) / (HandInfoCardHeight + HandInfoCardMargin))

    if (selectedBadBeatType === 'given' && indexOnScreen === lastAnimatedHotCardIndex + 1) {
      setLastAnimatedHotCardIndex(indexOnScreen)
      listItemsRef.current?.[indexOnScreen]?.animate()
    } else if (selectedBadBeatType === 'received' && indexOnScreen === lastAnimatedColdCardIndex + 1) {
      setLastAnimatedColdCardIndex(indexOnScreen)
      listItemsRef.current?.[indexOnScreen]?.animate()
    }
  }

  const keyExtractor = useRef((item: any, index: number) => `hand-info-item-${item.id ?? index}`).current

  const selectedBadBeatList = selectedBadBeatType === 'given' ? recentBadBeatsGiven : recentBadBeatsReceived

  const onPressPlayNow = useRef(() => {
    navigation.navigate('Home')
  }).current

  const ListEmptyComponent = () => {
    return (
      <View style={styles.Flex}>
        <BadBeatListEmptyComponent selectedBadBeatType={selectedBadBeatType} onPressPlayNowButton={onPressPlayNow} />
      </View>
    )
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader title={translate('badBeatCounter.myBadBeats')} containerStyle={styles.ScreenHeaderStyle} />
      <View style={styles.Header}>
        <BadBeatHandListHeader
          onGivenPress={handleGivenPress}
          onReceivedPress={handleReceivedPress}
          selected={selectedBadBeatType}
        />
      </View>

      <View style={styles.BadBeatListContaiiner}>
        <CustomFlashList
          key={selectedBadBeatType}
          keyExtractor={keyExtractor}
          data={selectedBadBeatList}
          renderItem={renderBadBeatHandInfo}
          contentContainerStyle={styles.BadBeatList}
          onScroll={onScroll}
          estimatedItemSize={HandInfoCardHeight}
          ListEmptyComponent={ListEmptyComponent}
        />
      </View>
    </View>
  )
}
