import { CustomText, CustomView } from '@components'
import { useStores } from '@models'
import { styles } from './psl-leaderboard-info-sheet.styles'
import React, { useRef } from 'react'

type DialogItem = {
  title: string
  description?: string
  items?: string[]
}

export const PSLLeaderboardInfoSheet = (): React.JSX.Element => {
  const stores = useStores()
  const infoConfig = stores.AppStaticConfigStore.pslConfig?.pslLeaderboardInfoSheet ?? {}

  const renderPointers = useRef((item: string, index: number) => (
    <CustomView style={styles.DialogItemRow} key={index.toString()}>
      <CustomView style={styles.DialogPointer} />
      <CustomText style={styles.DialogDesc}>{item}</CustomText>
    </CustomView>
  )).current

  const renderDialogItems = useRef((item: DialogItem, index: number) => {
    const spacedDesc = item.description?.replaceAll('{newLine}', '\n')
    const showDivider = index !== infoConfig.data?.length - 1
    return (
      <CustomView key={`${index}_lbInfo`}>
        <CustomText style={styles.DialogTitle}>{item.title}</CustomText>
        {item.description ? <CustomText style={styles.DialogDesc}>{spacedDesc}</CustomText> : null}
        {item.items?.length ? item.items.map?.(renderPointers) : null}
        {showDivider ? <CustomView style={styles.DividerView} /> : null}
      </CustomView>
    )
  }).current

  return (
    <CustomView style={styles.ToastContainer}>
      <CustomView style={styles.ItemContainer}>
        <CustomText style={styles.Title}>{infoConfig.heading}</CustomText>
        <CustomView style={styles.DialogView}>{infoConfig.data?.map?.(renderDialogItems)}</CustomView>
      </CustomView>
    </CustomView>
  )
}
