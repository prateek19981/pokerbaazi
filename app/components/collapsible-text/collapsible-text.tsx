import React, { useState, useRef } from 'react'
import { TextStyle, ViewStyle } from 'react-native'
import { CustomPressable, CustomText, CustomView } from '@components'
import { styles } from './collapsible-text.styles'

interface CollapsibleTextProps {
  numberOfLines: number
  text: string
  textStyle: TextStyle
  buttonStyle?: ViewStyle
  expandButtonText : string
  expandButtonTextStyle?: TextStyle
  collapseButtonText: string
  collapseButtonTextStyle?: TextStyle
}

export const CollapsibleText = (props: CollapsibleTextProps) => {
  const {
    numberOfLines,
    buttonStyle,
    expandButtonText,
    collapseButtonText,
    expandButtonTextStyle,
    collapseButtonTextStyle,
    text,
    textStyle
  } = props

  const [showToggleButton, setShowToggleButton] = useState(false)
  const [isCollapsed, setIsCollapsed] = useState(true)
  const [noOfLines, setNoOfLines] = useState(0)
  const totalLines = useRef(0)

  const handleTextLayout = (event: any) => {
    const lines = event.nativeEvent.lines.length
    if (lines > numberOfLines && !totalLines.current) {
      totalLines.current = lines
      setShowToggleButton(true)
      setNoOfLines(numberOfLines)
    }
  }

  const toggleText = () => {
    if (isCollapsed) {
      setNoOfLines(totalLines.current)
    } else {
      setNoOfLines(numberOfLines)
    }
    setIsCollapsed(!isCollapsed)
  }
  return (
    <>
      <CustomText
        numberOfLines={noOfLines}
        onTextLayout={handleTextLayout}
        style={textStyle}
      >{text}
      </CustomText>
      {
        showToggleButton ? <CustomPressable style={buttonStyle} animated={false} onPress={toggleText}>
          <CustomText
            style={isCollapsed ? (expandButtonTextStyle || styles.DefaultButtonTextStyle)
              : (collapseButtonTextStyle || styles.DefaultButtonTextStyle)} >
            {isCollapsed ? expandButtonText : collapseButtonText}
          </CustomText>
        </CustomPressable> : <></>
      }
    </>
  )
}
