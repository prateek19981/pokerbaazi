import React, {memo} from 'react'
import { Text } from "react-native"
import {isExpo} from '../../utils/constants'

export const ServicesScreen: React.FunctionComponent = memo(() => {
  return isExpo || __DEV__ ? (<Text>Services Screen</Text>) : require("./services-screen").default
})

 