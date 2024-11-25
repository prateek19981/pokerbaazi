import { getFormattedPokerHandStrengthByString } from '@baazi-games/js-common-utils'

import { CustomFastText, CustomImage } from '@components'
import { images } from '@utils'
import React, { forwardRef, Ref, useImperativeHandle, useRef, useState } from 'react'
import Reanimated, { ZoomInUp } from 'react-native-reanimated'
import { styles } from './win-type.styles'

export interface WinTypeRef {
  handStrength: (types: string[]) => void
}

const winTypeBackground = images.image_winner_background

export const WinType = forwardRef((_props, ref: Ref<WinTypeRef>) => {
  const [winTypeText, setWinTypeText] = useState<string>('')

  const handStrength = useRef((types: string[]) => {
    let newWinType: string = ''
    if (types && types.length) {
      newWinType = types.reduce((previousValue: string, currentValue: string): string => {
        if (currentValue && currentValue.length) {
          const formattedHandStrength: string = getFormattedPokerHandStrengthByString(String(currentValue)).handStrength
          if (previousValue) {
            return `${previousValue}${'\n'}${formattedHandStrength}`
          }
          return `${formattedHandStrength}`
        }
        return previousValue
      }, '')
    }
    setWinTypeText(newWinType)
  }).current

  useImperativeHandle(ref, () => ({ handStrength }))

  if (!winTypeText) {
    return null
  }

  return (
    <Reanimated.View style={styles.TypesContainer} entering={ZoomInUp.withInitialValues(styles.TypesContainerInitialValue)}>
      <CustomImage style={styles.TypesBackground} contentFit={'fill'} source={winTypeBackground} />
      <CustomFastText style={styles.Types} numberOfLines={2}>
        {winTypeText}
      </CustomFastText>
    </Reanimated.View>
  )
})
