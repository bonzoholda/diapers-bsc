export interface FAQItem {
  id: string;
  category: 'general' | 'mechanics' | 'security' | 'fueler';
  question: string;
  answer: string;
}

export const FAQ_DATA: FAQItem[] = [
  // General & Philosophy
  {
    id: '1',
    category: 'general',
    question: 'Is it another shitcoin?',
    answer: 'Yes, sometimes real shit happens to me, to you, to anyone.'[cite: 1]
  },
  {
    id: '2',
    category: 'general',
    question: 'Is this a serious project?',
    answer: "No, it's a shitproject. (But it's developed seriously)."[cite: 1]
  },
  {
    id: '3',
    category: 'general',
    question: 'What is the Buy/Sell Tax on DEX?',
    answer: '0% Tax! Pure meme, zero friction trading. The only penalties or fees happen inside the dApp when you get impatient or lazy.'
  },
  
  // Mechanics & Shitpool
  {
    id: '4',
    category: 'mechanics',
    question: 'Where are the remaining 90% of supply?',
    answer: 'Inside the Shitpool controller contract. Holders of DYPR can claim shitshares every 24hrs.'[cite: 1]
  },
  {
    id: '5',
    category: 'mechanics',
    question: 'How does Premature Claim work?',
    answer: 'If you claim before your 24h timer reaches 0, you pay a 30% penalty. 50% of the penalty refills the Shitpool, and 50% is converted into Auto-LP and permanently burned to the Dead Address.'
  },
  {
    id: '6',
    category: 'mechanics',
    question: 'What is The Diaper Raid Engine (>48h Unclaimed)?',
    answer: 'If a wallet leaves their rewards unclaimed for more than 48 hours, their wallet becomes RAIDABLE by anyone. 70% of their unclaimed reward refills the Shitpool, 20% goes to the Raider as a Bounty, and 10% is burned into LP!'
  },

  // Fueler & Boosters
  {
    id: '7',
    category: 'fueler',
    question: 'How does USDT Liquidity Fueling work?',
    answer: 'Deposit min 1 USDT directly into the Fueler Vault. The contract swaps 50% to DYPR, pairs it, and MINT/BURNS 100% of the LP Token directly to the Dead Address. You get a 1.5x Multiplier Boost on your daily claim shares for 7 days!'
  },

  // Security
  {
    id: '8',
    category: 'security',
    question: 'Can this project be Rugged?',
    answer: 'No! Liquidity is 100% Protocol-Owned (POL) and all LP Tokens generated from Fueling, Premature Claims, or Raids are sent straight to address(0xdead). Nobody can pull liquidity.'
  }
];