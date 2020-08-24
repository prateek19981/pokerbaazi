import * as React from 'react'
import { StyleSheet, View } from 'react-native'
import { storiesOf } from '@storybook/react-native'
import { Story, UseCase } from '../../views'
import MyIcon from '../../../app/theme/custom-icon-font'
import IconObject from '../../../app/theme/custom-icon-fonts.json'

declare const module

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap'
  },
  icons: {
    margin: 10,
  },
})

storiesOf('Custom Icon Fonts Story', module).add('Custom Icon Fonts', () => (
  <Story>
    <UseCase text="Should Render Custom Icon Font">
      <View style={styles.container}>
        {IconObject.icons.map(icon => <MyIcon name={icon.icon.tags[0]} key={icon.icon.tags[0]} size={23} style={styles.icons}/>)}
      </View>
    </UseCase>
  </Story>
))
