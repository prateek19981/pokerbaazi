import React from 'react'
import { View } from 'react-native'
import { ScreenHeader } from '@components'
import { DrawerMyCareerTopNavigator } from '../../navigation/drawer-my-career-navigator'
import { styles } from './drawer-my-career.styles'

export const DrawerMyCareer = () => {
  return (
    <View style={styles.Flex}>
      <ScreenHeader title={'My Career'}/>
      <DrawerMyCareerTopNavigator/>
    </View>
  )
}
