import { CustomScrollView, CustomText, CustomView, ScreenHeader } from '@components'
import { useStores } from '@models'
import { styles } from './psl-terms.styles'
import React, { FC, useRef } from 'react'
import { observer } from 'mobx-react-lite'
import { MultiHighlightText } from '../components/highlighted-text/highlighted-text'

type TnC = {
  title: string
  data?: string[]
  highlights?: { term: string; color: string }[]
}

export const PSLTerms: FC = observer(() => {
  const stores = useStores()
  const pslTerms = stores.AppStaticConfigStore.pslConfig?.pslTnC ?? []

  const renderSubList = useRef((item: string, index: number) => {
    const pointerChar = String.fromCharCode(97 + index)
    return (
      <CustomView style={styles.ItemSubView} key={index.toString()}>
        <CustomText style={styles.PointerIndex}>{`${pointerChar}. `}</CustomText>
        <CustomText style={styles.Pointer}>{item}</CustomText>
      </CustomView>
    )
  }).current

  const renderTnC = useRef((item: TnC, index: number) => (
    <CustomView style={styles.ItemContainer} key={`${index.toString()}_tnc`}>
      <CustomView style={styles.ItemView}>
        <CustomText style={styles.PointerIndex}>{`${index + 1}. `}</CustomText>
        <MultiHighlightText text={item.title}  style={styles.Pointer} highlights={item.highlights}/>
      </CustomView>
      {item.data?.map?.(renderSubList)}
    </CustomView>
  )).current

  return (
    <CustomView style={styles.Container}>
      <ScreenHeader title="Terms & Conditions" />
      <CustomScrollView style={styles.ScrollView} contentContainerStyle={styles.ScrollContainer} showsVerticalScrollIndicator={false}>
        <CustomText style={styles.Title}>{'Terms & Conditions'}</CustomText>
        {pslTerms?.map(renderTnC)}
      </CustomScrollView>
    </CustomView>
  )
})
