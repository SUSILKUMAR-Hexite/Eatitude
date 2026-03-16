import Image from "next/image";

const LAT = "12.870640737543928";
const LONG = "80.2469331244857";

const instagramLogo = `<svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" xml:space="preserve" width="100%" height="100%" viewBox="-143 145 512 512"><path d="M113 145c-141.4 0-256 114.6-256 256s114.6 256 256 256 256-114.6 256-256-114.6-256-256-256zm159.8 415.7c-20.8 20.8-44.9 37.1-71.8 48.4-27.8 11.8-57.4 17.7-88 17.7-30.5 0-60.1-6-88-17.7-26.9-11.4-51.1-27.7-71.8-48.4-20.8-20.8-37.1-44.9-48.4-71.8C-107 461.1-113 431.5-113 401s6-60.1 17.7-88c11.4-26.9 27.7-51.1 48.4-71.8 20.9-20.8 45-37.1 71.9-48.5C52.9 181 82.5 175 113 175s60.1 6 88 17.7c26.9 11.4 51.1 27.7 71.8 48.4 20.8 20.8 37.1 44.9 48.4 71.8 11.8 27.8 17.7 57.4 17.7 88 0 30.5-6 60.1-17.7 88-11.4 26.9-27.7 51.1-48.4 71.8z"/><path d="M191.6 273h-157c-27.3 0-49.5 22.2-49.5 49.5v157.1c0 27.3 22.2 49.5 49.5 49.5h157c27.3 0 49.5-22.2 49.5-49.5V322.4c-.1-27.2-22.3-49.4-49.5-49.4zm14.2 29.5h5.7v43.4l-43.3.1-.1-43.4 37.7-.1zM76.5 374.7c8.2-11.3 21.5-18.8 36.5-18.8s28.3 7.4 36.5 18.8c5.4 7.4 8.5 16.5 8.5 26.3 0 24.8-20.2 45.1-45.1 45.1C88 446.1 68 425.8 68 401c0-9.8 3.2-18.9 8.5-26.3zm139.6 104.8c0 13.5-11 24.5-24.5 24.5h-157c-13.5 0-24.5-11-24.5-24.5V374.7h38.2c-3.3 8.1-5.2 17-5.2 26.3 0 38.6 31.4 70 70 70s70-31.4 70-70c0-9.3-1.9-18.2-5.2-26.3h38.2v104.8z"/></svg>`;

const linkedInLogo = `<svg xmlns="http://www.w3.org/2000/svg" xml:space="preserve" width="100%" height="100%" fill="currentColor" viewBox="-143 145 512 512"><path d="M113 145c-141.4 0-256 114.6-256 256s114.6 256 256 256 256-114.6 256-256-114.6-256-256-256zm159.8 415.7c-20.8 20.8-44.9 37.1-71.8 48.4-27.8 11.8-57.4 17.7-88 17.7-30.5 0-60.1-6-88-17.7-26.9-11.4-51.1-27.7-71.8-48.4-20.8-20.8-37.1-44.9-48.4-71.8C-107 461.1-113 431.5-113 401s6-60.1 17.7-88c11.4-26.9 27.7-51.1 48.4-71.8 20.9-20.8 45-37.1 71.9-48.5C52.9 181 82.5 175 113 175s60.1 6 88 17.7c26.9 11.4 51.1 27.7 71.8 48.4 20.8 20.8 37.1 44.9 48.4 71.8 11.8 27.8 17.7 57.4 17.7 88 0 30.5-6 60.1-17.7 88-11.4 26.9-27.7 51.1-48.4 71.8z"/><path d="M-8.5 348.4h49.9v159.7H-8.5zM15.4 273c-18.4 0-30.5 11.9-30.5 27.7 0 15.5 11.7 27.7 29.8 27.7h.4c18.8 0 30.5-12.3 30.4-27.7-.4-15.8-11.7-27.7-30.1-27.7zM177.7 346.9c-28.6 0-46.5 15.6-49.8 26.6v-25.1H71.8c.7 13.3 0 159.7 0 159.7h56.1v-86.3c0-4.9-.2-9.7 1.2-13.1 3.8-9.6 12.1-19.6 27-19.6 19.5 0 28.3 14.8 28.3 36.4v82.6H241v-88.8c0-49.4-27.8-72.4-63.3-72.4z"/></svg>`;

