import * as React from "react"
import Svg, { SvgProps, Defs, ClipPath, Path, G } from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} {...props}>
    <Defs>
      <ClipPath id="a">
        <Path d="M0 0h16v16H0z" data-name="Rectangle 17865" />
      </ClipPath>
    </Defs>
    <G clipPath="url(#a)" transform="rotate(90 8 8)">
      <Path
        stroke="#9D9A9A"
        strokeWidth={0.681}
        d="M5.97 3.5a.456.456 0 0 1 .312.137l4.54 4.541a.454.454 0 0 1 0 .642l-4.54 4.54a.454.454 0 1 1-.642-.642L9.855 8.5 5.64 4.28a.454.454 0 0 1 .33-.779Z"
      />
    </G>
  </Svg>
)
export default SvgComponent
