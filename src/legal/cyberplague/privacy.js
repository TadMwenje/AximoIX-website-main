// GENERATED — copied from the CyberPlague repo (src/legal/privacy.js). Edit it there, then re-copy, so the
// website and the in-app text never drift apart.
// CyberPlague Privacy Policy — single source for the in-app view and public/privacy/index.html.
// Block format: ['h2'|'h3', id, text] · ['p', text] · ['ul', [items]]. Inline: **bold**, [label](url).
import { CONTACT_EMAIL, EFFECTIVE_DATE, LEGAL_VERSION, MIN_AGE, PUBLISHER, TERMS_URL } from './meta.js';

export const PRIVACY = {
  id: 'privacy',
  title: 'CyberPlague — Privacy Policy',
  shortTitle: 'Privacy Policy',
  version: LEGAL_VERSION,
  effective: EFFECTIVE_DATE,
  intro: `This policy explains what **${PUBLISHER}** collects when you play **CyberPlague** on iOS, Android or the web, why, who we share it with and the choices you have. It works alongside our [Terms and Conditions](${TERMS_URL}).`,
  blocks: [
    ['h2', 'summary', '1. The short version'],
    ['ul', [
      `Sign in with Google or Apple, or with a handle and password. We store passwords only as a one-way hash, never in readable form.`,
      `We never store your date of birth. We only keep the result of the age check.`,
      `Ads are **non-personalised by default**, and personalised ads are only possible if you are 18+ and opt in.`,
      `Your handle and scores are public on leaderboards. Your email address never is.`,
      `You can delete your account in the Game at any time.`,
      `We don't sell your personal information.`,
    ]],

    ['h2', 'collect', '2. What we collect'],
    ['h3', 'collect-account', '2.1 Account and sign-in'],
    ['ul', [
      `**If you create a handle and password:** your handle and a one-way hash of your password (bcrypt). We never see or store the password itself, and these accounts have no email address.`,
      `**From Google or Apple:** a unique account identifier, your email address (Apple may give us a private relay address instead) and, if you share it, your name. We use your name only on your device to suggest a handle; we don't store it on our servers.`,
      `**Your handle and tag** (for example Wraith#3D3C).`,
      `**Session tokens** that keep you signed in, stored on your device and, in hashed form, on our servers.`,
    ]],
    ['h3', 'collect-age', '2.2 Age check and consent record'],
    ['p', `Before you can sign in, we ask for your birth month and year. The calculation happens **on your device**; we only keep whether you passed the ${MIN_AGE}+ check and whether you are under 18 (an "age band"), never the date itself. If you are under ${MIN_AGE}, we store a block flag on your device so the check can't be retried straight away. We also keep a record of which version of the Terms and Privacy Policy you accepted, when, and your ad preference.`],
    ['h3', 'collect-game', '2.3 Gameplay'],
    ['p', `Results of completed operations (threat type, weeks survived, infection, market and panic levels, mutation points, counter-hacks and similar statistics), achievements, leaderboard entries, friends you add for private leaderboards, and reports you make about other players' handles. Settings such as volume and default speed stay on your device.`],
    ['h3', 'collect-purchases', '2.4 Purchases'],
    ['p', `If you subscribe to CyberPlague+, Apple or Google send us the transaction or purchase token, product, purchase and expiry dates and subscription status so we can unlock premium features. **We never receive your card or bank details**; payments are handled entirely by Apple or Google.`],
    ['h3', 'collect-technical', '2.5 Technical data'],
    ['p', `Our servers log your IP address, device type, operating system, app version and request times to keep the service running and secure and to prevent cheating.`],

    ['h2', 'ads', '3. Ads, consent and tracking'],
    ['p', `The free iOS and Android apps show ads served by **Google AdMob**. CyberPlague+ subscribers and the web version see no ads. To serve, count and protect ads against fraud, Google's software in the app receives your IP address, device and app information, ad interactions and, on Android, your device's advertising ID. Google handles this under its own [privacy policy](https://policies.google.com/privacy).`],
    ['ul', [
      `**Non-personalised by default.** Ads are requested as non-personalised unless you turn on personalised ads.`,
      `**Personalised ads are optional and 18+ only.** Players aged 13–17 always get non-personalised, teen-appropriate ads, and we tell Google to treat their requests as under the age of consent.`,
      `**EEA, UK and Switzerland:** we use Google's User Messaging Platform to collect your consent before any ad is requested, as required by law.`,
      `**iPhone and iPad:** we only ask for permission to track (App Tracking Transparency) if you turn on personalised ads. If you say no, ads stay non-personalised.`,
      `You can change your choice at any time in **Profile & Settings → Consent preferences**.`,
    ]],
    ['p', `**Analytics:** CyberPlague doesn't currently use any third-party analytics service. If we add one, it will follow your preference and we'll update this policy first.`],

    ['h2', 'use', '4. How we use your information'],
    ['ul', [
      `to create and run your account, sign you in and keep you signed in;`,
      `to run the Game, save results and show leaderboards and achievements;`,
      `to check scores for cheating and review reports about offensive handles;`,
      `to provide and restore CyberPlague+;`,
      `to show ads in the free tier, following your consent choices;`,
      `to answer support requests, keep the service secure and meet legal obligations.`,
    ]],
    ['p', `Legal bases (for players in the EEA/UK): performing our contract with you (running the Game and your subscription), your consent (personalised ads, which you can withdraw at any time), our legitimate interests (security, fair play, non-personalised ads in the free tier, improving the Game) and legal obligations.`],

    ['h2', 'share', '5. Who we share it with'],
    ['ul', [
      `**Service providers** who host our servers, database and network (such as Render and Cloudflare), only to provide those services to us;`,
      `**Google and Apple**, when you sign in with them, buy through their stores, or (Google AdMob) when ads are shown;`,
      `**other players**, who can see your handle, tag, scores and achievements on leaderboards (friends-only leaderboards are visible to the friends you add);`,
      `**authorities**, when the law requires it, or to protect players and the Game.`,
    ]],
    ['p', `We don't sell your personal information. If you turn on personalised ads, the ad data described in section 3 may count as "sharing" for cross-context behavioural advertising under California law; turning personalised ads off stops that.`],

    ['h2', 'retention', '6. How long we keep it'],
    ['ul', [
      `Account, gameplay and leaderboard data: until you delete your account.`,
      `Server logs: up to 30 days.`,
      `Purchase records: as long as tax and accounting law requires, separated from your game profile.`,
      `Backups: deleted data leaves our backups within a further 30 days.`,
    ]],

    ['h2', 'delete', '7. Deleting your account'],
    ['p', `You can delete your CyberPlague account and its data at any time:`],
    ['ul', [
      `**In the Game:** Profile & Settings → **Delete account**. This removes your profile, handle, runs, achievements, leaderboard entries, friends and consent records from our servers, and clears your session from the device.`,
      `**Without the app:** email **[${CONTACT_EMAIL}](mailto:${CONTACT_EMAIL}?subject=CyberPlague%20account%20deletion)** with "CyberPlague account deletion" in the subject, from the email address linked to your Google or Apple sign-in (or, for a handle-and-password account, from any address, including your handle#tag and the date you created it), and include your handle#tag if you know it. We'll confirm the request and delete the account within 30 days.`,
    ]],
    ['p', `Deleting your account **doesn't cancel CyberPlague+**. Cancel it in your App Store or Google Play subscriptions first. If you used Sign in with Apple, you can also stop using Apple ID with CyberPlague in your Apple ID settings.`],

    ['h2', 'rights', '8. Your rights'],
    ['p', `Depending on where you live (for example under the GDPR or UK GDPR, California and other US state privacy laws, or Zimbabwe's Cyber and Data Protection Act), you may have the right to access, correct, delete or receive a copy of your data, to object to or restrict some uses, to withdraw consent, and to opt out of "sharing" for targeted advertising. Contact us to use these rights; we won't treat you differently for doing so. You can also complain to your local data protection authority.`],

    ['h2', 'children', '9. Children and teens'],
    ['p', `CyberPlague is rated for players aged **${MIN_AGE} and over**. We don't knowingly collect personal information from children under ${MIN_AGE}. Our age check blocks younger players before any sign-in or data collection. If you believe a child under ${MIN_AGE} has given us information, contact us and we'll delete it. Players aged 13–17 only receive non-personalised ads.`],

    ['h2', 'security', '10. Security and international transfers'],
    ['p', `We use encryption in transit (HTTPS), hashed session tokens, verified Google and Apple sign-in tokens and access controls to protect your data. No system is perfectly secure, so please tell us if you spot a problem. Our providers may process data in the United States and other countries; where required, we use appropriate safeguards such as standard contractual clauses.`],

    ['h2', 'changes', '11. Changes to this policy'],
    ['p', `If we make a material change, we'll show the updated policy in the Game and, where required, ask for your consent again. The version and effective date at the top show the current version.`],

    ['h2', 'contact', '12. Contact'],
    ['p', `${PUBLISHER} is the controller of your personal information for CyberPlague. Questions or requests: **[${CONTACT_EMAIL}](mailto:${CONTACT_EMAIL})**.`],
  ],
};
