import { createContext, useContext } from 'react';
import { useWindowDimensions } from 'react-native';

export const TextScaleContext = createContext(1);

/** The reader's text-size setting, nudged up a little on tablets. */
export function useTextScale() {
  const scale = useContext(TextScaleContext);
  const { width } = useWindowDimensions();
  return scale * (width >= 700 ? 1.08 : 1);
}
