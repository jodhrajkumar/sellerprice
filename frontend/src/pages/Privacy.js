export default function Privacy() {
  return (
    <div className="min-h-screen py-12 px-4 md:px-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-heading font-bold tracking-tight text-foreground mb-2">
          Privacy Policy
        </h1>
        <p className="text-sm text-muted-foreground mb-8">Last updated: {new Date().toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}</p>

        <div className="prose dark:prose-invert max-w-none space-y-6">
          <section>
            <h2 className="text-xl font-heading font-semibold text-foreground mb-3">1. Information We Collect</h2>
            <p className="text-muted-foreground leading-relaxed text-sm">
              PriceCalc.pro is a client-side tool. All calculations are performed in your browser. We do not collect, store, or transmit any personal data or calculation inputs to any server. Your inputs are stored locally in your browser's localStorage for convenience.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-heading font-semibold text-foreground mb-3">2. Cookies & Analytics</h2>
            <p className="text-muted-foreground leading-relaxed text-sm">
              We may use anonymous analytics tools (such as Google Analytics) to understand how visitors use the site. These tools may use cookies to collect non-personally identifiable information such as page views, time on site, and browser type.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-heading font-semibold text-foreground mb-3">3. Advertising</h2>
            <p className="text-muted-foreground leading-relaxed text-sm">
              This site may display advertisements through Google AdSense or similar advertising networks. These services may use cookies to serve ads based on your browsing history. You can opt out of personalized advertising by visiting Google's Ad Settings page.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-heading font-semibold text-foreground mb-3">4. Data Storage</h2>
            <p className="text-muted-foreground leading-relaxed text-sm">
              Your calculator inputs are stored in your browser's localStorage. This data never leaves your device. You can clear this data at any time by using the "Reset" button in the calculator or clearing your browser's local storage.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-heading font-semibold text-foreground mb-3">5. Third-Party Links</h2>
            <p className="text-muted-foreground leading-relaxed text-sm">
              Our site may contain links to external websites. We are not responsible for the privacy practices or content of these external sites. We encourage you to review the privacy policies of any third-party sites you visit.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-heading font-semibold text-foreground mb-3">6. Children's Privacy</h2>
            <p className="text-muted-foreground leading-relaxed text-sm">
              Our service is not directed to children under the age of 13. We do not knowingly collect personal information from children.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-heading font-semibold text-foreground mb-3">7. Changes to This Policy</h2>
            <p className="text-muted-foreground leading-relaxed text-sm">
              We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated revision date. Your continued use of the site after changes constitutes acceptance of the updated policy.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-heading font-semibold text-foreground mb-3">8. Contact Us</h2>
            <p className="text-muted-foreground leading-relaxed text-sm">
              If you have any questions about this Privacy Policy, please contact us at{' '}
              <span className="text-blue-600 dark:text-blue-400 font-medium">contact@pricecalc.pro</span>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
