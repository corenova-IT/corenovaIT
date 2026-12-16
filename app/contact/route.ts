import { heading } from "@/lib/blocks";
import { home, sitePage } from "@/lib/site";

export const dynamic = "force-static";

// The same choices as the home page form
const pick = (n: number) => [...home().matchAll(/<fieldset><legend>[^<]*<\/legend>(<div class="pick">[\s\S]*?<\/div>)<\/fieldset>/g)][n][1];

export function GET() {
  return sitePage({
    path: "/contact",
    title: 'Contact Us',
    description: 'Tell CoreNovaIT what you need: websites, apps, AI, design or SEO.',
    main: `${heading("Contact us", "Tell us what<br><em>you need.</em>", "Send us the details and we'll come back with how we'd build it. Or email <a href=\"mailto:contact@corenovait.com\">contact@corenovait.com</a>.")}
<section class="wrap" id="quote">
  <form id="form" class="steps">
    <fieldset class="step"><legend><b>01</b>What do you need?</legend>${pick(0)}</fieldset>
    <fieldset class="step"><legend><b>02</b>Project budget</legend>${pick(1)}</fieldset>
    <label class="step"><span><b>03</b>Your name</span><input name="name" autocomplete="name" placeholder="Full name" required></label>
    <label class="step"><span><b>04</b>Your email</span><input type="email" name="email" autocomplete="email" placeholder="Email address" required></label>
    <label class="step"><span><b>05</b>Your phone</span><input type="tel" name="phone" autocomplete="tel" placeholder="Contact number"></label>
    <label class="step"><span><b>06</b>Your company</span><input name="company" autocomplete="organization" placeholder="Company name"></label>
    <label class="step"><span><b>07</b>Your role</span><input name="role" autocomplete="organization-title" placeholder="Role"></label>
    <label class="step"><span><b>08</b>How did you hear about us?</span><select name="source"><option value="">Choose one</option><option>Google</option><option>Facebook</option><option>Instagram</option><option>Email</option><option>Referred by someone</option><option>Other</option></select></label>
    <label class="step"><span><b>09</b>Project details</span><textarea name="message" rows="5" placeholder="Your goals, what you have now, and when you need it" required></textarea></label>
    <div class="step send"><button class="pill lime" type="submit">Send enquiry <i class="ar"></i></button><p class="sent" id="sent" role="status"></p></div>
  </form>
</section>`,
  });
}
