import { Section, SectionLeading, CTA } from "@/components";

export const ContactUsSection = () => {
    return (<Section className="relative max-w-5xl my-6">
      <div className="bubble orange top-right opacity-50" />
      <div className="bubble gray bottom-left opacity-50" />
      <SectionLeading
        title={"Contact Us"}
        subtitle={"You’ve got the passion. We’ve got the plan. <br/> Let’s create a business that tastes like success."}
      />
      <CTA className="leading-6 text-center" style={{'--borderRadius': '3em'} as React.CSSProperties}>Ready to Transform Your Recipe? Let's Talk</CTA>
    </Section>);
}
