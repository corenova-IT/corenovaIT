import { CASE_STUDIES } from "@/content/case-studies";
import { cases, heading, quoteForm, testimonial } from "@/lib/blocks";
import { sitePage } from "@/lib/site";

// The Australian contact. Only details the company supplied: do not add a bio without checking it
const andy = `<section class="wrap" id="australia">
  <div class="who rv">
    <img src="/home/assets/andy-oraha.jpg" width="735" height="919" alt="Andy Oraha, Chief Sales Officer at CoreNovaIT" loading="lazy">
    <div>
      <p class="tag">[ Your contact in Australia ]</p>
      <h2>Andy Oraha</h2>
      <p class="role">Chief Sales Officer</p>
      <p class="lead">Andy is responsible for the Australian market at CoreNovaIT. If your business is in Australia, he is the person to call.</p>
      <dl>
        <div><dt>Mobile</dt><dd><a href="tel:+61431029303">+61 431 029 303</a></dd></div>
        <div><dt>Email</dt><dd><a href="mailto:contact@corenovait.com">contact@corenovait.com</a></dd></div>
        <div><dt>Post</dt><dd>PO Box 773, Merrylands, NSW 2160</dd></div>
      </dl>
      <a class="pill lime" href="tel:+61431029303">Call Andy <i class="ar"></i></a>
    </div>
  </div>
</section>`;

// UK company law: the website must show each company's full name, number, place of registration and registered office
const company = `<section class="wrap company" id="company">
  <h2>Company details</h2>
  <div>
    <p><b>CoreNovaIT International Ltd</b><br>Company number 17610062<br>Registered in England and Wales<br>Registered office: 195a Lewisham Way, London SE4 1UY</p>
    <p><b>CoreNovaIT Ltd</b><br>Company number 16334214<br>Registered in England and Wales<br>Registered office: 248 Meadway, Birmingham B33 8NN</p>
  </div>
</section>`;

export const dynamic = "force-static";

export function GET() {
  return sitePage({
    path: "/about",
    title: 'About Us',
    description: 'CoreNovaIT is a digital agency for businesses: websites, apps, AI, design, motion and SEO.',
    main: `${heading("About us", "We design.<br><em>We build.</em>", "CoreNovaIT is a digital agency. You run the business; we build the website, the app, the AI and the design that help it grow.")}
<section class="wrap rv"><div class="banner"><video autoplay loop muted playsinline poster="/home/assets/footer-bg.jpg"><source src="/home/assets/bg-720.webm" type="video/webm"><source src="/home/assets/bg-720.mp4" type="video/mp4"></video><p>One team for websites, apps, AI, design, motion and SEO.</p></div></section>
<section class="wrap about-how">
  <h2 class="say" data-fill="6">You see every stage, approve every step, and own everything at the end. We also build white label for other agencies.</h2>
</section>
<section class="wrap process">
  <p class="tag rv">[ How we work ]</p>
  <h2 class="h2 rv">From idea to live.</h2>
  <ol>
    <li class="rv"><b>1</b><h3>Discover</h3><p>We learn what the business needs and agree what to build.</p></li>
    <li class="rv" style="--d:1"><b>2</b><h3>Design</h3><p>You see the layout and the look, and approve them before we build.</p></li>
    <li class="rv" style="--d:2"><b>3</b><h3>Build</h3><p>We build in stages, so you can see progress as it happens.</p></li>
    <li class="rv" style="--d:3"><b>4</b><h3>Launch &amp; support</h3><p>We put it live, hand it over and agree the support you need.</p></li>
  </ol>
</section>
${andy}
<section class="wrap">
  <p class="tag rv">[ Our work ]</p>
  <h2 class="h2 rv">What we've <em>made.</em></h2>
  ${cases(CASE_STUDIES.slice(0, 4))}
  <p class="more"><a class="pill lime" href="/case-studies">All case studies <i class="ar"></i></a></p>
</section>
${testimonial()}
${quoteForm()}
${company}`,
  });
}
