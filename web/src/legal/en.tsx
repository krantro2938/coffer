import { OPERATOR } from "@/lib/contact";
import { Clause, Mail, To } from "./parts";
import type { LegalSet } from "./types";

const en: LegalSet = {
  updated: (date) => `Last updated ${date}`,
  footer: (
    <>
      Questions about any of this: <Mail />. See also the <To to="/terms">terms</To>, the{" "}
      <To to="/privacy">privacy policy</To>, the <To to="/dpa">data processing agreement</To> and{" "}
      <To to="/security">how the encryption works</To>.
    </>
  ),

  terms: {
    title: "Terms of service",
    intro:
      "These are the terms for using Coffer: end-to-end encrypted file sharing, upload links and private drives. By using it you agree to them.",
    body: (
      <>
        <Clause title="The service">
          <p>
            Coffer is run by {OPERATOR}. It lets you share files and notes through links (a "quick
            share", which needs no account), ask others for files with upload links, and keep them
            in a private drive (which needs an account; every account comes with a free drive).
            Everything is encrypted in your browser; see{" "}
            <To to="/security">how the encryption works</To>.
          </p>
        </Clause>

        <Clause title="Your account, your password, your keys">
          <p>
            You need a working email address to open an account, and you must be at least 18. You
            are responsible for what happens under your account and for keeping your password and
            recovery key safe.
          </p>
          <p>
            <strong>We cannot reset your password or recover your files.</strong> Your password
            unlocks your keys and never leaves your device. If you lose both your password and your
            recovery key, what you stored is gone for good, and nobody, including us, can get it
            back.
          </p>
        </Clause>

        <Clause title="Plans and payment">
          <p>
            Paid plans are not on sale yet: every drive is free for now. This section applies once
            they are.
          </p>
          <ul>
            <li>
              A drive is a subscription, billed monthly or yearly as you choose. Prices and storage
              sizes are shown before you pay, and prices include the taxes shown at checkout.
            </li>
            <li>
              Our order process is conducted by our online reseller <strong>Paddle.com</strong>, the
              merchant of record for all orders. Paddle handles payment, invoices, tax and
              payment-related questions.
            </li>
            <li>
              A plan renews automatically each period, a month or a year, until you cancel. You can
              cancel at any time in Settings; your drive then stays open until the end of the period
              you have paid for.
            </li>
            <li>
              If you move to a different plan, the difference for the rest of the period is charged
              or credited at once.
            </li>
            <li>
              If you switch between monthly and yearly billing, what is unused of the period you
              have paid for is credited against the new one, which starts at once. The amount is
              shown before you confirm.
            </li>
            <li>
              If we change the price of your plan we will tell you by email at least 7 days ahead.
              The new price applies from your first renewal after that notice, never to a period you
              have already paid for, so you can always cancel first.
            </li>
            <li>
              Some accounts are opened by invitation on terms agreed with us, such as a personal
              price, a free trial or storage at no charge for a time. Those terms apply in place of
              the listed plans.
            </li>
          </ul>
        </Clause>

        <Clause id="refunds" title="Refunds">
          <p>
            You can cancel within 14 days of your first payment and get it back in full: write to{" "}
            <Mail /> or ask Paddle directly. This is the withdrawal period consumer law gives you
            and that Paddle, as the seller of record, applies to every order, and it applies to a
            yearly payment in the same way. Renewals and periods already begun are not refunded,
            except where the law gives you that right. Refunds are issued through Paddle.
          </p>
        </Clause>

        <Clause title="When a plan ends">
          <p>
            If your plan ends, through cancellation or a payment that does not go through, your
            drive becomes read-only and your share links stop working. You can still download and
            delete your files. We email you when this happens and again a week before the end of a
            30-day grace period. After that the files, folders and links in the drive are
            permanently deleted. Your account remains, and you can pick a plan and start again.
          </p>
        </Clause>

        <Clause title="Quick shares">
          <p>
            Quick shares are free, limited in size and number of files, and temporary: they are
            deleted when they expire, are used up, or are cancelled. Do not rely on a quick share as
            the only copy of anything.
          </p>
        </Clause>

        <Clause title="What you may not do">
          <p>You may not use Coffer to store or share:</p>
          <ul>
            <li>malware, or anything meant to damage or break into systems;</li>
            <li>phishing, scams or other fraud;</li>
            <li>
              material that sexually exploits children, or any other content that is illegal to
              possess or distribute;
            </li>
            <li>content that infringes someone else's copyright or other rights;</li>
            <li>other people's private information shared to harass or harm them.</li>
          </ul>
          <p>
            You may also not try to disrupt the service, get around its limits, resell it without
            our agreement, or use it to send spam.
          </p>
        </Clause>

        <Clause title="Reports and enforcement">
          <p>
            We cannot look inside what is stored. Anyone holding a link can report it from the
            link's page, and may give us the link's key so that we can review it. Rights holders and
            authorities can also write to <Mail />. When a report is credible we may remove the
            link, delete the file, or suspend or close the account behind it, without notice where
            the matter is serious. If you think we got it wrong, write to us and we will look again.
          </p>
        </Clause>

        <Clause title="Your content">
          <p>
            What you store remains yours. You give us only the permission needed to store and
            transmit it, in encrypted form, as the service requires.
          </p>
        </Clause>

        <Clause title="Availability and your own copies">
          <p>
            We work to keep Coffer available and your data intact, but we do not promise
            uninterrupted service, and no storage is immune to failure. Keep your own copy of
            anything you cannot afford to lose.
          </p>
        </Clause>

        <Clause title="Closing an account">
          <p>
            You can delete your account at any time in Settings; this cancels your plan and
            permanently deletes everything in it. We may suspend or close an account that breaks
            these terms. If we stop offering Coffer altogether we will give paying customers at
            least 30 days' notice to download their files and will refund any period paid for but
            not provided.
          </p>
        </Clause>

        <Clause title="Liability">
          <p>
            Coffer is provided as it is. To the extent the law allows, we are not liable for
            indirect or consequential loss, or for data lost because a password and recovery key
            were lost, and our total liability to you is limited to what you paid us in the 12
            months before the claim. Nothing here limits rights that the law says cannot be limited,
            including your rights as a consumer.
          </p>
        </Clause>

        <Clause title="Changes to these terms">
          <p>
            We may update these terms. If a change matters we will tell account holders by email at
            least 7 days before it applies. If you do not agree, you can cancel before then.
          </p>
        </Clause>

        <Clause title="Contact">
          <p>
            Coffer is run by {OPERATOR}. For support, privacy requests and reports: <Mail />.
          </p>
        </Clause>
      </>
    ),
  },

  privacy: {
    title: "Privacy policy",
    intro:
      "Coffer is built so that we cannot read what you store or share. This page says what we do hold, why, where it is, who else touches it and how long it is kept.",
    body: (
      <>
        <Clause title="Who is responsible">
          <p>
            Coffer is run by {OPERATOR}, who is responsible for the personal data described on this
            page (the controller, in the words of the GDPR). Write to <Mail /> for anything on this
            page, including the requests under "Your rights".
          </p>
          <p>
            For the files your clients and others send you through Coffer, the roles are the other
            way round: you are the controller and we are your processor, under the{" "}
            <To to="/dpa">data processing agreement</To>.
          </p>
        </Clause>

        <Clause title="What we cannot see">
          <p>
            Files, notes, file names, folder names and the keys that unlock them are encrypted in
            your browser before they reach us. We store the result, which is unreadable without your
            password or the secret in a share link. We do not have your password and cannot reset
            it, recover your files or hand their contents to anyone, because we never hold them in
            readable form.
          </p>
          <p>
            The one exception is a share link you create as "short link only" without a password: to
            make such a link work we keep its key, so its contents are not end-to-end encrypted. The
            app says so when you choose it.
          </p>
        </Clause>

        <Clause title="What we hold about an account">
          <ul>
            <li>
              <strong>Your email address</strong>, to sign you in, send codes, tell you about your
              plan and, unless you turn it off in Settings, tell you when files arrive through your
              links. If you choose to, it is shown on the page of an upload link you make, so the
              person uploading knows who is asking.
            </li>
            <li>
              <strong>Sign-in material</strong>: a hash derived from your password on your device
              (never the password), and your encryption keys in sealed form.
            </li>
            <li>
              <strong>Your encrypted files and folders</strong>, with their sizes, counts and dates.
              Sizes are how we apply storage limits.
            </li>
            <li>
              <strong>Plan details</strong>: which plan you are on, whether it is paid up, renewal
              and end dates, and the customer and subscription references our payment provider gives
              us. We never receive your card number.
            </li>
            <li>
              <strong>Sessions</strong>: a hashed token for each device you are signed in on, the
              browser's name and when it was last used.
            </li>
            <li>
              <strong>Your language</strong>, so emails arrive in it.
            </li>
            <li>
              <strong>If you sign in with Google</strong>: the email address Google confirms and
              Google's identifier for your account. Nothing else from your Google account.
            </li>
          </ul>
        </Clause>

        <Clause title="Quick shares without an account">
          <p>
            A quick share needs no account. We store the encrypted files until the expiry you choose
            (seven days at most), then delete them. The list of shares you made lives only in your
            browser, sealed with a key that stays there, so that you can cancel them.
          </p>
        </Clause>

        <Clause title="Where your data is">
          <p>
            Our server, the encrypted files and the backups of the account database are in Russia,
            in a data centre of Timeweb Cloud. If you are in the European Economic Area or the
            United Kingdom, this means your account data is transferred to a country the European
            Commission has not recognised as offering an adequate level of data protection.
          </p>
          <p>
            Your files are protected wherever they are kept: they are encrypted in your browser, and
            the server, like anyone with access to it, only ever holds them as ciphertext. What can
            be read there is the account data listed above. Emails go out through Resend in the
            United States.
          </p>
        </Clause>

        <Clause title="Network data and logs">
          <p>
            We use your IP address in memory to limit repeated attempts (sign-ins, link opening,
            uploads, reports). The application does not write it to its database. Our web server may
            keep short-lived technical logs for security and troubleshooting.
          </p>
        </Clause>

        <Clause title="Counting visits">
          <p>
            We count visits to our pages and a short list of actions, such as opening a share
            dialog, making an upload link or pressing a button on the home page, with Umami, a tool
            we host ourselves on our own domain. It sets no cookies and stores nothing in your
            browser, and it is not shared with anyone.
          </p>
          <p>
            It receives the kind of page you are on ("a share link", "the drive", "the home page"),
            never the address of a link, a file name, a key or anything you store. For the public
            pages it also receives the website that sent you there, with its path. It also receives
            your browser's language and screen size, and, as any server does, your IP address and
            browser string, from which it works out a country, browser and device type and an
            anonymous visit identifier that changes regularly; it does not keep the address itself.
            Nothing is sent from the admin console or the payment page, and nothing at all when your
            browser says Do Not Track or Global Privacy Control.
          </p>
        </Clause>

        <Clause title="Cookies and browser storage">
          <p>
            We use no advertising cookies and no third-party trackers. We use only what the app
            needs to work:
          </p>
          <ul>
            <li>
              a session cookie while you are signed in, and short-lived cookies during a Google
              sign-in;
            </li>
            <li>a cookie remembering your language;</li>
            <li>
              storage in your browser for your theme, your list of quick shares and, only if you
              choose "stay unlocked on this device", your key in a form that cannot be exported.
            </li>
          </ul>
        </Clause>

        <Clause title="Abuse reports">
          <p>
            If you report a link we keep what you tell us: the reason, your description, your email
            if you give one, and the link's key if you choose to send it so that a reviewer can open
            the link. We use this only to assess the report.
          </p>
        </Clause>

        <Clause title="Waiting list for paid plans">
          <p>
            If you leave your email on the pricing section we keep it, with your language and when
            you left it, to send you one email when the paid plans open. We use it for nothing else.
            Write to us to be removed sooner.
          </p>
        </Clause>

        <Clause title="Who else handles your data">
          <ul>
            <li>
              <strong>Timeweb Cloud</strong>, Russia, provides our server. It holds the account data
              described above and stores the encrypted files, which it only ever has as ciphertext.
            </li>
            <li>
              <strong>Hetzner Online</strong>, Germany: for a transition period after our move,
              passes on connections that still arrive at our former address. It stores none of your
              data.
            </li>
            <li>
              <strong>Paddle</strong> sells the plans as merchant of record and processes payments.
              It receives your email address and the payment details you enter on its form, and
              handles tax and invoices under its own privacy policy.
            </li>
            <li>
              <strong>Resend</strong>, United States, delivers our emails. It receives your email
              address and the message.
            </li>
            <li>
              <strong>Google</strong>, only if you choose to sign in with Google.
            </li>
          </ul>
          <p>We do not sell personal data and do not share it for advertising.</p>
        </Clause>

        <Clause title="How long we keep it">
          <ul>
            <li>
              Account data: until you delete your account, which you can do at any time in Settings.
              Deleting it removes your files, folders, links and plan.
            </li>
            <li>A sign-up whose email is never confirmed: removed after one day.</li>
            <li>
              The waiting list: deleted once the email saying the paid plans are open has gone out.
            </li>
            <li>
              A drive whose plan has ended: read-only for 30 days, with two warnings by email, then
              its files, folders and links are deleted. The account itself stays until you delete
              it.
            </li>
            <li>Quick shares: until they expire, are used up, or you cancel them.</li>
            <li>
              Backups: daily copies of the account database are kept for 14 days, so deleted account
              records can persist in a backup for that long. Deleted files are removed from storage
              straight away.
            </li>
            <li>
              Abuse reports and the record of what was done about them: kept while they are needed
              to handle repeat abuse and disputes.
            </li>
          </ul>
        </Clause>

        <Clause title="Why we are allowed to use it">
          <p>
            We process account and plan data to provide the service you signed up for; network data
            and abuse reports to keep the service secure and lawful, which is our legitimate
            interest; and billing records as the law requires.
          </p>
        </Clause>

        <Clause title="Your rights">
          <p>
            You can ask for a copy of the personal data we hold about you, have it corrected or
            deleted, object to how we use it, or ask us to restrict it. Write to <Mail />. If you
            are in the European Economic Area or the United Kingdom you can also complain to your
            data protection authority. Bear in mind that we can only give you what we hold: we
            cannot decrypt your files for you.
          </p>
        </Clause>

        <Clause title="Requests from authorities">
          <p>
            If we are lawfully required to hand over data, we can only provide what is listed on
            this page: account details and encrypted files that we cannot read.
          </p>
        </Clause>

        <Clause title="Children">
          <p>
            Accounts are for adults. Coffer is not meant for anyone under 18, and we do not
            knowingly hold their data.
          </p>
        </Clause>

        <Clause title="Changes">
          <p>
            If we change this policy in a way that matters we will say so on this page and, for
            account holders, by email before it takes effect.
          </p>
        </Clause>
      </>
    ),
  },

  dpa: {
    title: "Data processing agreement",
    intro:
      "When you collect documents from your clients through Coffer, you decide what is collected and why, and we store it for you. Under the GDPR that makes you the controller and us your processor, and the law asks for an agreement between us. This is it. It applies automatically, with nothing to sign.",
    body: (
      <>
        <Clause title="Who the parties are">
          <p>
            The <strong>controller</strong> is you: the business or professional with a Coffer
            account who uses it to receive, keep or send personal data about other people, such as
            clients, candidates or tenants.
          </p>
          <p>
            The <strong>processor</strong> is Coffer, run by {OPERATOR}. Write to <Mail /> for
            anything in this agreement.
          </p>
          <p>
            This agreement is part of the <To to="/terms">terms</To>. Where the two disagree about
            personal data you process through Coffer, this agreement wins. If you need a copy signed
            by both parties for your records, write to us and we will send one.
          </p>
        </Clause>

        <Clause title="What we process, and why">
          <ul>
            <li>
              <strong>Subject matter and purpose:</strong> storing and transmitting the files, notes
              and messages that you and the people you send links to upload, so that you can
              receive, keep and share them.
            </li>
            <li>
              <strong>Duration:</strong> for as long as you have an account, and then until deletion
              as described under "When it ends".
            </li>
            <li>
              <strong>People concerned:</strong> whoever your files are about, typically your
              clients, candidates, tenants, students or staff, and the people who upload through
              your links.
            </li>
            <li>
              <strong>Kinds of data:</strong> whatever you choose to collect. This can include
              identity documents, financial records and, if you collect them, special categories of
              data such as health records. We cannot see which, because it is encrypted.
            </li>
          </ul>
        </Clause>

        <Clause title="What we can and cannot read">
          <p>
            Files, notes, file names, folder names, request titles and the messages uploaders write
            are encrypted in the browser before they reach us, with keys we do not have. We cannot
            read them, and so cannot use, disclose or hand them over in readable form, whatever we
            are asked.
          </p>
          <p>
            What we can see is listed in the <To to="/privacy">privacy policy</To>: your account's
            email address, the size and time of each upload, how often a link is opened, and IP
            addresses in short-lived logs. The one exception to the encryption is a share link you
            create as "short link only" without a password, whose key we hold; the app says so when
            you choose it.
          </p>
        </Clause>

        <Clause title="What we promise">
          <ul>
            <li>
              We process the data only to provide Coffer to you, as you instruct by using it, and
              for no purpose of our own.
            </li>
            <li>
              Anyone who works on Coffer for us is bound to confidentiality. In practice nobody can
              read your content, because the keys stay with you.
            </li>
            <li>
              We keep the security measures described on the <To to="/security">security page</To>{" "}
              in place: end-to-end encryption, encryption in transit, sign-in that never sends your
              password, rate limits, and the deletion of expired data. We do not weaken them without
              telling you.
            </li>
            <li>
              We help you answer requests from the people your data is about, as far as we can.
              Since we cannot read the content, you are the one who can find, export or delete a
              specific person's documents; we can delete whole items or your account on request.
            </li>
            <li>
              If we become aware of a breach of the data we hold for you, we tell you without undue
              delay, and in any case within 48 hours, with what we know.
            </li>
            <li>
              We give you the information you need to show that this agreement is being kept, and
              answer reasonable questions about it. The code that does the encryption is open
              source, so you or an auditor can check it.
            </li>
          </ul>
        </Clause>

        <Clause title="Who else is involved">
          <p>You agree that we use these subprocessors:</p>
          <ul>
            <li>
              <strong>Timeweb Cloud</strong>, Russia: provides the server, which holds account data
              and stores the encrypted files. It only ever receives the files as ciphertext.
            </li>
            <li>
              <strong>Hetzner Online</strong>, Germany: for a transition period after our move,
              passes on connections that still arrive at our former address. It stores nothing.
            </li>
            <li>
              <strong>Resend</strong>, United States: sends our emails, such as sign-in codes and
              the email telling you files have arrived. It receives your email address and the
              message, never your files. Transfers rely on the European Commission's standard
              contractual clauses.
            </li>
          </ul>
          <p>
            Russia has no adequacy decision from the European Commission. What is kept there of the
            data you collect is ciphertext, encrypted with keys that neither we nor Timeweb Cloud
            have; the readable account data is limited to what the privacy policy lists.
          </p>
          <p>
            We tell you by email at least 30 days before adding or replacing a subprocessor. If you
            object, you can close your account before the change takes effect. We bind each
            subprocessor to data protection terms at least as strict as these.
          </p>
        </Clause>

        <Clause title="When it ends">
          <p>
            You can download your files and delete them, or your whole account, at any time.
            Deleting an account removes its files, folders and links from storage straight away;
            copies of the account database in our backups expire within 14 days. Your files are
            never in our backups in readable form.
          </p>
        </Clause>

        <Clause title="Your side">
          <p>
            You are responsible for having a lawful basis to collect what you collect, for telling
            the people concerned, and for keeping your password and recovery key safe. If both are
            lost, nobody, including us, can recover the data.
          </p>
        </Clause>
      </>
    ),
  },
};

export default en;
