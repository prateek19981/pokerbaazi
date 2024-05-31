import React, { forwardRef, Ref, useImperativeHandle, useState } from 'react'

import { styles } from './game-details.style'
import { CustomFastText } from '@components'
import { convertNumberToCommasKLC } from '@baazi-games/js-common-utils'
import { OFPGameVariants } from '@constants'
import { Device } from '@baazi-games/rn-utils-device'

export interface GameDetailsRef {
  setData: (data: ObjectType) => void
}

export interface GameDetailsProps {
  ref?: Ref<GameDetailsRef>
}

export const GameDetails: React.FunctionComponent<GameDetailsProps> = forwardRef((props, ref) => {
  const [detailsData, setDetailsData] = useState({ tableName: '', gamePoints: 0, fantasyGroupId: 1 })

  useImperativeHandle(ref, () => ({
    setData: (data) => {
      setDetailsData({
        tableName: data?.tableName || '',
        gamePoints: data?.gamePoints || 1,
        fantasyGroupId: data?.fantasyGroupId || 1
      })
    },
  }))

  if (!detailsData.tableName || !detailsData.gamePoints) return null

  return (
    <CustomFastText style={styles.TableName}>{`₹${convertNumberToCommasKLC(detailsData.gamePoints, true, false, false, false)}/Point (${OFPGameVariants[detailsData.fantasyGroupId || 1]})${Device.isDebug ? ` ${detailsData.tableName}` : ''}`}</CustomFastText>
  )
})
