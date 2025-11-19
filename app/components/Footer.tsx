import Image from "next/image";

const LAT = "12.79609777786769";
const LONG = "80.24109406259538";

export const Footer = () => {
  return (
    <footer
      className="w-full bg-linear-to-b header from-[#e5a178] to-[#a7653d] rounded-t-2xl" style={{background: 'linear-gradient(#0c0c0ccc, #181a1bcc)', boxShadow: 'inset 1px 1px 2px #606060, inset -1px -1px 1px #291a10'}}
    >
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-5 text-[#e4e6e7]">
        <div className="flex gap-6 flex-wrap items-center">
          <aside className="max-w-[280px] flex flex-col gap-2 self-start md:self-center">
            <div className="w-32 h-24">
                <Image
                src="/eatitude_logo_orange_white.svg"
                alt="Eatitude Logo"
                className="object-contain w-full h-full"
                width={150}
                height={150}
                />
            </div>
            <h4 className="secondary font-light text-base md:text-lg">Crafted with Flavour, driven by passion.</h4>
            <p className="text-sm font-light">Eatitude helps F&B brands grow with bold ideas and tasty strategies.</p>
            <div className="mt-4">
                <ul className="flex gap-1">
                    <li className="testing w-8 h-8"></li>
                    <li className="testing w-8 h-8"></li>
                    <li className="testing w-8 h-8"></li>
                </ul>
            </div>
          </aside>
          <div className="flex flex-1 flex-wrap gap-4 justify-center">
            <div className="footer-group min-w-[250px] max-w-[250px] flex-1">
              <h6 className="font-medium mb-3 secondary text-lg">Quick Links</h6>
              <ul className="flex flex-col gap-2">
                <li className="font-medium text-sm">
                  <a href="#hero-section">Home</a>
                </li>
                <li className="font-medium text-sm">
                  <a href="#our-story-section">Our Story</a>
                </li>
                <li className="font-medium text-sm">
                  <a href="#our-services-section">Our Services</a>
                </li>
                <li className="font-medium text-sm">
                  <a href="#testimonials-section">Testimonials</a>
                </li>
                {/* <li className="font-medium text-sm">
                  <a href="#">Blog</a>
                </li> */}
                <li className="font-medium text-sm">
                  <a href="#contact-us-section">Contact Us</a>
                </li>
              </ul>
            </div>
            <div className="footer-group min-w-[250px] max-w-[250px] flex-1">
              <h6 className="font-medium mb-3 secondary text-lg">Legal & Info</h6>
              <ul className="flex flex-col gap-2">
                <li className="font-medium text-sm">
                  <a href="#">Privacy Policy</a>
                </li>
                <li className="font-medium text-sm">
                  <a href="#">Terms & Conditions</a>
                </li>
                <li className="font-medium text-sm">
                  <a href="#careers-section">Careers</a>
                </li>
              </ul>
            </div>
            <div className="footer-group min-w-[250px] max-w-[250px] flex-1">
              <h6 className="font-medium mb-3 secondary text-lg">Contact Info</h6>
              <ul className="flex flex-col gap-2">
                <li className="font-medium text-sm">
                  <a href={`https://www.google.com/maps/dir/?api=1&destination=${LAT},${LONG}`} target="_blank">7/88, East Coast Road, Kovalam, Chennai - 603112</a>
                </li>
                <li className="font-medium text-sm">
                  <a href="mailto:koushik@eatitude.com" target="_blank">koushik@eatitude.com</a>
                </li>
                <li className="font-medium text-sm">
                  <a href="https://wa.me/919600045168" target="_blank">+91 96000 45168</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-4 w-fit ml-auto">
            <span className="text-sm font-light">©2025 Eatitude. All Rights Reserved.</span>
        </div>
      </section>
    </footer>
  );
};
