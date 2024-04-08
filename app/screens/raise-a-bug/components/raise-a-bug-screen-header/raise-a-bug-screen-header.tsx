import React, { memo } from 'react'
import { CustomFastText, CustomView } from '@components'
import { styles } from './raise-a-bug-screen-header.styles'
import { translate } from '@translate'

export const RaiseABugScreenHeader = memo(() => {
  return (
    <CustomView style={styles.HeaderContainer}>
      <CustomView>
        <CustomFastText style={styles.HeaderTitle}>{translate(`raiseABug.title`)}</CustomFastText>
      </CustomView>
      <CustomView style={styles.BetaContainer}>
        <CustomFastText style={styles.BetaTitle}>{'BETA'}</CustomFastText>
      </CustomView>
    </CustomView>
  )
})
