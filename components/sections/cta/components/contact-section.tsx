import { ContactHeading } from "./contact-heading";
import { ContactFormCard } from "./contact-form-card";
import { SocialLinksCard } from "./social-links-card";
import { SubscriptionCard } from "./subscription-card";

export function ContactSection() {
  return (
    <section id="contacto" className="bg-white py-24">
      <div className="container mx-auto px-4">
        <ContactHeading />

        <div className="mx-auto mt-16 flex max-w-4xl flex-col gap-10">
          <ContactFormCard />
          <SubscriptionCard />
          <SocialLinksCard />
        </div>
      </div>
    </section>
  );
}
