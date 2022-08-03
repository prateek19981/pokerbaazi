import React, { useState } from 'react'
import { Text, View } from 'react-native'
import { storiesOf } from '@storybook/react-native'

import { CircularTabs } from './index'
import { styles } from './circular-tabs.styles'

storiesOf('Circular Tabs', module).add('Circular Tabs', () => {
  const [tabs, setTabs] = useState([])

  const onJoinSimilarPress = () => {
    setTabs((init) => [...init, { id: tabs.length, name: 'Added #' + tabs.length, color: 'blue' }])
  }

  const renderScreen = (tab) => {
    return (
      <View key={tab.id} style={[styles.view, { backgroundColor: tab.color }]}>
        <Text style={styles.tabText}>{tab.name}</Text>
      </View>
    )
  }
  return (
    <CircularTabs
      tabsData={tabs}
      onJoinSimilarPress={onJoinSimilarPress}
      renderScreen={renderScreen}
    />
  )
})
