import * as React from "react"
import Svg, { SvgProps, Defs, ClipPath, G, Path } from "react-native-svg"
/* SVGR has dropped some elements not supported by react-native-svg: style */
const SvgComponent = (props: SvgProps) => (
  <Svg xmlns="http://www.w3.org/2000/svg" width={14} height={13.999} {...props}>
    <Defs>
      <ClipPath id="a" />
    </Defs>
    <G
      style={{
        clipPath: "url(#a)",
      }}
      transform="translate(-299.957 -259.957)"
    >
      <Path
        d="M306.957 259.956a7 7 0 1 0 7 7 7.008 7.008 0 0 0-7-7Zm0 12.727a5.727 5.727 0 1 1 5.727-5.727 5.734 5.734 0 0 1-5.727 5.727Z"
        className="b"
      />
      <Path
        d="M306.957 265.453a.64.64 0 0 0-.64.64v4.264a.64.64 0 0 0 1.28 0v-4.264a.64.64 0 0 0-.64-.64ZM306.957 262.926a.639.639 0 1 0 .451.187.645.645 0 0 0-.451-.187Z"
        className="b"
      />
    </G>
  </Svg>
)
export default SvgComponent
