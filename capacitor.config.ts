import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'io.ionic.starter',
  appName: 'familyFeasts',
  "ios": {
		"scheme": "familyFeasts"
	},
  webDir: 'dist'
};

export default config;
