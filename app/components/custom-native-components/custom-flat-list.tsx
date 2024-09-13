import { FlatList } from 'react-native'
import Reanimated from 'react-native-reanimated'
import * as GestureHandler from 'react-native-gesture-handler'

export const CustomFlatList = FlatList
export const ReanimatedFlatList = Reanimated.FlatList

export const GestureFlatList = GestureHandler.FlatList
export const GestureReanimatedFlatList = Reanimated.createAnimatedComponent(GestureFlatList)

export type IListItemLayout = {
  length: number
  offset: number
  index: number
}
