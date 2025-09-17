import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Privacy Policy - Your English Is Good",
  description:
    "Comprehensive Privacy Policy for Your English Is Good App - Fully compliant with international privacy laws, Google AdMob, and Play Store policies",
}

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <h1 className="text-3xl font-bold text-primary mb-8">Privacy Policy</h1>

        <div className="prose prose-lg max-w-none text-foreground">
          <p className="text-muted-foreground mb-6">Last updated: December 9, 2023</p>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-primary mb-4">Introduction</h2>
            <p className="mb-4">
              Your English Is Good ("we," "our," or "us") is committed to protecting and respecting your privacy. This
              Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our
              mobile application and related services (collectively, the "Service").
            </p>
            <p className="mb-4">
              This policy complies with applicable privacy laws including the General Data Protection Regulation (GDPR),
              California Consumer Privacy Act (CCPA), and other international privacy regulations. By using our Service,
              you consent to the data practices described in this policy.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-primary mb-4">1. Information We Collect and Legal Basis</h2>
            <p className="mb-4">
              We collect information to provide and improve our educational services. The legal basis for processing
              includes:
            </p>

            <h3 className="text-xl font-semibold text-primary mb-3">1.1 Information You Provide Directly</h3>
            <ul className="list-disc pl-6 mb-4">
              <li>Account information (if you create an account)</li>
              <li>Learning preferences and progress data</li>
              <li>Feedback and communications with us</li>
              <li>Support requests and correspondence</li>
            </ul>

            <h3 className="text-xl font-semibold text-primary mb-3">1.2 Information Collected Automatically</h3>
            <ul className="list-disc pl-6 mb-4">
              <li>Device information (device type, operating system, unique device identifiers, IP address)</li>
              <li>Usage data (app interactions, game progress, time spent, features used)</li>
              <li>Advertising identifiers (Google Advertising ID, Apple IDFA)</li>
              <li>Technical data (crash reports, performance metrics, error logs)</li>
              <li>Location data (general location based on IP address, precise location only with consent)</li>
            </ul>

            <h3 className="text-xl font-semibold text-primary mb-3">1.3 Legal Basis for Processing</h3>
            <ul className="list-disc pl-6 mb-4">
              <li>
                <strong>Legitimate Interest:</strong> To provide, maintain, and improve our services
              </li>
              <li>
                <strong>Consent:</strong> For personalized advertising and optional features
              </li>
              <li>
                <strong>Contract Performance:</strong> To fulfill our obligations under our terms of service
              </li>
              <li>
                <strong>Legal Obligation:</strong> To comply with applicable laws and regulations
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-primary mb-4">2. How We Use Your Information</h2>
            <p className="mb-4">We process your information for the following purposes:</p>

            <h3 className="text-xl font-semibold text-primary mb-3">2.1 Service Provision</h3>
            <ul className="list-disc pl-6 mb-4">
              <li>Provide and maintain our educational services and features</li>
              <li>Personalize your learning experience and track progress</li>
              <li>Process transactions and manage your account</li>
              <li>Provide customer support and respond to inquiries</li>
            </ul>

            <h3 className="text-xl font-semibold text-primary mb-3">2.2 Service Improvement</h3>
            <ul className="list-disc pl-6 mb-4">
              <li>Analyze usage patterns to improve app functionality</li>
              <li>Conduct research and development for new features</li>
              <li>Monitor and analyze trends and usage statistics</li>
              <li>Detect, prevent, and address technical issues</li>
            </ul>

            <h3 className="text-xl font-semibold text-primary mb-3">2.3 Legal and Security</h3>
            <ul className="list-disc pl-6 mb-4">
              <li>Ensure app security and prevent fraud or abuse</li>
              <li>Comply with legal obligations and law enforcement requests</li>
              <li>Protect our rights, property, and safety</li>
              <li>Enforce our terms of service and policies</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-primary mb-4">3. Advertising and Third-Party Services</h2>

            <h3 className="text-xl font-semibold text-primary mb-3">3.1 Google AdMob</h3>
            <p className="mb-4">
              Our app uses Google AdMob to display advertisements. AdMob is a Google service that may collect and
              process data to provide personalized advertising experiences.
            </p>

            <h4 className="text-lg font-semibold text-primary mb-2">Data Collected by AdMob:</h4>
            <ul className="list-disc pl-6 mb-4">
              <li>Advertising identifiers (Google Advertising ID, Apple IDFA)</li>
              <li>Device information (device type, OS version, screen size)</li>
              <li>IP address and general location data</li>
              <li>App usage and interaction data</li>
              <li>Ad interaction data (views, clicks, conversions)</li>
            </ul>

            <h4 className="text-lg font-semibold text-primary mb-2">Your Advertising Choices:</h4>
            <ul className="list-disc pl-6 mb-4">
              <li>
                <strong>Android:</strong> Settings &gt; Google &gt; Ads &gt; Opt out of Ads Personalization
              </li>
              <li>
                <strong>iOS:</strong> Settings &gt; Privacy &gt; Apple Advertising &gt; Limit Ad Tracking
              </li>
              <li>
                <strong>Google Ad Settings:</strong> Visit adssettings.google.com to manage preferences
              </li>
              <li>
                <strong>Digital Advertising Alliance:</strong> Visit optout.aboutads.info for additional options
              </li>
            </ul>

            <h3 className="text-xl font-semibold text-primary mb-3">3.2 Analytics Services</h3>
            <p className="mb-4">
              We may use third-party analytics services to understand app usage and improve our services. These services
              may collect device information, usage patterns, and performance data.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-primary mb-4">4. Data Sharing and Disclosure</h2>
            <p className="mb-4">
              We do not sell, rent, or trade your personal information to third parties for their marketing purposes. We
              may share your information in the following limited circumstances:
            </p>

            <h3 className="text-xl font-semibold text-primary mb-3">4.1 Service Providers</h3>
            <ul className="list-disc pl-6 mb-4">
              <li>Google AdMob for advertising services</li>
              <li>Analytics providers for usage analysis</li>
              <li>Cloud storage providers for data hosting</li>
              <li>Customer support platforms</li>
            </ul>

            <h3 className="text-xl font-semibold text-primary mb-3">4.2 Legal Requirements</h3>
            <ul className="list-disc pl-6 mb-4">
              <li>To comply with applicable laws, regulations, or legal processes</li>
              <li>To respond to lawful requests from public authorities</li>
              <li>To protect our rights, property, or safety</li>
              <li>To investigate potential violations of our terms</li>
            </ul>

            <h3 className="text-xl font-semibold text-primary mb-3">4.3 Business Transfers</h3>
            <p className="mb-4">
              In the event of a merger, acquisition, or sale of assets, your information may be transferred as part of
              that transaction, subject to equivalent privacy protections.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-primary mb-4">5. Children's Privacy (COPPA Compliance)</h2>
            <p className="mb-4">
              Our app is designed for users of all ages, including children. We are committed to complying with the
              Children's Online Privacy Protection Act (COPPA) and similar international regulations.
            </p>

            <h3 className="text-xl font-semibold text-primary mb-3">5.1 Information from Children Under 13</h3>
            <ul className="list-disc pl-6 mb-4">
              <li>
                We do not knowingly collect personal information from children under 13 without verifiable parental
                consent
              </li>
              <li>If we learn we have collected information from a child under 13, we will delete it promptly</li>
              <li>Parents can review, delete, or refuse further collection of their child's information</li>
            </ul>

            <h3 className="text-xl font-semibold text-primary mb-3">5.2 Parental Rights</h3>
            <p className="mb-4">
              Parents have the right to review their child's personal information, direct us to delete it, and refuse to
              allow further collection. Contact us at webmaster.tsuyoshi@gmail.com for assistance.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-primary mb-4">6. Data Security and Retention</h2>

            <h3 className="text-xl font-semibold text-primary mb-3">6.1 Security Measures</h3>
            <p className="mb-4">We implement industry-standard security measures to protect your information:</p>
            <ul className="list-disc pl-6 mb-4">
              <li>Encryption of data in transit and at rest</li>
              <li>Regular security assessments and updates</li>
              <li>Access controls and authentication mechanisms</li>
              <li>Secure data centers and infrastructure</li>
              <li>Employee training on data protection practices</li>
            </ul>

            <h3 className="text-xl font-semibold text-primary mb-3">6.2 Data Retention</h3>
            <p className="mb-4">
              We retain your information only as long as necessary for the purposes outlined in this policy:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>Account data: Until account deletion or 3 years of inactivity</li>
              <li>Usage data: Up to 2 years for analytics purposes</li>
              <li>Support communications: Up to 3 years</li>
              <li>Legal compliance data: As required by applicable law</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-primary mb-4">7. Your Privacy Rights</h2>
            <p className="mb-4">
              Depending on your location, you may have the following rights regarding your personal information:
            </p>

            <h3 className="text-xl font-semibold text-primary mb-3">7.1 Universal Rights</h3>
            <ul className="list-disc pl-6 mb-4">
              <li>
                <strong>Access:</strong> Request copies of your personal data
              </li>
              <li>
                <strong>Correction:</strong> Request correction of inaccurate or incomplete data
              </li>
              <li>
                <strong>Deletion:</strong> Request deletion of your personal data
              </li>
              <li>
                <strong>Portability:</strong> Request transfer of your data to another service
              </li>
              <li>
                <strong>Objection:</strong> Object to processing based on legitimate interests
              </li>
            </ul>

            <h3 className="text-xl font-semibold text-primary mb-3">7.2 Additional Rights (GDPR/CCPA)</h3>
            <ul className="list-disc pl-6 mb-4">
              <li>
                <strong>Restriction:</strong> Request restriction of processing
              </li>
              <li>
                <strong>Withdraw Consent:</strong> Withdraw consent for consent-based processing
              </li>
              <li>
                <strong>Non-discrimination:</strong> Not be discriminated against for exercising rights
              </li>
              <li>
                <strong>Know:</strong> Know what personal information is collected and how it's used
              </li>
            </ul>

            <h3 className="text-xl font-semibold text-primary mb-3">7.3 Exercising Your Rights</h3>
            <p className="mb-4">
              To exercise these rights, contact us at webmaster.tsuyoshi@gmail.com. We will respond within 30 days (or
              as required by applicable law). We may need to verify your identity before processing requests.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-primary mb-4">8. International Data Transfers</h2>
            <p className="mb-4">
              Your information may be transferred to and processed in countries other than your own. We ensure
              appropriate safeguards are in place:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>Standard Contractual Clauses approved by relevant authorities</li>
              <li>Adequacy decisions by competent data protection authorities</li>
              <li>Certification schemes and codes of conduct</li>
              <li>Your explicit consent where required</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-primary mb-4">9. Changes to This Privacy Policy</h2>
            <p className="mb-4">
              We may update this Privacy Policy periodically to reflect changes in our practices or applicable law. We
              will notify you of material changes through:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>In-app notifications</li>
              <li>Email notifications (if you provided an email address)</li>
              <li>Prominent notice on our website</li>
              <li>Updated "Last updated" date at the top of this policy</li>
            </ul>
            <p className="mb-4">
              Your continued use of the Service after changes become effective constitutes acceptance of the updated
              policy.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-primary mb-4">10. Contact Information</h2>
            <p className="mb-4">
              If you have questions, concerns, or requests regarding this Privacy Policy or our data practices, please
              contact us:
            </p>
            <div className="bg-card p-6 rounded-lg border border-border">
              <h4 className="font-semibold text-card-foreground mb-3">Data Protection Officer</h4>
              <div className="space-y-2 text-sm">
                <p>
                  <strong>Email:</strong> webmaster.tsuyoshi@gmail.com
                </p>
                <p>
                  <strong>Subject Line:</strong> Privacy Policy Inquiry - Your English Is Good
                </p>
                <p>
                  <strong>Address:</strong> Yangon, Myanmar
                </p>
                <p>
                  <strong>Response Time:</strong> We aim to respond within 48 hours
                </p>
              </div>
            </div>

            <div className="mt-6 p-4 bg-primary/10 rounded-lg border border-primary/20">
              <h4 className="font-semibold text-primary mb-2">For EU Residents</h4>
              <p className="text-sm text-muted-foreground">
                You have the right to lodge a complaint with your local data protection authority if you believe we have
                not addressed your concerns adequately.
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-primary mb-4">11. Legal Disclaimer</h2>
            <p className="mb-4">
              This Privacy Policy is governed by the laws of Myanmar and applicable international privacy regulations.
              Any disputes arising from this policy will be resolved through binding arbitration in accordance with
              Myanmar law, except where prohibited by local consumer protection laws.
            </p>
            <p className="mb-4">
              If any provision of this policy is found to be unenforceable, the remaining provisions will remain in full
              force and effect.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
