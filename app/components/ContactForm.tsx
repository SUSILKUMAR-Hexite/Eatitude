import { Card } from "./Card";

export const ContactForm = () => {
  return (
    <div className="flex flex-col gap-12 w-full max-w-5xl items-center justify-center">
      <div className="flex flex-col gap-3 md:gap-5 w-full">
        <h2 className="font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center">
          Contact Us
        </h2>
        <p className="text-sm md:text-base lg:text-lg text-center font-extralight">
          You’ve got the passion. We’ve got the plan. Let’s create a business
          that tastes like success.
        </p>
      </div>
      <div className="flex flex-wrap gap-4 items-center justify-center">
        <div className="w-[300px] h-[300px] border"></div>
        <form className="contact-form">
          <Card className="p-8 min-w-[300px] flex flex-col gap-4 rounded-2xl">
            <div className="flex flex-col gap-6 justify-center contact-fields">
              <div className="contact-field">
                <label htmlFor="name">Name:</label>
                <input type="text" name="name" id="name" />
              </div>
              <div className="contact-field">
                <label htmlFor="email">Email:</label>
                <input type="email" name="email" id="email" />
              </div>
              <div className="contact-field">
                <label htmlFor="contact">Phone:</label>
                <input type="text" name="contact" id="contact" />
              </div>
              <div className="contact-field">
                <label>What type of F&B business do you run?:</label>
                <ul>
                  <li>
                    <label htmlFor="restaurant">
                      <input type="checkbox" name="business" id="restaurant" />
                      <span>Restaurant</span>
                    </label>
                  </li>
                  <li>
                    <label htmlFor="cafe">
                      <input type="checkbox" name="business" id="cafe" />
                      <span>Cafe</span>
                    </label>
                  </li>
                  <li>
                    <label htmlFor="cloud-kitchen">
                      <input
                        type="checkbox"
                        name="business"
                        id="cloud-kitchen"
                      />
                      <span>Cloud Kitchen</span>
                    </label>
                  </li>
                  <li>
                    <label htmlFor="qsr">
                      <input type="checkbox" name="business" id="qsr" />
                      <span>Restaurant</span>
                    </label>
                  </li>
                  <li>
                    <label htmlFor="bakery-pastry">
                      <input
                        type="checkbox"
                        name="business"
                        id="bakery-pastry"
                      />
                      <span>Bakery / Pastry Shop</span>
                    </label>
                  </li>
                  <li>
                    <label htmlFor="other">
                      <input type="checkbox" name="business" id="other" />
                      <span>Others</span>
                    </label>
                  </li>
                </ul>
              </div>
            </div>
            <button className="bg-white px-2 py-1.5 mt-4 text-[#181A1B] font-bold cursor-pointer rounded-4xl">
              Submit
            </button>
          </Card>
        </form>
      </div>
    </div>
  );
};
