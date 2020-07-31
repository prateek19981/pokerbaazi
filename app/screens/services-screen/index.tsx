import React, {memo} from 'react'

import constants from '../../utils/constants'
export const ServicesScreen: React.FunctionComponent = memo(() => {
  return constants.isExpo ? null : require("./services-screen").default
})

 