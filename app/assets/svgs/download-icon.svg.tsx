import * as React from "react"
import Svg, { SvgProps, Path } from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={16}
    height={16}
    fill="none"
    {...props}
  >
    <Path
      fill="#000"
      d="M6.666 2.47h2.667c.367 0 .667.3.667.666v3.333h1.06c.593 0 .893.72.473 1.14l-3.06 3.06a.664.664 0 0 1-.94 0l-3.06-3.06c-.42-.42-.127-1.14.467-1.14H6V3.136c0-.367.3-.667.666-.667Z"
    />
    <Path
      stroke="#000"
      strokeLinecap="round"
      strokeWidth={1.8}
      d="M4 12.667h8"
    />
  </Svg>
)
export default SvgComponent
