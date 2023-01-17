import React, { forwardRef } from "react"

export const CustomTabView = forwardRef((props:any, ref) => {

  let RealCustomTabView

  if (props.reanimated) {
    RealCustomTabView = require('./custom-tab-view.reanimated').CustomTabView
  } else {
    RealCustomTabView = require('./custom-tab-view.animated').CustomTabView
  }

  return <RealCustomTabView {...props} ref={ref}/>
})
