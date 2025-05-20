
import { CustomText, CustomView } from '@components'
import { useStores } from '@models'
import React from 'react'
import { styles } from './psl-disclaimer.styles'
export const PslDisclaimer = (): React.JSX.Element => {
  const stores = useStores()
  const { pslHome  } = stores.AppStaticConfigStore.pslConfig ?? {}
  return (
    <CustomView style={styles.DisclaimerView}>
      <CustomText style={styles.DisclaimerText}>{`*${pslHome?.pslDisclaimer}`}</CustomText>
    </CustomView>
  )
}
