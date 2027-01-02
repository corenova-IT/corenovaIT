import { markdown } from "@/lib/markdown";
import { sitePage } from "@/lib/site";
import { toolFaq, toolSchema } from "@/lib/tools";
import { readFileSync } from "node:fs";
import path from "node:path";

export const dynamic = "force-static";

const URL_PATH = "/payment-fee-calculator";
const DESCRIPTION =
  "Compare Stripe, Square and PayPal fees in Australia. Type an amount to see each fee, what you keep, and what to charge to cover it. Free, no sign-up.";

// Standard Australian rates, checked on 3 January 2027. When one changes, also update
// content/payment-fee-calculator.md and the articles on Stripe, Square and payment gateways.
// [name, rate in hundredths of a percent, fixed cents, highest fee in cents (0 = none)]
const RATES: Record<string, [string, number, number, number][]> = {
  local: [["Stripe card", 165, 30, 0], ["Square", 220, 0, 0], ["PayPal", 290, 30, 0], ["Stripe bank payment", 100, 30, 350]],
  overseas: [["Stripe card", 350, 30, 0], ["Square", 220, 0, 0], ["PayPal", 390, 30, 0]],
  person: [["Stripe card", 165, 10, 0], ["Square", 160, 0, 0], ["PayPal QR code", 120, 0, 0]],
};

const FAQ: [string, string][] = [
  ["How much does Stripe take from $100 in Australia?", "$1.95 on an Australian card paid online, so you keep $98.05. On an overseas card it takes $3.80."],
  ["How much does PayPal take from $100 in Australia?", "$3.20 at the standard rate of 2.9% + 30c, so you keep $96.80. If the buyer is overseas it takes $4.20, before any currency conversion."],
  ["How much does Square take from $100?", "$1.60 when the customer taps or inserts a card, and $2.20 when they pay online."],
  ["Can I add the card fee to the customer’s bill?", "Not as a surcharge on eftpos, Mastercard or Visa. Australia ended those on 1 October 2026. You can build the cost into your normal prices."],
  ["Do these fees include GST?", "The calculator uses the fees as each provider lists them. Your invoice or statement from the provider shows any GST, so use that for your accounts."],
];

// Money is counted in whole cents. The "receive" answer is the smallest price that leaves the amount asked for.
const SCRIPT = `(function(){
var R=${JSON.stringify(RATES)},f=document.getElementById("fee"),a=f.amount,err=document.getElementById("fee-err"),rows=document.getElementById("fee-rows"),say=document.getElementById("fee-say"),fmt=new Intl.NumberFormat("en-AU",{style:"currency",currency:"AUD"}),t;
function m(c){return fmt.format(c/100)}
function fee(c,r){var x=Math.round(c*r[1]/10000+r[2]);if(r[3]&&x>r[3])x=r[3];return x}
function price(n,r){var x=Math.ceil((n+r[2])/(1-r[1]/10000));if(r[3])x=Math.min(x,n+r[3]);while(x-fee(x,r)<n)x++;while(x>n&&x-1-fee(x-1,r)>=n)x--;return x}
function cell(tag,text,small,badge){var e=document.createElement(tag);e.textContent=text;if(badge){var b=document.createElement("em");b.textContent="Lowest fee";e.append(" ",b)}if(small){var s=document.createElement("small");s.textContent=small;e.append(s)}return e}
function label(r){return (r[1]/100)+"%"+(r[2]?" + "+r[2]+"c":"")+(r[3]?", max "+m(r[3]):"")}
function run(){
var s=a.value.replace(/[$,\\s]/g,""),n=Number(s),ok=/^(\\d+\\.?\\d*|\\.\\d+)$/.test(s)&&n>=1&&n<=1e7,back=f.mode.value==="receive",c=Math.round(n*100);
document.getElementById("fee-label").textContent=back?"Amount you want to receive":"Amount the customer pays";
document.getElementById("fee-last").textContent=back?"Charge":"You keep";
err.hidden=s===""||ok;a.setAttribute("aria-invalid",s!==""&&!ok);
var list=R[f.kind.value].map(function(r){if(!ok)return{r:r};var p=back?price(c,r):c,x=fee(p,r);return{r:r,x:x,out:back?p:p-x}}),low=ok?Math.min.apply(null,list.map(function(o){return o.x})):null;
rows.replaceChildren.apply(rows,list.map(function(o){var tr=document.createElement("tr"),win=ok&&o.x===low;if(win)tr.className="low";var h=cell("th",o.r[0],label(o.r),win);h.scope="row";tr.append(h,cell("td",ok?m(o.x):"–"),cell("td",ok?m(o.out):"–"));return tr}));
clearTimeout(t);t=setTimeout(function(){say.textContent=ok?list.map(function(o){return o.r[0]+": fee "+m(o.x)+", "+(back?"charge ":"you keep ")+m(o.out)}).join(". "):""},700);
}
f.addEventListener("input",run);f.addEventListener("submit",function(e){e.preventDefault();run()});
a.addEventListener("focus",function(){a.select()});
run();
})()`;

export function GET() {
  const md = readFileSync(path.join(process.cwd(), "content", "payment-fee-calculator.md"), "utf8");
  return sitePage({
    path: URL_PATH,
    title: "Stripe, PayPal and Square Fee Calculator Australia",
    description: DESCRIPTION,
    main: `${toolSchema("Payment Fee Calculator Australia", URL_PATH, DESCRIPTION, FAQ)}
<section class="wrap calc-head">
  <div>
    <p class="tag">[ Free tool ]</p>
    <h1 class="ph-title">Payment fee <em>calculator</em></h1>
    <p class="lead">See what Stripe, Square and PayPal take from a sale in Australia, and which one leaves you with the most.</p>
  </div>
  <form class="calc" id="fee" autocomplete="off">
    <fieldset><legend>What do you want to work out?</legend><div class="pick">
      <label><input type="radio" name="mode" value="charge" checked><span>I charge</span></label>
      <label><input type="radio" name="mode" value="receive"><span>I want to receive</span></label>
    </div></fieldset>
    <label class="calc-amount"><span id="fee-label">Amount the customer pays</span>
      <span class="calc-box"><i aria-hidden="true">$</i><input name="amount" type="text" inputmode="decimal" value="100" maxlength="14" aria-describedby="fee-err"></span></label>
    <p class="calc-err" id="fee-err" role="alert" hidden>Type an amount from $1, such as 50 or 1,200.</p>
    <label class="calc-amount">How the customer pays
      <select name="kind"><option value="local">Online, Australian customer</option><option value="overseas">Online, overseas customer</option><option value="person">In person</option></select></label>
    <table><thead><tr><th scope="col">Provider</th><th scope="col">Fee</th><th scope="col" id="fee-last">You keep</th></tr></thead><tbody id="fee-rows"></tbody></table>
    <noscript><p class="calc-err">Turn on JavaScript to use the calculator. The fee tables are below.</p></noscript>
    <p class="calc-say" id="fee-say" role="status"></p>
  </form>
</section>
<script>${SCRIPT}</script>
<article class="wrap article">
  ${markdown(md)}
</article>
${toolFaq(FAQ)}
<section class="wrap"><aside class="ask">
  <h2>Need payments on your website?</h2>
  <p>We set up Stripe, Square and PayPal on online stores, booking systems and custom websites, and test them before you take your first order.</p>
  <a class="pill lime" href="/services/online-stores">See online stores <i class="ar"></i></a>
</aside></section>`,
  });
}
