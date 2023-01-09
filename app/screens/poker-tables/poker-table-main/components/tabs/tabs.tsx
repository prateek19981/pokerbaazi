import React, { forwardRef } from "react"

export const Tabs = forwardRef((props:any, ref) => {

  let RealTabs

  if (props.reanimated) {
    RealTabs = require('./tabs-reanimated').Tabs
  } else {
    RealTabs = require('./tabs-animated').Tabs
  }
  return <RealTabs {...props} ref={ref}/>
})
