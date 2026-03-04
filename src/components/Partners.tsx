import ncciaLogo from "@/assets/nccia-logo.jpg";
import bcbsLogo from "@/assets/bcbs-logo.png";
import affirmLogo from "@/assets/affirm-logo.png";

const sponsors = [
  { name: "North Carolina Commission of Indian Affairs", logo: ncciaLogo },
  { name: "BlueCross BlueShield of North Carolina", logo: bcbsLogo },
  { name: "Affirm Foundation, Inc.", logo: affirmLogo },
];

export const Partners = () => {
  return (
    <section id="sponsors" className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <p className="text-secondary font-semibold font-body text-lg mb-3 tracking-wide uppercase">
            Our Partners
          </p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
            Sponsors, Partners &amp; Affiliates
          </h2>
          <div className="geometric-divider w-48 mx-auto mb-6" />
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="flex flex-wrap justify-center items-center gap-10">
            {sponsors.map((s) => (
              <div key={s.name} className="bg-card rounded-xl p-8 shadow-soft text-center w-[260px] hover:shadow-elevated transition-shadow">
                <img src={s.logo} alt={s.name} className="h-16 w-auto mx-auto mb-4 object-contain" />
                <p className="font-heading font-semibold text-foreground">{s.name}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="text-center text-muted-foreground font-body mt-10 max-w-2xl mx-auto text-lg">
          We are grateful for our partners who support the mission of the
          North Carolina Indian Senior Citizens Coalition.
        </p>
      </div>
    </section>
  );
};
