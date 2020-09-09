import * as React from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { storiesOf } from '@storybook/react-native'
import { Story, UseCase } from '../../views'
import { colors, Icon } from '@theme'
import IconObject from '../../../app/theme/fonts/IcoMoon-Config.json'

declare const module

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  icons: {
    margin: 10
  }
})

storiesOf('Custom Icon Fonts Story', module).add('Custom Icon Fonts', () => (
  <Story>
    <UseCase text="Should render custom icon font">
      <View style={styles.container}>
        {IconObject.icons.map(icon => {
          return (
            <>
              <Icon name={icon.icon.tags[0]} key={icon.icon.tags[0]} size={20} style={styles.icons} color={colors.palette.black}/>
              <Text>{icon.icon.tags[0]}</Text>
            </>
          )
        })}
      </View>
    </UseCase>
  </Story>
))
