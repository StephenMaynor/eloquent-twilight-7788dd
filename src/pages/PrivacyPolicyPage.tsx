import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const PrivacyPolicyPage = () => {
  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">
              Privacy Policy
            </h1>
            <div className="geometric-divider w-48 mb-6" />
            <p className="text-muted-foreground font-body mb-10">
              Effective Date: January 1, {currentYear}
            </p>

            <div className="space-y-10 font-body text-foreground leading-relaxed">
              <section>
                <h2 className="font-heading text-2xl font-semibold mb-3">Introduction</h2>
                <p>
                  The North Carolina Indian Senior Citizens Coalition (NCISCC) is committed to
                  protecting the privacy of all individuals who visit our website and interact with
                  our organization. This Privacy Policy explains how we collect, use, and safeguard
                  your personal information.
                </p>
              </section>

              <section>
                <h2 className="font-heading text-2xl font-semibold mb-3">Information We Collect</h2>
                <p className="mb-3">
                  We may collect the following types of personal information when you voluntarily
                  provide it through our website:
                </p>
                <ul className="list-disc pl-6 space-y-1 text-muted-foreground">
                  <li>Full name</li>
                  <li>Email address</li>
                  <li>Phone number</li>
                  <li>Mailing address</li>
                  <li>Donation and payment information</li>
                  <li>Volunteer and event registration information</li>
                  <li>Tribal affiliation</li>
                  <li>
                    Cookies and usage data collected through analytics tools
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="font-heading text-2xl font-semibold mb-3">
                  How We Use Your Information
                </h2>
                <p className="mb-3">
                  The information we collect is used for the following purposes:
                </p>
                <ul className="list-disc pl-6 space-y-1 text-muted-foreground">
                  <li>Processing donations and event registrations</li>
                  <li>Communicating about programs, events, and organizational updates</li>
                  <li>Responding to inquiries and requests</li>
                  <li>Managing volunteer participation</li>
                  <li>Improving our website and services</li>
                  <li>Complying with legal and regulatory requirements</li>
                </ul>
              </section>

              <section>
                <h2 className="font-heading text-2xl font-semibold mb-3">
                  Information Sharing
                </h2>
                <p>
                  The North Carolina Indian Senior Citizens Coalition does not sell, trade, or rent
                  your personal information to third parties. We may share information with trusted
                  service providers who assist in operating our website and conducting our
                  organizational activities, provided those parties agree to keep your information
                  confidential.
                </p>
              </section>

              <section>
                <h2 className="font-heading text-2xl font-semibold mb-3">
                  Third-Party Payment Processing
                </h2>
                <p>
                  Donations and payments made through this website are processed by third-party
                  payment processors. NCISCC does not store credit card numbers or sensitive payment
                  information on our servers. Please review the privacy policy of the payment
                  processor for information about how your payment data is handled.
                </p>
              </section>

              <section>
                <h2 className="font-heading text-2xl font-semibold mb-3">
                  Cookies and Analytics
                </h2>
                <p>
                  This website may use cookies and similar technologies to enhance your browsing
                  experience and collect aggregate usage data. Cookies are small files stored on your
                  device that help us understand how visitors interact with our website. You may
                  disable cookies through your browser settings; however, doing so may affect your
                  ability to use certain features of this website.
                </p>
              </section>

              <section>
                <h2 className="font-heading text-2xl font-semibold mb-3">Data Security</h2>
                <p>
                  We implement reasonable administrative, technical, and physical safeguards to
                  protect your personal information from unauthorized access, disclosure, alteration,
                  or destruction. While we strive to protect your information, no method of
                  electronic transmission or storage is completely secure, and we cannot guarantee
                  absolute security.
                </p>
              </section>

              <section>
                <h2 className="font-heading text-2xl font-semibold mb-3">
                  Children's Privacy
                </h2>
                <p>
                  This website is not directed to children under the age of 13. We do not knowingly
                  collect personal information from children under 13 years of age. If we become
                  aware that we have inadvertently collected such information, we will take steps to
                  delete it promptly. If you believe a child under 13 has provided personal
                  information through our website, please contact us immediately.
                </p>
              </section>

              <section>
                <h2 className="font-heading text-2xl font-semibold mb-3">Your Rights</h2>
                <p>
                  You have the right to request access to the personal information we hold about you.
                  You may also request correction of inaccurate information or deletion of your
                  personal data, subject to applicable legal requirements. To exercise any of these
                  rights, please contact us using the information provided below.
                </p>
              </section>

              <section>
                <h2 className="font-heading text-2xl font-semibold mb-3">Contact Information</h2>
                <p className="mb-2">
                  If you have questions or concerns about this Privacy Policy, please contact us:
                </p>
                <address className="not-italic text-muted-foreground">
                  North Carolina Indian Senior Citizens Coalition<br />
                  2038 White Lake Dr<br />
                  Elizabethtown, NC 28337-6534<br />
                  (919) 751-4805<br />
                  info@ncindian.org
                </address>
              </section>

              <div className="border-t border-border pt-8 mt-12">
                <p className="text-muted-foreground text-sm text-center">
                  &copy; {currentYear} North Carolina Indian Senior Citizens Coalition. All Rights Reserved.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PrivacyPolicyPage;
