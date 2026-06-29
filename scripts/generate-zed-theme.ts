import darkPartyZed from '../src/themes/zed';
import { writeFileToThemeDirectory } from '../src/utils';

writeFileToThemeDirectory(
  'dark-party-zed.json',
  JSON.stringify(darkPartyZed, null, 2)
);
