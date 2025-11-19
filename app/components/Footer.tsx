import Image from "next/image";

export const Footer = () => {
  return (
    <footer
      className="w-full bg-linear-to-b from-[#e5a178] to-[#a7653d]"
    >
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-5 text-[#181a1b]">
        <div className="flex gap-6 flex-wrap items-center">
          <aside className="max-w-[280px] flex flex-col gap-2">
            <Image
              src="/eatitude_logo_black_white.svg"
              alt="Eatitude Logo"
              className="object-contain"
              width={150}
              height={150}
            />
            <h4 className="secondary font-bold">Crafted with Flavour, driven by passion.</h4>
            <p className="text-sm font-semibold">Eatitude helps F&B brands grow with bold ideas and tasty strategies.</p>
            <div className="mt-4">
                <ul className="flex gap-1">
                    <li className="testing w-8 h-8"></li>
                    <li className="testing w-8 h-8"></li>
                    <li className="testing w-8 h-8"></li>
                </ul>
            </div>
          </aside>
          <div className="flex flex-1 flex-wrap gap-4 justify-center">
            <div className="footer-group min-w-[280px] flex-1">
              <h6 className="font-bold mb-3 secondary text-lg">Quick Links</h6>
              <ul className="flex flex-col gap-2">
                <li className="font-medium text-sm">
                  <a href="#">Home</a>
                </li>
                <li className="font-medium text-sm">
                  <a href="#">About us</a>
                </li>
                <li className="font-medium text-sm">
                  <a href="#">Our Services</a>
                </li>
                <li className="font-medium text-sm">
                  <a href="#">Testimonials</a>
                </li>
                <li className="font-medium text-sm">
                  <a href="#">Blog</a>
                </li>
                <li className="font-medium text-sm">
                  <a href="#">Contact Us</a>
                </li>
              </ul>
            </div>
            <div className="footer-group min-w-[280px] flex-1">
              <h6 className="font-bold mb-3 secondary text-lg">Legal & Info</h6>
              <ul className="flex flex-col gap-2">
                <li className="font-medium text-sm">
                  <a href="#">Privacy Policy</a>
                </li>
                <li className="font-medium text-sm">
                  <a href="#">Terms & Conditions</a>
                </li>
                <li className="font-medium text-sm">
                  <a href="#">Careers</a>
                </li>
              </ul>
            </div>
            <div className="footer-group min-w-[280px] flex-1">
              <h6 className="font-bold mb-3 secondary text-lg">Contact Info</h6>
              <ul className="flex flex-col gap-2">
                <li className="font-medium text-sm">
                  <a href="#">7/88, East Coast Road, Kovalam, Chennai - 603112</a>
                </li>
                <li className="font-medium text-sm">
                  <a href="#">koushik@eatitude.com</a>
                </li>
                <li className="font-medium text-sm">
                  <a href="#">+91 96000 45168</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-4 w-fit ml-auto">
            <span className="text-sm font-bold">©2025 Eatitude. All Rights Reserved.</span>
        </div>
      </section>
    </footer>
  );
};
