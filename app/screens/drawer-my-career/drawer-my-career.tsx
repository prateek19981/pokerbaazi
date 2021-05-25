import React from 'react'
import { View } from 'react-native'
import { ScreenHeader } from '@components'
import { DrawerMyCareerTopNavigator } from '../../navigation/drawer-my-career-navigator'

export const DrawerMyCareer = () => {
  return (
    <View style={{ flex: 1 }}>
      <ScreenHeader title={'My Career'}/>
      <DrawerMyCareerTopNavigator/>
    </View>
  )
}