const youtubeLogo = `<svg xmlns="http://www.w3.org/2000/svg" xml:space="preserve" width="100%" height="100%" fill="currentColor" viewBox="-143 145 512 512"><path d="M113 145c-141.4 0-256 114.6-256 256s114.6 256 256 256 256-114.6 256-256-114.6-256-256-256zm159.8 415.7c-20.8 20.8-44.9 37.1-71.8 48.4-27.8 11.8-57.4 17.7-88 17.7-30.5 0-60.1-6-88-17.7-26.9-11.4-51.1-27.7-71.8-48.4-20.8-20.8-37.1-44.9-48.4-71.8C-107 461.1-113 431.5-113 401s6-60.1 17.7-88c11.4-26.9 27.7-51.1 48.4-71.8 20.9-20.8 45-37.1 71.9-48.5C52.9 181 82.5 175 113 175s60.1 6 88 17.7c26.9 11.4 51.1 27.7 71.8 48.4 20.8 20.8 37.1 44.9 48.4 71.8 11.8 27.8 17.7 57.4 17.7 88 0 30.5-6 60.1-17.7 88-11.4 26.9-27.7 51.1-48.4 71.8z"/><path d="M196.9 311.2H29.1s-44.1 0-44.1 44.1v91.5s0 44.1 44.1 44.1h167.8s44.1 0 44.1-44.1v-91.5s0-44.1-44.1-44.1zm-118 139.1v-98.5l83.8 49.3-83.8 49.2z"/></svg>`;

const twitterLogo = `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="m7 17l4.194-4.193M17 7l-4.193 4.194m0 0L9.777 7H7l4.194 5.807m1.612-1.614L17 17h-2.778l-3.028-4.193"/><path d="M22 12c0 5.523-4.477 10-10 10S2 17.523 2 12S6.477 2 12 2s10 4.477 10 10Z"/></g></svg>`;

const facebookLogo = `<svg xmlns="http://www.w3.org/2000/svg" xml:space="preserve" width="100%" height="100%" fill="currentColor" viewBox="-143 145 512 512"><path d="M113 145c-141.4 0-256 114.6-256 256s114.6 256 256 256 256-114.6 256-256-114.6-256-256-256zm159.8 415.7c-20.8 20.8-44.9 37.1-71.8 48.4-27.8 11.8-57.4 17.7-88 17.7-30.5 0-60.1-6-88-17.7-26.9-11.4-51.1-27.7-71.8-48.4-20.8-20.8-37.1-44.9-48.4-71.8C-107 461.1-113 431.5-113 401s6-60.1 17.7-88c11.4-26.9 27.7-51.1 48.4-71.8 20.9-20.8 45-37.1 71.9-48.5C52.9 181 82.5 175 113 175s60.1 6 88 17.7c26.9 11.4 51.1 27.7 71.8 48.4 20.8 20.8 37.1 44.9 48.4 71.8 11.8 27.8 17.7 57.4 17.7 88 0 30.5-6 60.1-17.7 88-11.4 26.9-27.7 51.1-48.4 71.8z"/><path d="M146.8 313.7c10.3 0 21.3 3.2 21.3 3.2l6.6-39.2s-14-4.8-47.4-4.8c-20.5 0-32.4 7.8-41.1 19.3-8.2 10.9-8.5 28.4-8.5 39.7v25.7H51.2v38.3h26.5v133h49.6v-133h39.3l2.9-38.3h-42.2v-29.9c0-10.3 9.2-14 19.5-14z"/></svg>`;

