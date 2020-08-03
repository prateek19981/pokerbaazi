import React, {memo} from 'react'
import { Text } from "react-native"
import {isExpo} from '../../utils/constants'

export const ServicesScreen =  isExpo || __DEV__ 
  ? memo(() => (<Text>Services Screen</Text>))
  : require("./services-screen").ServicesScreen