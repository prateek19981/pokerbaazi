import React from 'react'
import { ViewStyle } from 'react-native'
import { CustomSvg } from '@utils'

export enum IconChipTypes {
    Default = "image_chip_default",
    Blue = "image_chip_blue",
    Maroon = "image_chip_maroon",
    Pink = "image_chip_pink",
    Purple = "image_chip_purple",
    Yellow = "image_chip_yellow"
}

export type IconChipMap = {
    [key in IconChipTypes]: React.FC<typeof CustomSvg.Svg>
}

export interface IconChipProps {
    type?: IconChipTypes
    animated?: boolean
    style?: ViewStyle
}
