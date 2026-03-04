import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* History */}
        <section id="history" className="py-20">
          <div className="container mx-auto px-4 max-w-4xl">
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4 text-center">About Our Coalition</h1>
            <div className="geometric-divider w-48 mx-auto mb-12" />
            
            <h2 className="font-heading text-2xl font-bold text-foreground mb-4">History</h2>
            <div className="prose prose-lg text-muted-foreground font-body mb-12">
              <p className="text-left">The North Carolina Indian Senior Citizen Coalition was founded in 1980 to serve as a unifying body for American Indian senior citizens across the State of North Carolina. For more than four decades, the Coalition has worked to preserve cultural heritage, promote fellowship, and advocate for the well-being of Indian elders.

The North Carolina Indian Senior Citizen Coalition is a 501(c)(3) nonprofit organization established to bring together American Indian senior citizens in a spirit of unity, respect, and shared purpose.

The Board of Directors is comprised of representatives from North Carolina’s state-recognized tribes and urban Indian organizations, including:

Coharie Tribe

Eastern Band of Cherokee Indians

Haliwa-Saponi Tribe

Lumbee Tribe of North Carolina

Meherrin Tribe

Occaneechi Band of the Saponi Nation

Sappony Tribe

Waccamaw-Siouan Tribe

Cumberland County Association for Indian People

Guilford Native American Association

Metrolina Native American Association

Triangle Native American Society

Lumbee Regional Development Association

The North Carolina Commission of Indian Affairs serves as the State Agency designee on the Board of Directors as an ex-officio, non-voting member.

Through tribal representation and statewide collaboration, the Coalition remains committed to honoring the voices, wisdom, and leadership of American Indian elders.</p>
            </div>

            {/* Mission */}
            <div id="mission">
              <h2 className="font-heading text-2xl font-bold text-foreground mb-4">Purpose & Mission</h2>
              <div className="prose prose-lg text-muted-foreground font-body mb-12">
                <p>The purpose of the North Carolina Indian Senior Citizen Coalition is to unite American Indian senior citizens and communities through meaningful programs, conferences, and collaborative initiatives.</p>

                <p>The Coalition presents an annual conference agenda and year-round activities designed to bring senior citizens, families, organizations, and community leaders together as shared resources. These gatherings provide opportunities to exchange knowledge, strengthen relationships, and address the evolving needs of Indian elders across North Carolina.</p>

                <p>The Coalition exists to:</p>
                <ul>
                  <li>Bring together American Indian senior citizens from across the state</li>
                  <li>Promote fellowship, cultural preservation, and mutual support</li>
                  <li>Serve as a forum for discussion, collaboration, and advocacy</li>
                </ul>

                <h3 className="font-heading text-xl font-bold text-foreground mt-8 mb-4">Mission & Objectives</h3>
                <p>The mission of the North Carolina Indian Senior Citizen Coalition is to continue addressing the health, education, cultural, spiritual, and economic needs of American Indian senior citizens in North Carolina.</p>

                <p>Through organized conferences and coordinated initiatives, the Coalition works to identify concerns, develop strategies, and implement practical plans that improve the quality of life for Indian elders.</p>

                <p>Our objectives include:</p>
                <ul>
                  <li>Showcasing and honoring senior citizen men and women, past and present, for their lifelong contributions to their communities and to the State of North Carolina</li>
                  <li>Recognizing and teaching American Indian history and the significant role elders have played in shaping our state</li>
                  <li>Addressing the social and community needs of senior citizens, with special emphasis on reducing health disparities among American Indian people</li>
                  <li>Highlighting and promoting the handwork, artistry, and cultural craftsmanship of American Indian senior citizens</li>
                  <li>Motivating and encouraging unity and harmony among Indian citizens, tribes, organizations, and communities</li>
                </ul>

                <p>The Coalition stands as a testament to the strength, resilience, and enduring wisdom of our elders. Through unity and collaboration, we continue to honor their legacy while building a stronger future for generations to come.</p>
              </div>
            </div>

            {/* President Message */}
            <div id="president">
              <h2 className="font-heading text-2xl font-bold text-foreground mb-4">Message from the President</h2>
              <div className="bg-card rounded-xl p-8 shadow-soft border-l-4 border-primary mb-12">
                <p className="text-muted-foreground font-body text-lg italic text-justify">Welcome to the North Carolina Indian Senior Citizen Coalition.

On behalf of our Board of Directors, I extend a heartfelt welcome to all who visit and support our organization. It is our hope that you will find joy not only in the work we do, but in the fellowship and unity that define who we are as a Coalition.

Our organization exists to serve, uplift, and honor American Indian senior citizens across the State of North Carolina. Through our annual conference and year-round initiatives, we seek to create meaningful opportunities for connection, encouragement, and collaboration. Our strength lies in our people — the elders who have carried our traditions forward, preserved our history, and shaped the communities we cherish today.

As we continue our work, we do so with deep gratitude and remembrance of our beloved former President, Jessie Leon Jacobs. His leadership, dedication, and unwavering love for Native senior citizens helped strengthen this Coalition and inspire unity across our tribes and organizations. His charitable spirit and tireless work ethic remain part of the foundation upon which we continue to build. We honor his legacy by carrying forward the mission he cared for so deeply.

The North Carolina Indian Senior Citizen Coalition stands committed to addressing the needs of our elders — spiritually, culturally, socially, and economically — while celebrating their contributions to our state and our communities. We believe that when we honor our elders, we strengthen our future.

We are thankful to our Creator for the opportunity to serve and for each person who joins us in this important work. It is my prayer that together we will remain inspired, encouraged, and united in our shared purpose.

With respect and gratitude,

Rev. Al L. Cooper, Jr.
President
North Carolina Indian Senior Citizen Coalition</p>
              </div>
            </div>

            {/* By-Laws */}
            <div id="bylaws">
              <h2 className="font-heading text-2xl font-bold text-foreground mb-4">By-Laws</h2>
              <div className="bg-muted rounded-xl p-8 text-center">
                <p className="text-muted-foreground font-body">
                  By-laws document will be available for download soon.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>);};export default AboutPage;