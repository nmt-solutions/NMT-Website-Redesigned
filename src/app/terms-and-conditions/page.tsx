import { pageMetadata } from "@/lib/metadata";
import { company, site } from "@/lib/site-content";
export const metadata = pageMetadata(
  "Terms and conditions",
  "The terms for using the NMT Solutions website. Work that we do for you and our products have contracts and terms of their own.",
  "/terms-and-conditions",
);
export default function Terms() {
  return (
    <article className="shell prose-page legal-page">
      <p className="eyebrow">NMT SOLUTIONS</p>
      <h1>Terms & conditions</h1>
      <p className="legal-updated">Last updated: 31 December 2026</p>
      <section>
        <h2>What these terms are for</h2>
        <p>
          They are for this website, which {company.legalName} runs. When we
          build something for you, our contract with you counts. Products can
          have terms of their own, such as{" "}
          <a href="https://nmts.network/legal/terms">NMT Deploy</a>.
        </p>
      </section>
      <section>
        <h2>What we show here</h2>
        <p>
          We describe our services and our projects. That isn’t an offer yet. A
          contract starts when both of us have agreed to it, for example by
          email. Projects that are in development can still change.
        </p>
      </section>
      <section>
        <h2>What you can use</h2>
        <p>
          The texts, the pictures, the logo and the design belong to us or to
          people who let us use them. You can link to this website and quote
          from it. Ask us first before you use anything else. Names such as
          React or Cloudflare belong to their owners.
        </p>
      </section>
      <section>
        <h2>What isn’t allowed</h2>
        <p>
          Don’t attack this website, don’t try to get into our systems, and
          don’t use it for anything that the law forbids.
        </p>
      </section>
      <section>
        <h2>When something is wrong</h2>
        <p>
          We try to keep this website correct and within reach, but we can’t
          promise it. If you find a mistake, tell us. If something here belongs
          to you and you didn’t allow it, write to{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a> with the address of
          the page. We look at it at once.
        </p>
        <p>
          We link to websites of others. They are responsible for what is there.
        </p>
      </section>
      <section>
        <h2>What we pay for</h2>
        <p>
          This website is free. We pay for harm that we cause on purpose or
          through gross negligence, and wherever the law doesn’t let us limit
          it. Apart from that, we don’t pay for harm that comes from using this
          website or from not reaching it.
        </p>
      </section>
      <section>
        <h2>Law and courts</h2>
        <p>
          The law of India counts. The courts responsible for {company.town},
          India, decide. If you use this website as a private person in another
          country, the protection that its law gives you stays.
        </p>
      </section>
      <section>
        <h2>When these terms change</h2>
        <p>We change them here and write the new date at the top.</p>
      </section>
    </article>
  );
}
