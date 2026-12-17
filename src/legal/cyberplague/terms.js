// GENERATED — copied from the CyberPlague repo (src/legal/terms.js). Edit it there, then re-copy, so the
// website and the in-app text never drift apart.
// CyberPlague Terms and Conditions — single source for the in-app view and public/terms/index.html.
// Block format: ['h2'|'h3', id, text] · ['p', text] · ['ul', [items]]. Inline: **bold**, [label](url).
import { CONTACT_EMAIL, EFFECTIVE_DATE, LEGAL_VERSION, MIN_AGE, PLUS_PRICE_APPLE_US, PLUS_PRICE_GOOGLE_US, PRIVACY_URL, PUBLISHER } from './meta.js';

export const TERMS = {
  id: 'terms',
  title: 'CyberPlague — Terms and Conditions',
  shortTitle: 'Terms & Conditions',
  version: LEGAL_VERSION,
  effective: EFFECTIVE_DATE,
  intro: `These Terms and Conditions ("Terms") are an agreement between you and **${PUBLISHER}** ("we", "us" or "our"), the publisher of **CyberPlague** (the "Game"). Please read them together with our [Privacy Policy](${PRIVACY_URL}).`,
  blocks: [
    ['h2', 'acceptance', '1. Acceptance of these Terms and minimum age (13+)'],
    ['p', `By downloading, accessing or playing CyberPlague you agree to these Terms and our Privacy Policy. If you don't agree, please don't use the Game.`],
    ['p', `**You must be at least ${MIN_AGE} years old** (or the minimum age of digital consent where you live, if that is higher) to create an account or play. We ask for your birth month and year before you can continue, and players under ${MIN_AGE} can't use the Game.`],
    ['p', `If you are under 18 (or the age of legal majority where you live), you confirm that your parent or legal guardian has read and agreed to these Terms on your behalf, and that they are responsible for your use of the Game, including any purchases.`],

    ['h2', 'satire', '2. A satirical, fictional game'],
    ['p', `CyberPlague is a **fictional, satirical strategy simulation** made for entertainment and general cybersecurity awareness. All threats, companies, stock tickers, news headlines, countries' in-game behaviour and events in the Game are fictional or parody. Any resemblance to real companies or people is satirical.`],
    ['p', `Nothing in the Game is real-world hacking instruction, working malware, security advice or financial advice. The Game contains no code that can attack real systems. You agree not to use the Game, your handle or any community features to promote, plan or carry out real cyberattacks, unauthorised computer access or any other unlawful activity.`],

    ['h2', 'accounts', '3. Accounts, handles and fair play'],
    ['h3', 'sign-in', '3.1 Signing in'],
    ['p', `You sign in with a supported third-party account (**Google Sign-In** or **Sign in with Apple**) or with a **handle and password** you create in the Game. If you use a password, choose one you don't use anywhere else and keep it safe: these accounts have no email address, so we can't reset a forgotten password. You are responsible for keeping your sign-in secure and for activity on your CyberPlague account. One account per person.`],
    ['h3', 'handles', '3.2 Player handles'],
    ['ul', [
      `Handles must be 3–16 characters long and use only letters, numbers, underscores (_) or hyphens (-). A short tag (for example #3D3C) is added to keep handles unique.`,
      `Your handle is shown publicly on leaderboards. It must not contain hate speech, slurs, profanity, harassment, sexual content, extremist references, impersonation of another person or brand, or personal information such as your real name, phone number or address.`,
      `Players can report handles in the Game. We may review reports and rename, suspend or remove handles or accounts that break these rules, with or without notice.`,
    ]],
    ['h3', 'fair-play', '3.3 Fair play'],
    ['p', `Leaderboard results are checked on our servers. You agree not to:`],
    ['ul', [
      `reverse-engineer, decompile or modify the Game, except where the law allows this despite this restriction;`,
      `tamper with the simulation, submit fabricated or altered scores, or use bots, scripts or modified clients;`,
      `exploit bugs to gain an unfair advantage (please report them to us instead);`,
      `interfere with our servers, other players or the stores the Game is distributed through.`,
    ]],
    ['p', `We may remove suspicious scores and suspend accounts that break these rules.`],

    ['h2', 'ads-plus', '4. Free play, ads, virtual points and CyberPlague+'],
    ['h3', 'free-tier', '4.1 Free tier and advertising'],
    ['p', `The core Game is free. In the iOS and Android apps, the free tier is supported by third-party advertising (see our Privacy Policy for how ads work). The web version shows no ads. Rewarded ads are **always optional**: if you choose to watch one, you receive a small in-game bonus (for example +1 mutation point).`],
    ['h3', 'virtual-points', '4.2 Virtual points have no cash value'],
    ['p', `Mutation points, scores, achievements and other in-game items are part of the Game only. They have **no real-world monetary value**, can't be sold, transferred or exchanged for money or anything else, and may be reset or changed when we rebalance the Game.`],
    ['h3', 'plus', '4.3 CyberPlague+ subscription'],
    ['p', `**CyberPlague+** is a single optional monthly subscription, Apple and Google set the price from their own price tiers and show it in your local store currency before you buy, including any taxes. In the United States it is currently **${PLUS_PRICE_APPLE_US} per month** on the App Store and **${PLUS_PRICE_GOOGLE_US} per month** on Google Play; elsewhere it is the nearest tier the store offers in your country. While it is active it includes:`],
    ['ul', [
      `ad-free play;`,
      `**Defender Mode** (**coming soon**, not yet available), where you play the security side;`,
      `**private leaderboards with friends** (**coming soon**, not yet available);`,
      `other premium content we release for subscribers, such as extra scenarios and cosmetics.`,
    ]],
    ['p', `Features marked **coming soon** are not part of the Game yet, and the subscription price is not a payment for them or a promise of a release date; subscribe for what is available today. Some premium features may be released after you subscribe. The purchase screen always shows what is currently included. We may add, change or remove premium features, but we won't remove ad-free play while your subscription is active.`],
    ['h3', 'billing', '4.4 Billing, renewal and cancellation'],
    ['ul', [
      `Payment is charged to your Apple ID or Google Play account when you confirm the purchase.`,
      `**The subscription renews automatically each month** unless you cancel at least 24 hours before the end of the current period. Your account is charged for renewal within the 24 hours before the period ends.`,
      `You can manage or cancel your subscription in your App Store or Google Play account settings, or from **Profile & Settings → CyberPlague+** in the Game. Deleting the Game or your CyberPlague account does not cancel the subscription.`,
      `If you cancel, you keep CyberPlague+ until the end of the period you've paid for.`,
      `Refunds are handled by Apple or Google under their policies. Where the law gives you a right to cancel and get a refund (for example in the EU or UK), you can use it through the store.`,
      `If the price changes, the store will tell you in advance and, where required, ask for your agreement before charging the new price.`,
      `Use **Restore Purchases** in Profile & Settings to restore an active subscription on a new device.`,
    ]],

    ['h2', 'ip', '5. Intellectual property and your licence'],
    ['p', `All code, artwork, sound, user interface designs, satirical writing, names and trademarks in CyberPlague belong to ${PUBLISHER} or its licensors. We grant you a personal, non-exclusive, non-transferable, revocable licence to install and play the Game on devices you own or control, for your own non-commercial use, under these Terms and the rules of the store you got it from. You may share screenshots and your share stats for non-commercial purposes.`],

    ['h2', 'stores', '6. Apple App Store and Google Play'],
    ['p', `If you downloaded the Game from Apple's App Store: these Terms are between you and ${PUBLISHER}, not Apple; ${PUBLISHER}, not Apple, is responsible for the Game, its maintenance and support, and any claims about it (including product liability, legal compliance, consumer protection, privacy and intellectual property claims). Your licence is limited to Apple-branded devices you own or control as allowed by the Usage Rules in Apple's Media Services Terms. If the Game fails to meet an applicable warranty you may notify Apple, which may refund the purchase price (if any); Apple has no other warranty obligation. Apple and its subsidiaries are third-party beneficiaries of these Terms and may enforce them against you.`],
    ['p', `If you downloaded the Game from Google Play, the Google Play Terms of Service also apply. Google is not responsible for the Game or its content.`],

    ['h2', 'disclaimers', '7. Availability, updates and disclaimers'],
    ['p', `The Game is provided **"as is"** and **"as available"**. We don't promise it will always be available, uninterrupted or error-free. We may rebalance gameplay, change features, reset leaderboards or change or stop online services. If we decide to shut the Game down, we'll try to give reasonable notice, and we'll stop renewing subscriptions.`],

    ['h2', 'liability', '8. Limits on our liability'],
    ['p', `To the fullest extent the law allows, ${PUBLISHER} is not liable for indirect, incidental, special or consequential losses, or for lost data or profits, arising from your use of the Game. Our total liability to you for any claim about the Game is limited to the amount you paid us for CyberPlague+ in the 12 months before the claim, or US$50, whichever is greater. Nothing in these Terms limits liability that can't be limited by law, or your statutory rights as a consumer.`],

    ['h2', 'termination', '9. Suspension, termination and account deletion'],
    ['p', `You can stop playing and **delete your account at any time** in **Profile & Settings → Delete account**, or by following the steps on our [account deletion page](${PRIVACY_URL}#delete). We may suspend or close accounts that seriously or repeatedly break these Terms. If we close your account without a good reason, we'll refund the unused part of any subscription period where the store allows.`],

    ['h2', 'law', '10. Governing law and disputes'],
    ['p', `We'd rather sort out any problem informally, so please contact us first. These Terms are governed by the same laws, and disputes are handled in the same way, as set out in section 14 of the [AximoIX Terms of Service](https://aximoix.com/terms/). If you are a consumer, you keep the protection of the mandatory laws of the country where you live.`],

    ['h2', 'changes', '11. Changes to these Terms'],
    ['p', `We may update these Terms. If a change is material, we'll show the new version in the Game and ask you to accept it before you keep playing. The version number and effective date at the top show which version applies.`],

    ['h2', 'contact', '12. Contact'],
    ['p', `Questions, support or legal enquiries: **[${CONTACT_EMAIL}](mailto:${CONTACT_EMAIL})**.`],
  ],
};
