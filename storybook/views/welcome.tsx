import React from 'react'
import { ScrollView, StyleSheet, Text, TextStyle, ViewStyle } from 'react-native'
import { getStorybook } from '@storybook/react-native'
import { Button } from 'react-native-elements'
import { useNavigation } from '@react-navigation/native'

const styles = StyleSheet.create({
  Container: {
    padding: 50,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,
  Button: {
    width: '100%',
    margin: 10,
  } as ViewStyle,
  Welcome: {
    lineHeight: 24,
    marginBottom: 24,
    textAlign: 'center',
  } as TextStyle,
})

export const Welcome: React.FunctionComponent = props => {
  const navigation = useNavigation()
  const storyBook = getStorybook()

  return (
    <ScrollView contentContainerStyle={styles.Container}>
      <Text style={styles.Welcome}>
        Storybook is the place within the project developers may use
        as a showcase for their components (e.g. range slider) or as
        a prototyping and development playground.
      </Text>
      {storyBook && storyBook.map(storyItem =>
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
  )
}
