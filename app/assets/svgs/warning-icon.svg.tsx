import * as React from "react"
import Svg, { SvgProps, Rect, Path, G } from "react-native-svg"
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
      fill="#FCCDD0"
      rx={8}
      transform="matrix(-1 0 0 1 49 0)"
    />
    <Path
      fill="#F2404C"
      d="M22.352 14.357 12.4 31.595a2.047 2.047 0 0 0 1.774 3.072h19.904a2.048 2.048 0 0 0 1.773-3.072L25.9 14.357a2.047 2.047 0 0 0-3.547 0Z"
    />
    <G fill="#FFF7ED">
      <Path d="M24.256 19.674h-.26c-.639 0-1.157.518-1.157 1.157v5.532c0 .64.518 1.157 1.157 1.157h.26c.64 0 1.157-.518 1.157-1.157v-5.532c0-.64-.518-1.157-1.157-1.157ZM24.126 31.908a1.287 1.287 0 1 0 0-2.575 1.287 1.287 0 0 0 0 2.575Z" />
    </G>
  </Svg>
)
export default SvgComponent
