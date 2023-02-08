import React, { forwardRef } from "react"

export const CustomTabView = forwardRef((props:any, ref) => {

  let RealCustomTabView

  if (props.reanimated) {
    RealCustomTabView = require('./custom-tab-view.reanimated.gesture').CustomTabView
  } else {
    RealCustomTabView = require('./custom-tab-view.animated.ref').CustomTabView
  }

  return <RealCustomTabView {...props} ref={ref}/>
})
