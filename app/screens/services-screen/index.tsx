import React, {memo} from 'react'
import { Text } from "react-native"
import constants from '../../utils/constants'

export const ServicesScreen: React.FunctionComponent = memo(() => {
  return constants.isExpo ? (<Text>Services Screen</Text>) : require("./services-screen").default
})

 