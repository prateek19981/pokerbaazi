import React, { useEffect } from 'react'
import { Alert } from 'react-native'

import { CustomText, CustomTouchableOpacity } from '@components'

import { Box } from '../components/box'
import { styles } from '../check-services.styles'
import { RNBranch } from '@services'

export interface BranchServiceProps {}

export const BranchService: React.FunctionComponent<BranchServiceProps> = () => {
  useEffect(() => {
    RNBranch.default.setIdentity('testID')
  }, [])

  const send = async () => {
    const branchUniversalObject = await RNBranch.default.createBranchUniversalObject('canonicalIdentifier', {
      locallyIndex: true,
    })
    branchUniversalObject.logEvent(RNBranch.BranchEvent.ViewItem)
    Alert.alert('Branch. Send Content Event(View Item)')
  }
  return (
    <Box
      title={'BranchIO'}
      headerRight={(
        <CustomTouchableOpacity
          onPress={send}
          delayPressIn={0}
          activeOpacity={0.3}
          accessibilityRole='button'
        >
          <CustomText style={styles.SendEvent}>Send Event</CustomText>
        </CustomTouchableOpacity>
      )}
    />
  )
}
