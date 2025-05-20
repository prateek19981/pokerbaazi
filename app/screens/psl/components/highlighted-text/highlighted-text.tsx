import { CustomText } from '@components'
import { StyleSheet, TextStyle } from 'react-native'
import { FC } from 'react'
import { fonts } from '@theme'

type HighlightItem = { term: string; color: string }
type TextParts = { text: string; highlight: string | null }

interface IMultiHighlightText {
  text: string
  style: TextStyle
  highlights?: HighlightItem[]
}

const styles = StyleSheet.create({
  highlight: {
    fontFamily: fonts.bold
  }
})

export const MultiHighlightText: FC<IMultiHighlightText> = ({ text, highlights = [], style }) => {
  if (!highlights.length) {
    return <CustomText style={style}>{text}</CustomText>
  }

  const processedText = text
  let textParts: TextParts[] = [{ text: processedText, highlight: null }]

  highlights.forEach(({ term, color }) => {
    const newParts: TextParts[] = []

    textParts.forEach((part) => {
      if (part.highlight) {
        newParts.push(part)
      } else {
        const regex = new RegExp(`(${term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi')
        const splits = part.text.split(regex)

        splits.forEach((split) => {
          if (regex.test(split)) {
            newParts.push({ text: split, highlight: color })
          } else if (split) {
            newParts.push({ text: split, highlight: null })
          }
        })
      }
    })

    textParts = newParts
  })

  return (
    <CustomText style={style}>
      {textParts.map((part, index) => (
        <CustomText key={index} style={part.highlight ? [styles.highlight, { color: part.highlight }] : null}>
          {part.text}
        </CustomText>
      ))}
    </CustomText>
  )
}