const mapIcon = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><path fill="currentColor" width="100%" height="100%" fill-rule="evenodd" d="M19.925 1.784c1.608-.602 3.178.968 2.575 2.575L16.072 21.5c-.715 1.906-3.488 1.65-3.842-.355l-1.364-7.727-7.727-1.364c-2.005-.353-2.26-3.127-.355-3.842l17.141-6.428Zm.702 1.873-17.14 6.428 7.727 1.363a2 2 0 0 1 1.622 1.622l1.364 7.728 6.427-17.14Z" clip-rule="evenodd"/></svg>`;

const mailIcon = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" width="100%" height="100%" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="m3 8 5.45 3.633c1.283.856 1.925 1.283 2.618 1.45a4.001 4.001 0 0 0 1.864 0c.694-.167 1.335-.594 2.618-1.45L21 8M6.2 19h11.6c1.12 0 1.68 0 2.108-.218a2 2 0 0 0 .874-.874C21 17.48 21 16.92 21 15.8V8.2c0-1.12 0-1.68-.218-2.108a2 2 0 0 0-.874-.874C19.48 5 18.92 5 17.8 5H6.2c-1.12 0-1.68 0-2.108.218a2 2 0 0 0-.874.874C3 6.52 3 7.08 3 8.2v7.6c0 1.12 0 1.68.218 2.108a2 2 0 0 0 .874.874C4.52 19 5.08 19 6.2 19Z"/></svg>`;

