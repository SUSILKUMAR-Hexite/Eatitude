import { SectionLeading, MixedWords } from "../components";

const partnerWithSVG = `<svg width="100%" height="100%" viewBox="0 0 74 74" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M73.8215 16.8441V39.1906C73.8215 39.1906 69.0388 40.1329 68.0535 40.2568C67.0714 40.3804 63.9849 41.377 61.748 39.227C58.2984 35.9208 46.042 23.732 46.042 23.732C46.042 23.732 43.9287 21.6584 40.5355 23.4505C37.4207 25.0922 32.8035 27.4981 30.875 28.435C27.2292 30.3755 24.2075 27.2967 24.2075 24.9516C24.2075 23.1325 25.3426 21.8979 26.9652 20.9899C31.3628 18.324 40.6314 13.1214 44.4919 11.0703C46.8384 9.82226 48.5291 9.71532 51.7506 12.4293C55.7183 15.7661 59.2492 18.8078 59.2492 18.8078C59.2492 18.8078 60.4009 19.769 62.2376 19.3818C66.7477 18.4283 73.8215 16.8441 73.8215 16.8441ZM25.0377 54.7081C25.6313 53.1832 25.4329 51.4776 24.2949 50.3074C23.2724 49.2608 21.7795 48.9849 20.356 49.3111C20.7541 47.8993 20.5343 46.3965 19.5063 45.336C18.4806 44.2921 16.9906 44.0107 15.5672 44.3399C15.9624 42.9301 15.7431 41.4275 14.7145 40.3701C13.1038 38.718 10.3177 38.7889 8.48746 40.5335C6.66688 42.2805 5.50062 45.4457 7.12548 47.3087C8.74767 49.1623 10.6116 48.0345 12.0325 47.7107C11.6372 49.1205 10.4528 50.4318 11.9115 52.2771C13.3688 54.1233 15.3974 53.0032 16.8199 52.6824C16.4232 54.0868 15.2905 55.5298 16.6931 57.2408C18.1084 58.957 20.4265 58.0426 21.9575 57.567C21.3666 59.0861 20.1019 60.7236 21.7268 62.5586C23.3491 64.4069 27.0983 63.5518 28.9296 61.8045C30.756 60.0575 30.9313 57.2887 29.3249 55.6314C28.2158 54.4944 26.5625 54.2298 25.0377 54.7081ZM58.4531 43.0822C45.2147 29.8436 51.4414 36.073 44.3171 28.9334C44.3171 28.9334 42.176 26.8018 39.3541 28.04C37.3731 28.9081 34.8227 30.0911 32.9036 30.9944C30.7948 32.1001 29.2772 32.4424 28.5646 32.4377C24.488 32.411 21.1804 29.1343 21.1804 25.0616C21.1804 22.4196 22.5831 20.1194 24.675 18.8138C27.6167 16.7781 34.3879 13.1766 34.3879 13.1766C34.3879 13.1766 32.3251 10.5627 27.8064 10.5627C23.2889 10.5627 13.8507 16.7458 13.8507 16.7458C13.8507 16.7458 11.1733 18.4608 7.3565 16.916L0 14.3543V39.9251C0 39.9251 2.1006 40.5331 3.98806 41.304C4.41435 40.0883 5.10218 38.9657 6.05634 38.0385C9.18766 35.056 14.3779 35.025 17.2268 37.9585C18.085 38.8503 18.6839 39.9141 18.9896 41.09C20.1375 41.4443 21.1773 42.072 22.0129 42.9329C22.8618 43.8045 23.4702 44.8814 23.7785 46.0584C24.9251 46.4131 25.9634 47.0431 26.8019 47.9046C27.746 48.8783 28.375 50.0544 28.6688 51.3286C29.8654 51.6767 30.9518 52.328 31.8229 53.2192C33.535 54.9778 34.1427 57.3638 33.7745 59.6654C33.7775 59.6654 33.7832 59.6654 33.7858 59.6706C33.8138 59.7072 34.8466 60.8586 35.4907 61.508C36.7529 62.7713 38.8138 62.7713 40.0799 61.508C41.3376 60.2451 41.3431 58.1881 40.0799 56.9188C40.0346 56.8736 35.5263 52.158 35.8891 51.7923C36.2493 51.4292 41.9931 57.4058 42.1001 57.5151C43.3606 58.776 45.4202 58.776 46.6864 57.5151C47.9497 56.2522 47.947 54.1953 46.6864 52.9289C46.6245 52.8699 46.3659 52.6222 46.27 52.5236C46.27 52.5236 40.5751 47.4505 41.0086 47.0171C41.4474 46.5809 48.5212 53.1823 48.5326 53.1823C49.8042 54.3274 51.7629 54.3189 52.9862 53.095C54.1764 51.9049 54.2019 50.0224 53.1467 48.7538C53.1244 48.6863 47.7557 43.0758 48.1747 42.6536C48.5998 42.226 53.912 47.696 53.9232 47.7073C55.1809 48.9678 57.2434 48.9678 58.5096 47.7073C59.7701 46.4466 59.7701 44.3871 58.5096 43.1152C58.4924 43.1045 58.47 43.0932 58.4531 43.0822Z" fill="currentColor"/>
</svg>
`;

