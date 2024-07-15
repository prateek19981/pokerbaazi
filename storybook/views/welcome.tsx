import React from 'react'
import { SafeAreaView, ScrollView, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { Button, CustomText } from '@components'

import { Stories } from '../storybook-registry'

const styles = StyleSheet.create({
  Container: {
    flex: 1
  } as ViewStyle,

  SubContainer: {
    paddingHorizontal: 50,
    alignItems: 'center',
    paddingVertical: 32,
  } as ViewStyle,

  Welcome: {
    lineHeight: 24,
    textAlign: 'center',
    marginBottom: 24,
  } as TextStyle,

  Button: {
    width: '100%',
    margin: 10,
  } as ViewStyle,
})

export const Welcome: React.FunctionComponent = () => {
  const navigation = useNavigation()

  return (
    <SafeAreaView style={styles.Container}>
      <ScrollView contentContainerStyle={styles.SubContainer}>
        <CustomText style={styles.Welcome}>
          Storybook is the place within the project developers may use as a showcase for their components (e.g. range
          slider) or as a prototyping and development playground.
        </CustomText>
        {
          Stories.map(story => (
            <Button
              key={story.name}
              title={story.title}
              containerStyle={styles.Button}
              onPress={() => navigation.navigate(story.name)}
            />
          ))
        }
      </ScrollView>
    </SafeAreaView>
  )
}
