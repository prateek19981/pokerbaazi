import React, { forwardRef } from "react"

export const Tabs = forwardRef((props:any, ref) => {

  const { animationType } = props

  let RealTabs

  switch (animationType) {
    case 'ANIMATED':
      RealTabs = require('./tabs-animated').Tabs
      break
    case 'REANIMATED':
      RealTabs = require('./tabs-reanimated').Tabs
      break
    case 'NONE':
      RealTabs = require('./tabs-nonanimated').Tabs
      break
  }

  return <RealTabs {...props} ref={ref}/>
})
