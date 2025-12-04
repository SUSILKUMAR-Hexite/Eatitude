"use client";

import { sendFormData } from "@/server/actions";
import { Card } from "./Card";
import { useState } from "react";
import { useRouter } from "next/navigation";

const fields = [
  {
    fieldLabel: "Name",
    fieldName: "client-name",
    fieldId: "contact-name",
    fieldType: "text",
    required: true,
  },
  {
    fieldLabel: "Email",
    fieldName: "client-email",
    fieldId: "contact-email",
    fieldType: "email",
    required: true,
  },
  {
    fieldLabel: "Phone",
    fieldName: "client-phone",
    fieldId: "contact-phone",
    fieldType: "tel",
    required: true,
  },
  {
    fieldLabel: "Preferred mode of contact & availability",
    fieldName: "client-preferred-mode",
    fieldType: "radio",
    required: false,
    options: [
      { value: "call", id: "contact-call", label: "Call" },
      { value: "whatsapp", id: "contact-whatsapp", label: "WhatsApp" },
      { value: "email", id: "contact-mail", label: "Email" },
    ],
  },
  {
    fieldLabel: "What type of F&B business do you run?:",
    fieldName: "client-business",
    fieldId: "business",
    fieldType: "select",
    required: false,
    options: [
      { value: "restaurant", label: "Restaurant" },
      { value: "cafe", label: "Cafe" },
      { value: "cloud_kitchen", label: "Cloud Kitchen" },
      { value: "qsr", label: "QSR" },
      { value: "bakery_pastry_shop", label: "Bakery / Pastry Shop" },
      { value: "others", label: "Others" },
    ],
  },
  {
    fieldLabel: "What support are you looking for from Eatitude?",
    fieldName: "client-support",
    fieldId: "support",
    fieldType: "select",
    required: true,
    options: [
      { value: "menu_engineering", label: "Menu Engineering" },
      { value: "kitchen_planning_setup", label: "Kitchen Planning and Setup" },
      { value: "staff_training", label: "Staff Training" },
      { value: "machinery", label: "Machinery" },
      { value: "material", label: "Material" },
      { value: "marketing", label: "Marketing" },
      { value: "management", label: "Management" },
      { value: "others", label: "Others" },
    ],
  },
];


export const ContactForm = () => {
  const router = useRouter();
  
  const [selectedBusiness, setSelectedBusiness] = useState("");
  
  const [selectedSupport, setSelectedSupport] = useState("");

  const selectHandler = (event: any, fieldName: string) => {
    const value = event.target.value;

    if (fieldName === "client-business") setSelectedBusiness(value);
    if (fieldName === "client-support") setSelectedSupport(value);
  };

  const formSubmitHandler = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      const form = event.currentTarget;
      const formData = new FormData(form);

      // const raw: Record<string, FormDataEntryValue> = Object.fromEntries(
      //   formData.entries()
      // );

      // const values = Object.fromEntries(
      //   Object.entries(raw).map(([k, v]) => [k, typeof v === "string" ? v : v])
      // ) as Record<string, string>;

      const result = await sendFormData(formData);

      if(result){
        router.push('/thank-you');
      }
    } catch {
      console.log("Something went wrong");
    }
  };

  return (
    <div className="flex flex-col gap-12 w-full max-w-5xl items-center justify-center">
      <div className="flex flex-col gap-3 md:gap-5 w-full">
        <h2 className="font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center">
          Contact Us
        </h2>
        <p className="text-sm md:text-base lg:text-lg text-center font-extralight contact-form-message">
          You’ve got the passion. We’ve got the plan. Let’s create a business
          that tastes like success.
        </p>
      </div>
      {/* <div className="flex flex-col gap-4 items-center justify-center w-full">
        <div className="w-[300px] h-[300px] border"></div>
        <form className="contact-form w-full" onSubmit={formSubmitHandler}>
          <Card className="p-8 min-w-[300px] flex flex-col gap-2 rounded-2xl">
            <div className="contact-fields">
              {fields.map((field: any, index: number) => {
                const { fieldLabel, fieldName, fieldId, fieldType } = field;

                const isInput = fieldType === "text" || fieldType === "email";

                const isPhone = fieldType === "tel";

                const isSelect = fieldType === "select";

                const isRadio = fieldType === "radio";

                return (
                  <div
                    className="contact-field"
                    data-field-num={index + 1}
                    key={`contact-field-key-${index}`}
                  >
                    <label htmlFor={fieldId}>{fieldLabel}</label>
                    {isInput && (
                      <input
                        type={fieldType}
                        required={field.required}
                        name={fieldName}
                        id={fieldId}
                      />
                    )}
                    {isPhone && (
                      <input
                        type={fieldType}
                        required={field.required}
                        pattern="[0-9]{10}"
                        name={fieldName}
                        id={fieldId}
                      />
                    )}
                    {isSelect && (
                      <div className="flex flex-col gap-2">
                        <select
                          id={fieldId}
                          name={fieldName}
                          onChange={(event) => selectHandler(event, fieldName)}
                          required={field.required}
                        >
                          <option value="">Select</option>
                          {field.options.map((option: any, index: number) => {
                            return (
                              <option
                                key={`${fieldName}-option-${index}`}
                                value={option.label}
                              >
                                {option.label}
                              </option>
                            );
                          })}
                        </select>
                        {fieldName === "client-business" &&
                          selectedBusiness === "others" && (
                            <textarea
                              name={fieldName}
                              id={fieldId}
                              placeholder="Enter about your business here..."
                            ></textarea>
                          )}
                        {fieldName === "client-support" &&
                          selectedSupport === "others" && (
                            <textarea
                              name={fieldName}
                              required
                              placeholder="Enter what kind of support you need..."
                            ></textarea>
                          )}
                      </div>
                    )}
                    {isRadio && (
                      <ul>
                        {field.options.map((option: any, index: number) => 
                            <li key={`${fieldName}-option-${index}`}>
                              <label>
                                <input
                                  type="radio"
                                  name={fieldName}
                                  id={option.id}
                                  value={option.label}
                                  defaultChecked={index === 0}
                                />
                                <span>{option.label}</span>
                              </label>
                            </li>
                        )}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
            <button className="px-2 py-1.5 mt-4 text-[#181A1B] font-bold cursor-pointer rounded-4xl self-end min-w-[200px]">
              Submit
            </button>
          </Card>
        </form>
      </div> */}
    </div>
  );
};
