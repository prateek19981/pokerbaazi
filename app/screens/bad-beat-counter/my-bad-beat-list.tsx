import { CustomFlashList, ScreenHeader } from '@components'
import { translate } from '@translate'
import React, { useEffect, useRef, useState } from 'react'
import { View } from 'react-native'
import { BadBeatHandInfoCard, BadBeatHandListHeader, BadBeatType, HandInfoCardHeight } from './components'
import { styles } from './my-bad-beat-list.styles'
import { BadBeatListEmptyComponent } from './components/bad-beat-list-empty-component/bad-beat-list-empty-component'
import { useNavigation } from '@react-navigation/native'

interface MyBadBeatListProps {
  route: {
    params: {
      recentBadBeatsGiven: any[]
      recentBadBeatsReceived: any[]
      badBeatType?: BadBeatType
    }
  }
}

export const MyBadBeatList: React.FC<MyBadBeatListProps> = ({ route }) => {
  const { recentBadBeatsGiven, recentBadBeatsReceived, badBeatType } = route?.params ?? {}
  const [selectedBadBeatType, setSelectedBadBeatType] = useState<BadBeatType>()
  const navigation = useNavigation()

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
    }
  }

  const handleReceivedPress = () => {
    if (selectedBadBeatType !== 'received') {
      setSelectedBadBeatType('received')
    }
  }

  const renderBadBeatHandInfo = ({ item }) => {
    return (
      <BadBeatHandInfoCard
        data={item}
        isUserBadBeats={true}
        selectedBadBeatType={selectedBadBeatType}
      />
    )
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
          estimatedItemSize={HandInfoCardHeight}
          ListEmptyComponent={ListEmptyComponent}
        />
      </View>
    </View>
  )
}