export const WhoWeServeSection = () => {
  return (
    <section className="min-h-svh max-w-4xl flex flex-col items-center justify-center gap-4 md:gap-6 lg:gap-8 who-we-serve">
      <SectionLeading title={"Who We Serve"} />
      <MixedWords
        className="text-center text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10"
        tag="h4"
      >
        From <span className="gradient-bold">F</span>
        <span className="shrinkables">ood Truck</span> to{" "}
        <span className="gradient-bold">F</span>
        <span className="shrinkables">ive Star Hotel</span>
      </MixedWords>
      <p className="text-center leading-6 md:leading-7 text-xs md:text-sm lg:text-base">
        No matter the scale or style, Eatitude helps every food business find
        its edge.
      </p>
      <div className="flex flex-col md:flex-row md:gap-6 mt-4 items-center">
        <div>
          <p className="mb-4 text-sm md:text-base">We partner with</p>
          <div
            className="w-fit p-4 bg-linear-to-b from-[#e5a178] to-[#a7653d] my-0 mx-auto"
            style={{ borderRadius: "50%" }}
          >
            <div
              className="w-10 h-10"
              dangerouslySetInnerHTML={{ __html: partnerWithSVG }}
              style={{ color: "#181A1B" }}
            />
          </div>
        </div>
        <div className="flex flex-col gap-8 py-10 flex-1 w-full max-w-2xs md:max-w-2xl overflow-hidden">
          <div className="flex marquee w-full max-w-fit overflow-hidden">
            <ul className="flex min-w-full justify-around">
              <li>
                <span>Food trucks</span>
              </li>
              <li>
                <span>Quick Service Restaurants (QSRs)</span>
              </li>
              <li>
                <span>Dark Kitchens</span>
              </li>
              <li>
                <span>Cafés</span>
              </li>
              <li>
                <span>Bistros</span>
              </li>
            </ul>
            <ul className="flex min-w-full justify-around" aria-label="hidden">
              <li>
                <span>Food trucks</span>
              </li>
              <li>
                <span>Quick Service Restaurants (QSRs)</span>
              </li>
              <li>
                <span>Dark Kitchens</span>
              </li>
              <li>
                <span>Cafés</span>
              </li>
              <li>
                <span>Bistros</span>
              </li>
            </ul>
          </div>
          <div className="flex marquee reverse max-w-fit w-full overflow-hidden">
            <ul className="flex min-w-full justify-around">
              <li>
                <span>Bars</span>
              </li>
              <li>
                <span>Pubs</span>
              </li>
              <li>
                <span>Restaurants</span>
              </li>
              <li>
                <span>Hotels</span>
              </li>
              <li>
                <span>Kiosks</span>
              </li>
              <li>
                <span>Five-Star Hotels</span>
              </li>
            </ul>
            <ul className="flex min-w-full justify-around" aria-label="hidden">
              <li>
                <span>Bars</span>
              </li>
              <li>
                <span>Pubs</span>
              </li>
              <li>
                <span>Restaurants</span>
              </li>
              <li>
                <span>Hotels</span>
              </li>
              <li>
                <span>Kiosks</span>
              </li>
              <li>
                <span>Five-Star Hotels</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <MixedWords
        className="leading-6 md:leading-8 text-xs md:text-sm lg:text-base max-w-[500px] md:max-w-3xl"
        tag="p"
      >
        Our food and beverage consulting services are tailored to every business
        model—startups, cloud kitchens, luxury hotel brands, and everything in
        between. We bring together{" "}
        <span className="bold">
          restaurant business consulting, beverage development consulting
        </span>{" "}
        and <span className="bold">restaurant branding services</span> across <span className="bold">concept creation, operations,</span>{" "}
        and growth to ensure your venture runs efficiently and profitably.
      </MixedWords>
    </section>
  );
};