const phoneIcon = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width="100%" height="100%"><path fill="currentColor" d="m16.1 13.359-.528-.532.529.532Zm.456-.453.529.532-.529-.532Zm2.417-.317-.358.66.358-.66Zm1.91 1.039-.358.659.358-.659Zm.539 3.255.529.532-.53-.532Zm-1.42 1.412-.53-.531.53.531Zm-1.326.67.07.747-.07-.747Zm-9.86-4.238.528-.532-.529.532ZM4.002 5.746l-.749.042.749-.042Zm6.474 1.451.53.532-.53-.532Zm.157-2.654.6-.449-.6.45ZM9.374 2.86l-.601.45.6-.45ZM6.26 2.575l.53.532-.53-.532Zm-1.57 1.56-.528-.531.529.532Zm7.372 7.362.529-.532-.529.532Zm4.566 2.394.456-.453-1.058-1.064-.455.453 1.058 1.064Zm1.986-.643 1.91 1.039.716-1.318-1.91-1.038-.716 1.317Zm2.278 3.103-1.42 1.413 1.057 1.063 1.42-1.412-1.057-1.064Zm-2.286 1.867c-1.45.136-5.201.015-9.263-4.023l-1.057 1.063c4.432 4.407 8.65 4.623 10.459 4.454l-.14-1.494Zm-9.263-4.023c-3.871-3.85-4.512-7.087-4.592-8.492l-1.498.085c.1 1.768.895 5.356 5.033 9.47l1.057-1.063Zm1.376-6.18.286-.286L9.95 6.666l-.287.285 1.057 1.063Zm.515-3.921L9.974 2.41l-1.201.899 1.26 1.684 1.202-.899ZM5.733 2.043l-1.57 1.56 1.058 1.064 1.57-1.56-1.058-1.064Zm4.458 5.44c-.53-.532-.53-.532-.53-.53h-.002l-.003.004a1.064 1.064 0 0 0-.127.157c-.054.08-.113.185-.163.318a2.099 2.099 0 0 0-.088 1.071c.134.865.73 2.008 2.256 3.526l1.058-1.064c-1.429-1.42-1.769-2.284-1.832-2.692-.03-.194.001-.29.01-.312.005-.014.007-.015 0-.006a.276.276 0 0 1-.03.039l-.01.01a.203.203 0 0 1-.01.009l-.53-.53Zm1.343 4.546c1.527 1.518 2.676 2.11 3.542 2.242.443.068.8.014 1.071-.087a1.536 1.536 0 0 0 .42-.236.923.923 0 0 0 .05-.045l.007-.006.003-.003.001-.002s.002-.001-.527-.533c-.53-.532-.528-.533-.528-.533l.002-.002.002-.002.006-.005.01-.01a.383.383 0 0 1 .038-.03c.01-.007.007-.004-.007.002-.025.009-.123.04-.32.01-.414-.064-1.284-.404-2.712-1.824l-1.058 1.064Zm-1.56-9.62C8.954 1.049 6.95.834 5.733 2.044L6.79 3.107c.532-.529 1.476-.475 1.983.202l1.2-.9ZM4.752 5.704c-.02-.346.139-.708.469-1.036L4.163 3.604c-.537.534-.96 1.29-.909 2.184l1.498-.085Zm14.72 12.06c-.274.274-.57.428-.865.455l.139 1.494c.735-.069 1.336-.44 1.784-.885l-1.058-1.063ZM11.006 7.73c.985-.979 1.058-2.527.229-3.635l-1.201.899c.403.539.343 1.246-.085 1.673l1.057 1.063Zm9.52 6.558c.817.444.944 1.49.367 2.064l1.058 1.064c1.34-1.333.927-3.557-.71-4.446l-.716 1.318Zm-3.441-.849c.384-.382 1.002-.476 1.53-.19l.716-1.317c-1.084-.59-2.428-.427-3.304.443l1.058 1.064Z"/></svg>`;

export const Footer = () => {
  const date = new Date();

  return (
    <footer className="w-full bg-linear-to-b header rounded-t-2xl relative overflow-hidden">
      <div className="bubble orange bottom-left" style={{ left: "-5%" }} />
      <div className="bubble gray top-right" style={{ left: "85%" }} />
      <div
        className="backdrop-blur-2xl rounded-t-2xl"
        style={{
          background: "linear-gradient(#0c0c0ccc, #181a1bcc)",
          boxShadow: "inset 1px 1px 2px #606060, inset -1px -1px 1px #291a10",
        }}
      >
        <section className="max-w-7xl mx-auto px-6 lg:px-10 py-5 text-[#e4e6e7]">
          <div className="flex gap-8 flex-wrap lg:items-center flex-col lg:flex-row">
            <aside className="max-w-[250px] flex flex-col gap-2 self-start lg:self-center">
              <div className="w-32 h-24">
                <Image
                  src="/eatitude_logo_orange_white.svg"
                  alt="Eatitude Logo"
                  className="object-contain w-full h-full"
                  width={150}
                  height={150}
                />
              </div>
              <h3 className="secondary font-light text-base md:text-lg">
                Crafted with Flavour, driven by passion.
              </h3>
              <p className="text-sm font-light">
                Eatitude helps F&B brands grow with bold ideas and tasty
                strategies.
              </p>
              <div className="mt-4">
                <ul className="flex gap-2">
                  <li className="w-7 h-7 text-[#e27735]">
                    <a
                      href="https://www.instagram.com/eatitude_consultants/"
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Eatitude's Instagram URL"
                      dangerouslySetInnerHTML={{ __html: instagramLogo }}
                    />
                  </li>
                  <li className="w-7 h-7 text-[#e27735]">
                    <a
                      href="https://twitter.com/Eatitude_?s=20&t=1jVK0xONVg6xgQD9btP8Bg"
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Eatitude's X URL"
                      dangerouslySetInnerHTML={{ __html: twitterLogo }}
                    />
                  </li>
                  <li className="w-7 h-7 text-[#e27735]">
                    <a
                      href="https://www.facebook.com/eatitudeconsultants/"
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Eatitude's Facebook URL"
                      dangerouslySetInnerHTML={{ __html: facebookLogo }}
                    />
                  </li>
                  <li className="w-7 h-7 text-[#e27735]">
                    <a
                      href="https://www.linkedin.com/company/eatitude-consultants/"
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Eatitude's LinkedIn URL"
                      dangerouslySetInnerHTML={{ __html: linkedInLogo }}
                    />
                  </li>
                </ul>
              </div>
            </aside>
            <div className="flex flex-1 flex-wrap gap-6 justify-start lg:justify-center">
              <div className="footer-group w-[200px] min-w-[200px] flex-1">
                <h4 className="font-medium mb-4 secondary text-base md:text-lg">
                  Quick Links
                </h4>
                <ul className="flex flex-col gap-2 links-group">
                  <li className="font-light text-xs md:text-sm pl-6">
                    <a href="/#hero-section">Home</a>
                  </li>
                  <li className="font-light text-xs md:text-sm pl-6">
                    <a href="/#our-story-section">Our Story</a>
                  </li>
                  <li className="font-light text-xs md:text-sm pl-6">
                    <a href="/#our-services-section">Our Services</a>
                  </li>
                  {/* <li className="font-light text-xs md:text-sm pl-6">
                    <a href="/#testimonials-section">Testimonials</a>
                  </li> */}
                  <li className="font-light text-xs md:text-sm pl-6">
                    <a href="/about-us">About us</a>
                  </li>
                  {/* <li className="font-light text-xs md:text-sm pl-6">
                  <a href="#">Blog</a>
                </li> */}
                  <li className="font-light text-xs md:text-sm pl-6">
                    <a href="/contact">Contact Us</a>
                  </li>
                  <li className="font-light text-xs md:text-sm pl-6">
                    <a href="/blog">Blogs</a>
                  </li>
                </ul>
              </div>
              <div className="footer-group w-[200px] min-w-[200px] flex-1">
                <h4 className="font-medium mb-4 secondary text-base md:text-lg">
                  Services
                </h4>
                <ul className="flex flex-col gap-2 links-group">
                  <li className="font-light text-xs md:text-sm pl-6 leading-5">
                    <a href="/menu-innovation-and-strategy">Menu Innovation and Strategy</a>
                  </li>
                  <li className="font-light text-xs md:text-sm pl-6 leading-5">
                    <a href="/manpower-consulting">Manpower consulting</a>
                  </li>
                  <li className="font-light text-xs md:text-sm pl-6 leading-5">
                    <a href="/material-sourcing">Materials Sourcing</a>
                  </li>
                  <li className="font-light text-xs md:text-sm pl-6 leading-5">
                    <a href="/machinery-and-equipment">Machinery and Equipment</a>
                  </li>
                  <li className="font-light text-xs md:text-sm pl-6 leading-5">
                    <a href="/management-consulting">Management Consulting</a>
                  </li>
                  <li className="font-light text-xs md:text-sm pl-6 leading-5">
                    <a href="/food-and-beverage-marketing-strategy">F&B Marketing Strategy</a>
                  </li>
                </ul>
              </div>
              <div className="footer-group w-[200px] min-w-[200px] flex-1">
                <h4 className="font-medium mb-4 secondary text-lg">
                  Legal & Info
                </h4>
                <ul className="flex flex-col gap-2 links-group">
                  <li className="font-light text-xs md:text-sm pl-6">
                    <a href="/privacy-policy">Privacy Policy</a>
                  </li>
                  <li className="font-light text-xs md:text-sm pl-6">
                    <a href="/terms-conditions">Terms & Conditions</a>
                  </li>
                  <li className="font-light text-xs md:text-sm pl-6">
                    <a href="/career">Careers</a>
                  </li>
                </ul>
              </div>
              <div className="footer-group w-[200px] min-w-[200px] flex-1">
                <h4 className="font-medium mb-4 secondary text-lg">Contact</h4>
                <ul className="flex flex-col gap-2">
                  <li className="font-light text-xs md:text-sm pl-6">
                    <a
                      href={`https://www.google.com/maps?q=${LAT},${LONG}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex gap-2 items-center"
                    >
                      {/* <span
                      className="w-5 h-5 inline-block"
                      dangerouslySetInnerHTML={{ __html: mapIcon }}
                    /> */}
                      <span className="leading-5">
                        Eatitude Head Quarters,<br/> II Floor, No 18, <br/>VGP 2nd Main Road, <br/>East Coast Rd, Uthandi, <br/>Chennai - 600119
                      </span>
                    </a>
                  </li>
                  <li className="font-light text-xs md:text-sm pl-6">
                    <a
                      href="mailto:tandav@eatitude.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex gap-2 items-center"
                    >
                      {/* <span
                      className="w-4 h-4 inline-block"
                      dangerouslySetInnerHTML={{ __html: mailIcon }}
                    /> */}
                      <span>tandav@eatitude.com</span>
                    </a>
                  </li>
                  <li className="font-light text-xs md:text-sm pl-6">
                    <a
                      href="https://wa.me/919600046043"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex gap-2 items-center"
                    >
                      {/* <span
                      className="w-4 h-4 inline-block"
                      dangerouslySetInnerHTML={{ __html: phoneIcon }}
                    /> */}
                      <span>+91 96000 46043</span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="mt-4 w-fit ml-auto">
            <span className="text-sm font-light">
              © {date.getFullYear()} Eatitude. All Rights Reserved.
            </span>
          </div>
        </section>
      </div>
    </footer>
  );
};
