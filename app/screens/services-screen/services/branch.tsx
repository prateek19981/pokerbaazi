import React, { useEffect } from "react"
import { TouchableOpacity, Text } from "react-native"
import branch, { BranchEvent } from 'react-native-branch'
import { Box } from '../components/box'

export interface BranchServiceProps {
}


export const BranchService: React.FunctionComponent<BranchServiceProps> =  () => {
 
  useEffect(() => {
    branch.setIdentity("testID")
  }, [])

  const send = async () => {
    const branchUniversalObject = await branch.createBranchUniversalObject('canonicalIdentifier', {
      locallyIndex: true,
    })
    branchUniversalObject.logEvent(BranchEvent.ViewItem)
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
