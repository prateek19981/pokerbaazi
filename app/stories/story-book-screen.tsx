import React from 'react'
import { ScrollView } from 'react-native'
import { getStorybook } from '@storybook/react-native'
import { Button } from 'react-native-elements'

export const StoryBookScreen: React.FunctionComponent = props => {
  const { navigation } = props
  const storyBook = getStorybook()

  return (
    <ScrollView>
      {storyBook &&
        storyBook.map(storyItem =>
          storyItem.stories.map(story => (
            <Button
              key={story.name}
              title={story.name}
              containerStyle={{ margin: 10 }}
              onPress={() => navigation.navigate(story.name)}
            />
          )),
        )}
    </ScrollView>
  )
}
