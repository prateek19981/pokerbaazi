import * as React from "react"
import Svg, {
  SvgProps,
  G,
  Rect,
  Mask,
  Path,
  Defs,
  ClipPath,
} from "react-native-svg"
/* SVGR has dropped some elements not supported by react-native-svg: filter */
const SvgComponent = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={49}
    height={49}
    fill="none"
    {...props}
  >
    <G filter="url(#a)">
      <Rect width={48} height={48} x={0.254} y={0.141} fill="#212F3C" rx={8} />
    </G>
    <Mask
      id="b"
      width={33}
      height={33}
      x={8}
      y={7}
      maskUnits="userSpaceOnUse"
      style={{
        maskType: "alpha",
      }}
    >
      <Path fill="#C4C4C4" d="M8.648 7.972h32v32h-32z" />
    </Mask>
    <G fill="#fff" clipPath="url(#c)">
      <Path d="M23.852 29.5h-7a.5.5 0 0 0 0 1h7a.5.5 0 0 0 0-1ZM23.852 32h-7a.5.5 0 0 0 0 1h7a.5.5 0 0 0 0-1ZM23.852 27h-7a.5.5 0 0 0 0 1h7a.5.5 0 0 0 0-1ZM16.852 25.5h4a.5.5 0 0 0 0-1h-4a.5.5 0 0 0 0 1Z" />
      <Path d="M35.852 29a5 5 0 0 0-4.5-4.975V17h3.5a.5.5 0 0 0 .5-.5v-2a2.5 2.5 0 0 0-2.5-2.5h-16.5a2.5 2.5 0 0 0-2.5 2.5v21a.5.5 0 0 0 .5.5h16.5a.5.5 0 0 0 .5-.5V34a5 5 0 0 0 4.5-5Zm-1.5-14.5V16h-3v-1.5a1.5 1.5 0 1 1 3 0ZM14.852 35V14.5a1.5 1.5 0 0 1 1.5-1.5h14.5c-.685.905-.5.5-.5 11.025a5 5 0 0 0 0 9.975v1h-15.5Zm16-2a4 4 0 1 1 0-8 4 4 0 0 1 0 8Z" />
      <Path d="M17.352 17.5h1V21a.5.5 0 1 0 1 0v-3.5h1a.5.5 0 0 0 0-1h-3a.5.5 0 0 0 0 1ZM23.321 16.825a.5.5 0 0 0-.94 0l-1.5 4a.502.502 0 0 0 .94.35l.25-.675h1.56l.25.674a.501.501 0 1 0 .94-.35l-1.5-4Zm-.875 2.675.405-1.076.405 1.076h-.81ZM26.296 21.225l.555-1.105.555 1.105a.5.5 0 0 0 .89-.45L27.41 19l.885-1.775a.5.5 0 0 0-.89-.45l-.555 1.105-.555-1.105a.5.5 0 0 0-.89.45L26.29 19l-.885 1.775a.5.5 0 0 0 .89.45ZM29.352 28.5a1 1 0 1 0 0-2 1 1 0 0 0 0 2ZM32.352 31.5a1 1 0 1 0 0-2 1 1 0 0 0 0 2ZM32.062 26.69l-3.2 4a.5.5 0 0 0 .39.81c.345 0 .18.08 3.59-4.185a.5.5 0 0 0-.78-.625Z" />
    </G>
    <Defs>
      <ClipPath id="c">
        <Path fill="#fff" d="M12.852 12h24v24h-24z" />
      </ClipPath>
    </Defs>
  </Svg>
)
export default SvgComponent
