import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const TermsPage = () => {
  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">
              Terms and Conditions
            </h1>
            <div className="geometric-divider w-48 mb-6" />
            <p className="text-muted-foreground font-body mb-10">
              Effective Date: January 1, {currentYear}
            </p>

            <div className="space-y-10 font-body text-foreground leading-relaxed">
              <section>
                <h2 className="font-heading text-2xl font-semibold mb-3">Welcome</h2>
                <p>
                  Welcome to the website of the North Carolina Indian Senior Citizens Coalition
                  (NCISCC). By accessing or using this website, you agree to be bound by the
                  following terms and conditions. If you do not agree with any part of these terms,
                  please do not use this website.
                </p>
              </section>

              <section>
                <h2 className="font-heading text-2xl font-semibold mb-3">Website Use</h2>
                <p>
                  This website is provided for informational purposes about the North Carolina
                  Indian Senior Citizens Coalition, its programs, events, and services. You agree to
                  use this website only for lawful purposes and in a manner that does not infringe
                  upon the rights of others or restrict their use of the website. Unauthorized use of
                  this website may give rise to a claim for damages and/or constitute a criminal
                  offense.
                </p>
              </section>

              <section>
                <h2 className="font-heading text-2xl font-semibold mb-3">Intellectual Property</h2>
                <p>
                  All content on this website, including but not limited to text, images,
                  photographs, logos, graphics, and design elements, is the property of the North
                  Carolina Indian Senior Citizens Coalition or its content suppliers and is protected
                  by applicable copyright, trademark, and intellectual property laws. You may not
                  reproduce, distribute, modify, or republish any content from this website without
                  prior written permission from NCISCC.
                </p>
              </section>

              <section>
                <h2 className="font-heading text-2xl font-semibold mb-3">Donations</h2>
                <p>
                  All donations made to the North Carolina Indian Senior Citizens Coalition are
                  voluntary and are considered final. Donations are non-refundable unless otherwise
                  required by applicable law. NCISCC is a 501(c)(3) nonprofit organization, and
                  donations may be tax-deductible to the extent permitted by law. Please consult your
                  tax advisor for specific guidance regarding the deductibility of your contribution.
                </p>
              </section>

              <section>
                <h2 className="font-heading text-2xl font-semibold mb-3">External Links</h2>
                <p>
                  This website may contain links to third-party websites for your convenience and
                  reference. The North Carolina Indian Senior Citizens Coalition does not endorse,
                  control, or assume responsibility for the content, privacy policies, or practices
                  of any third-party websites. Accessing external links is done at your own risk, and
                  we encourage you to review the terms and privacy policies of any website you visit.
                </p>
              </section>

              <section>
                <h2 className="font-heading text-2xl font-semibold mb-3">Limitation of Liability</h2>
                <p>
                  The North Carolina Indian Senior Citizens Coalition makes every effort to ensure
                  the accuracy and reliability of information on this website. However, NCISCC does
                  not warrant that the website will be uninterrupted, error-free, or free of viruses
                  or other harmful components. To the fullest extent permitted by law, NCISCC shall
                  not be liable for any direct, indirect, incidental, consequential, or punitive
                  damages arising out of your access to or use of this website.
                </p>
              </section>

              <section>
                <h2 className="font-heading text-2xl font-semibold mb-3">Governing Law</h2>
                <p>
                  These terms and conditions are governed by and construed in accordance with the
                  laws of the State of North Carolina, without regard to its conflict of law
                  principles. Any disputes arising from or related to the use of this website shall
                  be subject to the exclusive jurisdiction of the courts of the State of North
                  Carolina.
                </p>
              </section>

              <section>
                <h2 className="font-heading text-2xl font-semibold mb-3">Modification of Terms</h2>
                <p>
                  The North Carolina Indian Senior Citizens Coalition reserves the right to modify
                  these terms and conditions at any time without prior notice. Changes will be
                  effective immediately upon posting to this website. Your continued use of the
                  website following any modifications constitutes your acceptance of the revised
                  terms. We encourage you to review this page periodically for updates.
                </p>
              </section>

              <section>
                <h2 className="font-heading text-2xl font-semibold mb-3">Contact Information</h2>
                <p className="mb-2">
                  If you have questions regarding these terms and conditions, please contact us:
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

export default TermsPage;
