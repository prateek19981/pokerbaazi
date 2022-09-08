import React from 'react'
import {FlatList} from 'react-native'

import { DetailItem } from '../../../../claim-details/components/details-item.tsx'

const claimDetails = [
    {
        "targetId":2, 
        "targetName":"Hold'em 10/25, 50/100, 100/200",
        "milestone_id":3,
        "hands": 22,
        "coins": 20,
        "prizes":  {
            "rcc" : 500,
            "rcb": 200,
            "tournament": "GTD BLA AB",
            "commission": 300,
            "claimDate": "2022-08-16 15:54:27",
            "tournamentStartDate" : "2022-08-16 15:54:27"
        }
    },
    {
        "targetId":2, 
        "targetName":"Hold'em 10/25, 50/100, 100/200",
        "milestone_id":3,
        "hands": 22,
        "coins": 20,
        "prizes":  {
            "rcc" : 500,
            "rcb": 300,
            "tournament": "GTD BLA AB",
            "commission": 300,
            "claimDate": "2022-08-16 15:54:27",
            "tournamentStartDate" : "2022-08-16 15:54:27"
        }
    }
]



export const TargetClaimDetail = () => {

    const renderItem = ({ item, index }) => {
        const isEnd = index === claimDetails.length - 1
        return (
          <DetailItem {...item} index={index} isEnd={isEnd} />
        )
    }

    return(
        <FlatList
        keyExtractor={(item, index) => `${item.targetName}${index}`}
        data={claimDetails}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        />
    )
}