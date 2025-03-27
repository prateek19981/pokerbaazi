import * as React from "react"
import Svg, { SvgProps, Rect, Path } from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={49}
    height={49}
    fill="none"
    {...props}
  >
    <Rect
      width={49}
      height={49}
      fill="#F27618"
      fillOpacity={0.16}
      rx={8}
      transform="matrix(-1 0 0 1 49 0)"
    />
    <Path
      fill="#F48C3E"
      d="M35.092 24.283a11.596 11.596 0 1 1-23.192 0 11.596 11.596 0 0 1 23.192 0Z"
    />
    <Path
      fill="#fff"
      d="M23.032 22.891h.927a.928.928 0 0 1 .928.928v5.102a.928.928 0 0 1-.928.928h-.927a.928.928 0 0 1-.928-.928V23.82a.928.928 0 0 1 .928-.928Zm1.855-2.783a1.392 1.392 0 1 1-2.783 0 1.392 1.392 0 0 1 2.783 0Z"
    />
  </Svg>
)
export default SvgComponent
