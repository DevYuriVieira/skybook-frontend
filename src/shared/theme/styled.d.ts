import 'styled-components';
import type { SkybookTheme } from './tokens';

declare module 'styled-components' {
  export interface DefaultTheme extends SkybookTheme {}
}
