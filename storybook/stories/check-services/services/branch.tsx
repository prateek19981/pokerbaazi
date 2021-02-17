import React, { useEffect } from 'react'
import { Alert, TouchableOpacity, Text } from 'react-native'
import Branch, { BranchEvent } from 'react-native-branch'
import { Box } from '../components/box'

export interface BranchServiceProps {
}

export const BranchService: React.FunctionComponent<BranchServiceProps> = () => {
  useEffect(() => {
    Branch.setIdentity('testID')
  }, [])

  const send = async () => {
    const branchUniversalObject = await Branch.createBranchUniversalObject('canonicalIdentifier', {
      locallyIndex: true,
    })
    branchUniversalObject.logEvent(BranchEvent.ViewItem)
    Alert.alert('Branch. Send Content Event(View Item)')
  }
  return (
    <Box
      title={'BranchIO'}
      headerRight={(
        <TouchableOpacity
          onPress={send}
          delayPressIn={0}
          activeOpacity={0.3}
          accessibilityRole="button"
        >
          <Text style={{ textAlign: 'right' }}>Send Event</Text>
        </TouchableOpacity>
      )}
    />
  )
}
