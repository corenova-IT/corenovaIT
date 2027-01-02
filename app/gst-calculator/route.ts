import { markdown } from "@/lib/markdown";
import { SITE_URL, esc, sitePage } from "@/lib/site";
import { readFileSync } from "node:fs";
import path from "node:path";

export const dynamic = "force-static";

const URL_PATH = "/gst-calculator";
const DESCRIPTION =
  "Free Australian GST calculator. Add 10% GST to a price or take it out of a total, and see the GST amount straight away. Formulas, examples and rules.";

const FAQ: [string, string][] = [
  ["How do I calculate GST backwards?", "Divide the total by 11 to get the GST, or by 1.1 to get the price before GST. For $220, the GST is $20 and the price before GST is $200. Choose “Remove GST” in the calculator to do it for you."],
  ["What is the GST rate in Australia?", "10%. It applies to most goods and services sold in Australia. Some things, such as most basic food, are GST-free."],
  ["Why do I divide by 11 and not by 10?", "A price with GST is made of 11 equal parts: 10 parts for the price and 1 part for the GST. So the GST is one eleventh of the total."],
  ["How does the calculator round cents?", "It rounds the GST to the nearest cent. On an invoice with many lines, adding up rounded lines can differ by a cent or two from the GST on the total."],
  ["Is my amount sent anywhere?", "No. The sum is done in your browser and we don’t receive or save what you type."],
];

// Money is counted in whole cents so that amounts such as 1.15 do not pick up tiny errors
const SCRIPT = `(function(){
var f=document.getElementById("gst"),a=f.amount,err=document.getElementById("gst-err"),copy=document.getElementById("gst-copy"),fmt=new Intl.NumberFormat("en-AU",{style:"currency",currency:"AUD"}),say=document.getElementById("gst-say"),t;
function put(id,c){document.getElementById(id).textContent=c===null?"–":fmt.format(c/100)}
function run(){
var s=a.value.replace(/[$,\\s]/g,""),ok=/^(\\d+\\.?\\d*|\\.\\d+)$/.test(s)&&Number(s)<=1e12,bad=s!==""&&!ok,rm=f.mode.value==="remove";
document.getElementById("gst-label").textContent=rm?"Price including GST":"Price before GST";
err.hidden=!bad;a.setAttribute("aria-invalid",bad);copy.disabled=!ok;copy.textContent="Copy result";
var c=Math.round(Number(s)*100),g=rm?Math.round(c/11):Math.round(c/10),net=rm?c-g:c;
put("gst-net",ok?net:null);put("gst-gst",ok?g:null);put("gst-total",ok?net+g:null);
clearTimeout(t);t=setTimeout(function(){say.textContent=ok?"GST "+fmt.format(g/100)+", total "+fmt.format((net+g)/100)+", before GST "+fmt.format(net/100):""},700);
}
f.addEventListener("input",run);f.addEventListener("submit",function(e){e.preventDefault();run()});
a.addEventListener("focus",function(){a.select()});
copy.addEventListener("click",function(){
var v=function(id){return document.getElementById(id).textContent};
navigator.clipboard.writeText("Before GST: "+v("gst-net")+"\\nGST (10%): "+v("gst-gst")+"\\nTotal including GST: "+v("gst-total")).then(function(){copy.textContent="Copied"},function(){copy.textContent="Could not copy"});
});
run();
})()`;

const schema = () => {
  const url = `${SITE_URL}${URL_PATH}`;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "GST Calculator Australia",
        description: DESCRIPTION,
        url,
        applicationCategory: "FinanceApplication",
        operatingSystem: "Any",
        inLanguage: "en-AU",
        offers: { "@type": "Offer", price: "0", priceCurrency: "AUD" },
        provider: { "@type": "Organization", "@id": `${SITE_URL}/#org`, name: "CoreNovaIT", url: `${SITE_URL}/` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "GST calculator", item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
      },
    ],
  };
  return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`;
};

export function GET() {
  const md = readFileSync(path.join(process.cwd(), "content", "gst-calculator.md"), "utf8");
  return sitePage({
    path: URL_PATH,
    title: "GST Calculator Australia: Add or Remove 10% GST",
    description: DESCRIPTION,
    main: `${schema()}
<section class="wrap calc-head">
  <div>
    <p class="tag">[ Free tool ]</p>
    <h1 class="ph-title">GST calculator <em>Australia</em></h1>
    <p class="lead">To add GST, multiply by 1.1. To find the GST inside a price, divide by 11. Or type an amount and we’ll do it.</p>
  </div>
  <form class="calc" id="gst" autocomplete="off">
    <fieldset><legend>What do you want to do?</legend><div class="pick">
      <label><input type="radio" name="mode" value="add" checked><span>Add GST</span></label>
      <label><input type="radio" name="mode" value="remove"><span>Remove GST</span></label>
    </div></fieldset>
    <label class="calc-amount"><span id="gst-label">Price before GST</span>
      <span class="calc-box"><i aria-hidden="true">$</i><input name="amount" id="gst-amount" type="text" inputmode="decimal" value="100" maxlength="18" aria-describedby="gst-err"></span></label>
    <p class="calc-err" id="gst-err" role="alert" hidden>Type a number, such as 250 or 1,499.95.</p>
    <dl>
      <div><dt>Before GST</dt><dd id="gst-net">$100.00</dd></div>
      <div><dt>GST (10%)</dt><dd id="gst-gst">$10.00</dd></div>
      <div class="sum"><dt>Total including GST</dt><dd id="gst-total">$110.00</dd></div>
    </dl>
    <button class="pill" type="button" id="gst-copy">Copy result</button>
    <p class="calc-say" id="gst-say" role="status"></p>
  </form>
</section>
<script>${SCRIPT}</script>
<article class="wrap article">
  ${markdown(md)}
</article>
<section class="wrap faq-list"><h2 class="h2">Common questions</h2>
<div class="qa">${FAQ.map(([q, a], i) => `<details class="rv" name="faq"${i === 0 ? " open" : ""}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}</div></section>
<section class="wrap"><aside class="ask">
  <h2>Still working things out by hand?</h2>
  <p>If quotes, invoices or reports take hours each week, software can do the sums for you. We build calculators, customer portals and internal tools for small businesses.</p>
  <a class="pill lime" href="/services/custom-software">See custom software <i class="ar"></i></a>
</aside></section>`,
  });
}
