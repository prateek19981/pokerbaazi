import React from 'react'
import { View, ScrollView } from 'react-native'
import { styles } from './advanced-play.styles'
import { CustomFastText } from '@components'
import { useStores } from '@models'

export const AdvancedPlay = () => {
  const store = useStores()
  const { advancedPlay } = store.AppStaticConfigStore.ofcGameConfig?.ofcRules || {}
  const { title, rules } = advancedPlay

  return (
    <ScrollView style={styles.Card} contentContainerStyle={styles.ContentContainer}>
      {title && <CustomFastText style={styles.Title}>{title}</CustomFastText>}
      {rules.map((rule) => {
        const { heading, description } = rule
        return (
          <View style={styles.Container} key={heading}>
            <CustomFastText style={styles.Heading}>{heading}</CustomFastText>
            <CustomFastText style={styles.Description}>{description}</CustomFastText>
          </View>
        )
      })}
    </ScrollView>
  )
}
