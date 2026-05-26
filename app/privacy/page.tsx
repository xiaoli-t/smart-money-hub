export const metadata = {
  title: "Privacy Policy — Smart Money Hub",
  description: "Our privacy policy explains what data we collect, how we use it, and your rights regarding your personal information.",
};

export default function PrivacyPage() {
  return (
    <div className="container-main py-12 md:py-16">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-extrabold text-gray-900">Privacy Policy</h1>
        <p className="mt-3 text-gray-500">
          Last updated: {new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
        </p>

        <div className="mt-8 prose prose-gray max-w-none">
          <h2>1. Information We Collect</h2>
          <p>
            When you visit Smart Money Hub, we may collect certain information
            automatically, including your IP address, browser type, device type,
            pages visited, and time spent on the site. This information is
            collected through standard web analytics tools.
          </p>
          <p>
            If you subscribe to our newsletter, we collect your email address
            and name (if provided). We never sell or share your personal
            information with third parties for their marketing purposes.
          </p>

          <h2>2. Cookies</h2>
          <p>
            We use cookies and similar technologies to improve your browsing
            experience, analyze site traffic, and serve relevant advertisements.
            You can control cookie settings through your browser preferences.
            Note that disabling cookies may affect certain features of the site.
          </p>

          <h2>3. Third-Party Services</h2>
          <p>We use the following third-party services:</p>
          <ul>
            <li>
              <strong>Google Analytics</strong> — for understanding site traffic
              and user behavior.
            </li>
            <li>
              <strong>Google AdSense</strong> — for displaying advertisements on
              the site.
            </li>
            <li>
              <strong>Email newsletter provider</strong> — for managing email
              subscriptions and sending newsletters.
            </li>
          </ul>
          <p>
            These services have their own privacy policies governing how they
            collect and use data.
          </p>

          <h2>4. Affiliate Links</h2>
          <p>
            Some articles on Smart Money Hub contain affiliate links. This means
            we may earn a small commission if you click through and make a
            purchase or sign up for a service, at no additional cost to you. We
            only recommend products and services we genuinely believe in.
          </p>

          <h2>5. Your Rights</h2>
          <p>
            Depending on your location, you may have rights regarding your
            personal data, including the right to access, correct, or delete
            your information. To exercise these rights, contact us using the
            information below.
          </p>

          <h2>6. Contact</h2>
          <p>
            If you have questions about this privacy policy, please contact us
            at:
          </p>
          <p>
            <strong>Email:</strong> privacy@smartmoneyhub.com
          </p>

          <h2>7. Changes to This Policy</h2>
          <p>
            We may update this privacy policy from time to time. Any changes
            will be posted on this page with an updated revision date.
          </p>
        </div>
      </div>
    </div>
  );
}
