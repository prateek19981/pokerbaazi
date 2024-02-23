import React from 'react'
import { View, ScrollView } from 'react-native'
import { styles } from './scoring.styles'
import { CustomFastText } from '@components'
import { useStores } from '@models'

export const Scoring = () => {
  const store = useStores()
  const { scoring } = store.AppStaticConfigStore.ofcGameConfig?.ofcRules || {}

  return (
    <ScrollView style={styles.Card} contentContainerStyle={styles.ContentContainer}>
      {scoring.map((data) => {
        const { description, key } = data
        return (
          <View style={styles.Container} key={key}>
            <CustomFastText style={styles.Description}>{description}</CustomFastText>
          </View>
        )
      })}
    </ScrollView>
  )
}
