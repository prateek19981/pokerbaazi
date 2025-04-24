import React from 'react'
import { CustomView } from '@components'
import { styles } from './pb-upgrade-msite-styles'

interface PbUpgradeMsiteProps {
  children?: React.ReactNode
}

export const PbUpgradeMsite: React.FC<PbUpgradeMsiteProps> = ({ children }) => (
  <CustomView style={styles.Container}>
    {children}
  </CustomView>
)
