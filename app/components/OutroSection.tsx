import { fetchQueryData } from "@/utils/fetchQueryData";
import { CTA } from "@components";
import { PillCloud } from "./WhoWeServe";
import { FramedPanel } from "./FramedPanel";

const WHO_WE_SERVE_QUERY = `query indexPageData {
   acfOptionsWhoWeServe {
    whoWeServe {
      whoWeServe {
        fieldGroupName
        weServeFor
      }
    }
  }
}`;

/** Closing CTA panel used on inner pages (same system as the home Contact Us panel). */
export const OutroSection = async () => {
  const data = await fetchQueryData(WHO_WE_SERVE_QUERY);

  if (!data) return null;

  const { whoWeServe: whoWeServes } = data?.acfOptionsWhoWeServe?.whoWeServe;

  if (!whoWeServes) return null;

  const CTAProps = {
    attributes: {
      content: '<a href="/contact"><span>Contact Now</span></a>',
    },
    className: "whitespace-nowrap lg:col-start-9 lg:col-span-4 lg:row-start-1 lg:self-end lg:justify-self-end",
  };

  return (
    <div className="w-full py-20 md:py-28">
      <div className="container-x">
        <FramedPanel className="grid gap-10 lg:grid-cols-12">
          <div className="reveal flex flex-col gap-5 lg:col-span-8 lg:row-start-1">
            <h4 className="text-display-md font-bold text-balance">
              Ready to elevate your food and
              <br /> beverage business?
            </h4>
            <p className="max-w-xl text-lead font-light text-muted">
              Contact Eatitude today and start your journey to becoming an
              award-winning brand!
            </p>
          </div>
          <PillCloud items={whoWeServes} className="border-t border-line pt-10 lg:col-span-12 lg:row-start-2" />
          <CTA {...CTAProps} />
        </FramedPanel>
      </div>
    </div>
  );
};
