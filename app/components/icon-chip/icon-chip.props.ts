import React from 'react'
import { Animated, StyleProp, ViewStyle } from 'react-native'
import { SvgProps } from 'react-native-svg'

export enum IconChipTypes {
    Default = "default",
    Blue = "blue",
    Maroon = "maroon",
    Pink = "pink",
    Purple = "purple",
    Yellow = "yellow"
}

export type IconChipMap = {
    [key in IconChipTypes]: React.FC<SvgProps>
}

export interface IconChipProps {
    type?: IconChipTypes
    animated?: boolean
    style?: StyleProp<ViewStyle> | Animated.AnimatedProps<StyleProp<ViewStyle>> |
      Array<StyleProp<ViewStyle>> | Array<Animated.AnimatedProps<StyleProp<ViewStyle>>>
}
