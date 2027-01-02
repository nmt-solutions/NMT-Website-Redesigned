import { pageMetadata } from "@/lib/metadata";
import { company, site } from "@/lib/site-content";
export const metadata = pageMetadata(
  "Privacy policy",
  "What NMT Solutions learns about you on this website and when you write to us, how long it stays, and how to have it corrected or deleted.",
  "/privacy-policy",
);
export default function Privacy() {
  return (
    <article className="shell prose-page legal-page">
      <p className="eyebrow">NMT SOLUTIONS</p>
      <h1>Privacy policy</h1>
      <p className="legal-updated">Last updated: 31 December 2026</p>
      <section>
        <h2>Who we are</h2>
        <p>
          {company.legalName} runs this website. Our address and phone number
          are at the bottom of every page. Our products have privacy policies of
          their own: <a href="https://nmts.network/legal/privacy">NMT Deploy</a>{" "}
          and{" "}
          <a href="https://controlnest.nmt-solutions.in/privacy">
            Control Nest
          </a>
          .
        </p>
      </section>
      <section>
        <h2>When you read this website</h2>
        <p>
          We save nothing about you. This website sets no cookies. It has no
          accounts, no forms, no ads and no statistics about visitors.
        </p>
        <p>
          Vercel, a company in the United States, delivers it for us. Vercel
          gets your IP address, the name of your browser and the page that you
          open. It needs that to send you the page, to find errors and to stop
          attacks. Read more in{" "}
          <a href="https://vercel.com/legal/privacy-notice">
            Vercel’s privacy notice
          </a>
          .
        </p>
      </section>
      <section>
        <h2>When you write to us or call us</h2>
        <p>
          We get your name, your email address or phone number, and what you
          tell us. We use it to answer you and, if we work together, for that
          work. Microsoft carries our email.
        </p>
        <p>
          We keep it for as long as we need it for that. What belongs to a
          contract or a bill stays for at least eight years, because the law in
          India wants that.
        </p>
      </section>
      <section>
        <h2>Who else gets it</h2>
        <p>
          Nobody except Vercel and Microsoft, which work for us, and a court or
          an authority when the law makes us. We don’t sell data and don’t use
          it for advertising.
        </p>
      </section>
      <section>
        <h2>How we protect it</h2>
        <p>
          The connection to this website is encrypted. Only people who need your
          message for their work may read it.
        </p>
      </section>
      <section>
        <h2>Your rights</h2>
        <p>
          You can ask what we have about you, have it corrected or deleted, and
          take back a yes that you gave us. Write to{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>. Our grievance
          officer, {company.officer.name}, {company.officer.role}, takes care of
          it and answers within one month.
        </p>
        <p>
          If the law of your country gives you more rights, you have these too.
          You can also complain to the authority for data protection there.
        </p>
      </section>
      <section>
        <h2>When this text changes</h2>
        <p>We change it here and write the new date at the top.</p>
      </section>
    </article>
  );
}
