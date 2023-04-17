import React, { forwardRef, Ref, useImperativeHandle, useState } from 'react'
import { View } from 'react-native'
import { styles } from './second-header.styles'
import { CustomText } from '@components'

export interface SecondHeaderRef {
  show: (secondHeader?: string, secondDescription?: string, footerText?: string) => void
  hide: () => void
}

export interface SecondHeaderProps {
  ref: Ref<SecondHeaderRef>
}

const initialSecondHeaderData = {
  secondHeader: '',
  secondDescription: '',
  footerText: '',
  isVisible: false
}

export const SecondHeader = forwardRef((props: SecondHeaderProps, ref: Ref<SecondHeaderRef>) => {

  const [secondHeader, setSecondHeader] = useState(initialSecondHeaderData)

  useImperativeHandle(ref, () => ({

    show: (secondHeader = "", secondDescription = "", footerText = "") => {
      setSecondHeader({ secondHeader, secondDescription, footerText, isVisible: true })
    },

    hide: () => {
      setSecondHeader(initialSecondHeaderData)
    },

  }))

  if (!secondHeader.isVisible) {
    return null
  }

  return (
    <>
      <CustomText style={styles.HeaderText}>{secondHeader.secondHeader}</CustomText>
      <CustomText style={styles.ContentText}>{secondHeader.secondDescription}</CustomText>
      <CustomText style={styles.FooterText}>{secondHeader.footerText}</CustomText>
    </>
  )
})
