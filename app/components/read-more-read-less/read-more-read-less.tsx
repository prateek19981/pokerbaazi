import React, { FunctionComponent, useState } from 'react'

import { translate } from '@translate'

import { styles } from './read-more-read-less.styles'
import { CustomText } from '../custom-native-components'

export interface ReadMoreReadLessProps {
  text: string,
  numberOfLines: number
}

export const MoreLess: FunctionComponent<ReadMoreReadLessProps> = (props) => {

  const { text, numberOfLines } = props

  const [isTextLoading, setIsTextLoading] = useState(true)
  const [showMoreButton, setShowMoreButton] = useState(false)
  const [numLines, setNumLines] = useState(undefined)
  const [totalNumLines, setTotalNumLines] = useState(undefined)

  const onTextLayout = (e) => {
    setIsTextLoading(false)
    if (!totalNumLines) {
      setTotalNumLines(e.nativeEvent.lines.length)
      setNumLines(numberOfLines)
    }
    if (e.nativeEvent.lines.length > numberOfLines) {
      setShowMoreButton(true)
    }
  }

  const toggleTextShown = () => {
    if (numLines < totalNumLines) {
      setNumLines(totalNumLines)
    } else {
      setNumLines(2)
    }
  }

  return (
    <>
      <CustomText onTextLayout={onTextLayout}
        numberOfLines={numLines}
        style={[styles.DescriptionText, { opacity: isTextLoading ? 0 : 1, maxHeight: isTextLoading ? 0 : null }]}
        ellipsizeMode='tail'>
        {text}
      </CustomText>
      {showMoreButton ? (
        <CustomText onPress={toggleTextShown} style={styles.ToggleText}>
          {totalNumLines > numLines ? translate(`pokerSchoolStatic.readMore`) : translate(`pokerSchoolStatic.readLess`)}
        </CustomText>
      ) : null}
    </>
  )
}

export const ReadMoreReadLess = React.memo(MoreLess)
