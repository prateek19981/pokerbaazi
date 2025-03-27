import * as React from "react"
import Svg, { SvgProps, G, Path } from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={24}
    height={24}
    fill="none"
    {...props}
  >
    <G stroke="#041B67" strokeWidth={1.5}>
      <Path d="M10 3.704h4c.55 0 1 .45 1 1v5h1.59c.89 0 1.34 1.08.71 1.71l-4.59 4.59a.996.996 0 0 1-1.41 0l-4.59-4.59c-.63-.63-.19-1.71.7-1.71H9v-5c0-.55.45-1 1-1Z" />
      <Path strokeLinecap="round" d="M6 19h12" />
    </G>
  </Svg>
)
export default SvgComponent
