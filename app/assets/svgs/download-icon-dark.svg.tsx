import * as React from "react"
import Svg, { SvgProps, G, Path } from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={17}
    height={16}
    fill="none"
    {...props}
  >
    <G stroke="#fff">
      <Path d="M7.167 2.47h2.666c.367 0 .667.3.667.666v3.333h1.06c.593 0 .893.72.473 1.14l-3.06 3.06a.664.664 0 0 1-.94 0l-3.06-3.06c-.42-.42-.126-1.14.467-1.14H6.5V3.136c0-.367.3-.667.667-.667Z" />
      <Path strokeLinecap="round" d="M4.5 12.667h8" />
    </G>
  </Svg>
)
export default SvgComponent
