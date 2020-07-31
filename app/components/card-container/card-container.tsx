import * as React from 'react'
import { TouchableOpacity, ViewStyle } from 'react-native'
import { useState } from 'react'
import { cardContainerStyles as styles } from './card-container.styles'
import { palette } from '../../theme/palette'

export interface TouchableCardProps {
  style?: ViewStyle
  onCardPress?: () => void
}
export const CardContainer: React.FunctionComponent<TouchableCardProps> = props => {
  const [background, setBackground] = useState(false)
  const backgroundColorHandler = () => setBackground(v => !v)

  return (
    <TouchableOpacity
      activeOpacity={1}
      style={{
        ...styles.Wrapper,
        ...props.style,
        backgroundColor: background ? palette.grey_ED : palette.white
      }}
      onPressIn={backgroundColorHandler}
      onPressOut={backgroundColorHandler}
      onPress={() => props.onCardPress()}
    >
      {props.children}
    </TouchableOpacity>
  )
}
