import React from 'react'
import { ScrollView, StyleSheet, Text, TextStyle, ViewStyle } from 'react-native'
import { getStorybook } from '@storybook/react-native'
import { Button } from 'react-native-elements'
import { useNavigation } from '@react-navigation/native'
import { SafeAreaView } from 'react-navigation'

const styles = StyleSheet.create({
  Container: {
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
  const storyBook = getStorybook()

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.Container}>
        <Text style={styles.Welcome}>
          Storybook is the place within the project developers may use as a showcase for their components (e.g. range
          slider) or as a prototyping and development playground.
        </Text>
        {storyBook &&
          storyBook.map(storyItem =>
            storyItem.stories.map(story => (
              <Button
                key={story.name}
                title={story.name}
                containerStyle={styles.Button}
                onPress={() => navigation.navigate(story.name)}
              />
            )),
          )}
      </ScrollView>
    </SafeAreaView>
  )
}
