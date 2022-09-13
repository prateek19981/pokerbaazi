import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import React, { FunctionComponent, useEffect } from 'react'
import { FlatList } from 'react-native'

import { DetailItem } from '../../../../claim-details/components/details-item.tsx'

interface TargetClaimProps
 {
  targetId: string
 }

export const TargetClaimDetail: FunctionComponent<TargetClaimProps> = observer((props) => {
  const store = useStores()
  const { targetId = 31 } = props
  const { claimDetails, isLoadingClaimDetails } = store.PersonalisedTargetStore

  useEffect(() => {
    targetId && store.PersonalisedTargetStore.fetchClaimDetails(targetId)
  }, [targetId])

  const renderItem = ({ item, index }) => {
    const isEnd = index === claimDetails.length - 1
    return (
          <DetailItem {...item} index={index} isEnd={isEnd} />
    )
  }

  return (<>
        {!isLoadingClaimDetails && <FlatList
        keyExtractor={(item, index) => `${item.targetName}${index}`}
        data={claimDetails}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        />}
        </>
  )
})
