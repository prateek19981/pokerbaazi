import React, { FunctionComponent, useEffect } from 'react'
import { FlatList } from 'react-native'
import { observer } from 'mobx-react-lite'

import { useStores } from '@models'

import { DetailItem } from '../../../../claim-details/components/details-item'

interface TargetClaimProps {
  targetId: string
}

export const TargetClaimDetail: FunctionComponent<TargetClaimProps> = observer((props) => {
  const store = useStores()
  const { targetId = 0 } = props
  const { claimDetails, isLoadingClaimDetails } = store.PersonalisedTargetStore

  useEffect(() => {
    targetId && store.PersonalisedTargetStore.fetchClaimDetails(targetId)
  }, [targetId])

  useEffect(() => {
    
    return () => {
      store.PersonalisedTargetStore.resetClaimDetails()
    }
  }, [])

  const renderItem = ({ item, index }) => {
    const isEnd = index === claimDetails.length - 1
    return <DetailItem {...item} index={index} isEnd={isEnd} />
  }

  return (
    <>
      {!isLoadingClaimDetails && (
        <FlatList
          keyExtractor={(item, index) => `${item.targetName}${index}`}
          data={claimDetails}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
        />
      )}
    </>
  )
})
