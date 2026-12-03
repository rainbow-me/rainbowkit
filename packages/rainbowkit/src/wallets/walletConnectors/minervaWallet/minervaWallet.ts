import {
  getInjectedConnector,
  hasInjectedProvider,
} from '../../getInjectedConnector';
import type { Wallet } from '../../Wallet';

export const minervaWallet = (): Wallet => ({
  id: 'minerva',
  name: 'Minerva Wallet',
  rdns: 'build.minerva.wallet',
  iconUrl: async () => (await import('./minervaWallet.svg')).default,
  iconBackground: '#06071a',
  installed: hasInjectedProvider({ namespace: 'minerva' }),
  downloadUrls: {
    chrome:
      'https://chromewebstore.google.com/detail/minerva-wallet/iegidkffkmhmbmdhckcgdcphjkakjjno',
    browserExtension: 'https://minervachain.org',
  },
  extension: {
    instructions: {
      learnMoreUrl: 'https://minervachain.org',
      steps: [
        {
          description: 'wallet_connectors.minerva.extension.step1.description',
          step: 'install',
          title: 'wallet_connectors.minerva.extension.step1.title',
        },
        {
          description: 'wallet_connectors.minerva.extension.step2.description',
          step: 'create',
          title: 'wallet_connectors.minerva.extension.step2.title',
        },
        {
          description: 'wallet_connectors.minerva.extension.step3.description',
          step: 'refresh',
          title: 'wallet_connectors.minerva.extension.step3.title',
        },
      ],
    },
  },
  createConnector: getInjectedConnector({ namespace: 'minerva' }),
});
