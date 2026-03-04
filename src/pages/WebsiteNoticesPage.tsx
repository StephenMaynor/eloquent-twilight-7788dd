import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const WebsiteNoticesPage = () => {
  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">
              Website Notices and Disclaimers
            </h1>
            <div className="geometric-divider w-48 mb-6" />
            <p className="text-muted-foreground font-body mb-10">
              Effective Date: January 1, {currentYear}
            </p>

            <div className="space-y-10 font-body text-foreground leading-relaxed">
              <section>
                <h2 className="font-heading text-2xl font-semibold mb-3">General Disclaimer</h2>
                <p>
                  The information provided on this website is for general informational purposes only
                  and is not intended to serve as legal, medical, financial, or professional advice.
                  The North Carolina Indian Senior Citizens Coalition makes every effort to ensure
                  the accuracy of the information presented; however, we make no representations or
                  warranties of any kind, express or implied, about the completeness, accuracy,
                  reliability, or suitability of the information for any purpose. Any reliance you
                  place on information from this website is strictly at your own risk.
                </p>
              </section>

              <section>
                <h2 className="font-heading text-2xl font-semibold mb-3">
                  Event Photography Notice
                </h2>
                <p>
                  Photographs and videos may be taken at events organized or hosted by the North
                  Carolina Indian Senior Citizens Coalition. These images may be used for
                  promotional, educational, and archival purposes, including but not limited to use on
                  this website, social media, newsletters, and printed materials. By attending an
                  NCISCC event, you acknowledge and consent to the possibility of being photographed
                  or recorded. If you have concerns about the use of your image, please contact us
                  prior to the event.
                </p>
              </section>

              <section>
                <h2 className="font-heading text-2xl font-semibold mb-3">
                  Accessibility Statement
                </h2>
                <p>
                  The North Carolina Indian Senior Citizens Coalition is committed to ensuring that
                  our website is accessible to all individuals, including those with disabilities. We
                  strive to conform to the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA
                  standards. We continuously work to improve the accessibility and usability of our
                  website. If you experience any difficulty accessing content or features on this
                  website, please contact us so that we may assist you and work toward resolving the
                  issue.
                </p>
              </section>

              <section>
                <h2 className="font-heading text-2xl font-semibold mb-3">
                  Non-Discrimination Statement
                </h2>
                <p>
                  The North Carolina Indian Senior Citizens Coalition does not discriminate on the
                  basis of race, color, national origin, age, disability, or sex in its programs,
                  services, or activities. All individuals are welcome to participate in and benefit
                  from our programs and services in accordance with applicable federal, state, and
                  local laws.
                </p>
              </section>

              <section>
                <h2 className="font-heading text-2xl font-semibold mb-3">
                  Equal Opportunity Statement
                </h2>
                <p>
                  The North Carolina Indian Senior Citizens Coalition is an equal opportunity
                  organization. We are committed to providing equal opportunity in all areas of
                  employment, volunteer engagement, and program participation, regardless of race,
                  color, religion, national origin, age, disability, sex, genetic information,
                  veteran status, or any other characteristic protected by applicable law.
                </p>
              </section>

              <section>
                <h2 className="font-heading text-2xl font-semibold mb-3">Contact Information</h2>
                <p className="mb-2">
                  If you have questions or concerns about any of these notices, please contact us:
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

export default WebsiteNoticesPage;
