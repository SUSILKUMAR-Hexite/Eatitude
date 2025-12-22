"use client";

import { sendFormData } from "@/server/actions";
import { Card } from "./Card";
import { JSX, useState, forwardRef, useRef } from "react";
import { useRouter } from "next/navigation";
import TurnStile from "@components/TurnStile";
import clsx from "clsx";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import { isValidPhoneNumber } from "react-phone-number-input";
import { MixedWords } from "./MixedWords";

const fields = [
  {
    fieldCategory: "Basic Details",
    fields: [
      {
        fieldLabel: "Full Name",
        fieldName: "client-name",
        fieldId: "contact-name",
        fieldType: "text",
        required: true,
      },
      {
        fieldLabel: "Email Address",
        fieldName: "client-email",
        fieldId: "contact-email",
        fieldType: "email",
        required: true,
      },
      {
        fieldLabel: "Phone Number",
        fieldName: "client-phone",
        fieldId: "contact-phone",
        fieldType: "tel",
        required: true,
      },
      {
        fieldLabel: "Location",
        fieldName: "client-location",
        fieldId: "contact-location",
        fieldType: "text",
        required: true,
      },
    ],
  },
  {
    fieldCategory: "Business Information",
    fields: [
      {
        fieldLabel: "Business Stage",
        fieldName: "client-business",
        fieldType: "select",
        fieldId: "business",
        required: true,
        options: [
          { value: "startup", label: "Startup" },
          { value: "scale_up", label: "Scale-up" },
          { value: "revival", label: "Revival" },
        ],
      },
      {
        fieldLabel: "F&B Format",
        fieldName: "client-fb",
        fieldId: "format",
        fieldType: "select",
        required: true,
        options: [
          { value: "hotels", label: "Hotels" },
          { value: "catering", label: "Catering" },
          { value: "pubs", label: "Pubs" },
          { value: "restaurants", label: "Restaurants" },
          { value: "bistros", label: "Bistros" },
          { value: "cafes", label: "Cafes" },
          { value: "cloud_kitchens", label: "Cloud Kitchens" },
          { value: "kiosks", label: "Kiosks" },
          { value: "food_trucks", label: "Food Trucks" },
          { value: "others", label: "Others" },
        ],
      },
      {
        fieldLabel: "Service Required",
        fieldName: "client-service",
        fieldId: "service",
        fieldType: "select",
        required: true,
        options: [
          { value: "menu", label: "Menu" },
          { value: "manpower", label: "Manpower" },
          { value: "material", label: "Material" },
          { value: "machinery", label: "Machinery" },
          { value: "mood", label: "Mood (Ambience & Experience)" },
          { value: "marketing", label: "Marketing" },
          { value: "management", label: "Management" },
          { value: "money", label: "Money (Costing, Pricing, Finance)" },
          { value: "others", label: "Others" },
        ],
      },
    ],
  },
  {
    fieldCategory: "Additional Information",
    fields: [
      {
        fieldLabel: "How did you hear about us?",
        fieldName: "client-source",
        fieldId: "source",
        fieldType: "select",
        required: false,
        options: [
          { value: "instagram", label: "Instagram" },
          { value: "referral", label: "Referral" },
          { value: "google", label: "Google" },
          { value: "website", label: "Website" },
          { value: "others", label: "Others" },
        ],
      },
      {
        fieldLabel: "Describe your requirement, challenges, or expectations",
        fieldName: "client-requirement",
        fieldId: "requirement",
        fieldType: "text-area",
        required: false,
      },
    ],
  },
];

export const ContactForm = () => {
  const router = useRouter();

  const [token, setToken] = useState("");

  const [selectedFormat, setSelectedFormat] = useState("");

  const [selectedService, setSelectedService] = useState("");

  const [selectedSource, setSelectedSource] = useState("");

  const [phone, setPhone] = useState<string | undefined>();

  const phoneInputRef = useRef<HTMLInputElement | null>(null);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState({ status: false, msg: "" });

  // const errorProps = {
  //   attributes: {
  //     content: `<em>${error.msg}</em>`,
  //   },
  //   className: "font-bold text-sm md:text-base lg:text-lg leading-6 flex-1",
  //   tag: "p" as keyof JSX.IntrinsicElements,
  // };

  const handleError = (msg: string) => setError({ status: msg !== "", msg });

  const selectHandler = (event: any, fieldName: string) => {
    const value = event.target.value;

    if (fieldName === "client-fb") setSelectedFormat(value);
    if (fieldName === "client-service") setSelectedService(value);
    if (fieldName === "client-source") setSelectedSource(value);
  };

  const formSubmitHandler = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    handleError("");

    if (!phone || !isValidPhoneNumber(phone)) {
      handleError("Please enter a valid phone number");
      phoneInputRef.current?.focus();
      setLoading(false);
      return;
    }

    try {
      const form = event.currentTarget;

      const formData = new FormData(form);

      const result = await sendFormData(formData, { token });

      if (result) {
        router.push("/thank-you");
      } else {
        router.push("/");
      }
    } catch {
      console.log("Something went wrong");
    }
  };

  return (
    <>
      {error.status && (
        <MixedWords
          {...{
            attributes: {
              content: `<mark>&nbsp;${error.msg}&nbsp</mark>`,
            },
            anim: false,
            className:
              "font-bold text-sm md:text-base lg:text-lg leading-6 flex-1",
            tag: "p" as keyof JSX.IntrinsicElements,
          }}
        />
      )}
      <form
        className="contact-form w-fit lg:w-full"
        onSubmit={formSubmitHandler}
      >
        <Card className="p-6 md:p-8 min-w-[300px] flex flex-col gap-2 rounded-2xl">
          <div className="contact-fields flex flex-col lg:flex-row lg:justify-between gap-6">
            {fields.map((field: any, index: number) => {
              const { fieldCategory, fields: subFields } = field;

              return (
                <div
                  key={`field-index-${index}`}
                  className="sm:min-w-[250] md:min-w-[300]"
                >
                  <span className="block mb-4 category text-lg md:text-xl tracking-wide font-extrabold bg-linear-to-b from-[#E96F24] to-[#E27735] bg-clip-text text-transparent text-center">
                    {fieldCategory}
                  </span>
                  <div className="flex flex-col gap-4">
                    {subFields.map((subField: any, index: number) => {
                      const {
                        fieldLabel,
                        fieldName,
                        fieldId,
                        fieldType,
                        required,
                      } = subField;

                      const isInput =
                        fieldType === "text" || fieldType === "email";

                      const isPhone = fieldType === "tel";

                      const isSelect = fieldType === "select";

                      const isTextArea = fieldType === "text-area";

                      return (
                        <div
                          className="contact-field"
                          data-field-num={`${index + 1}.`}
                          key={`sub-field-index-${index}`}
                        >
                          <label
                            htmlFor={fieldId}
                            className={clsx("w-fit", { required: required })}
                          >
                            {fieldLabel}
                          </label>
                          {isInput && (
                            <input
                              type={fieldType}
                              required={required}
                              name={fieldName}
                              id={fieldId}
                            />
                          )}
                          {isPhone && (
                            <>
                              <PhoneInput
                                autoFocus={error.status}
                                international
                                defaultCountry="IN"
                                countryCallingCodeEditable={false}
                                value={phone}
                                onChange={setPhone}
                                placeholder="Phone number"
                                inputComponent={forwardRef(
                                  (props, ref) => (
                                    <input
                                      {...props}
                                      ref={ref as React.Ref<HTMLInputElement>}
                                    />
                                  )
                                )}
                                inputRef={phoneInputRef}
                              />

                              <input
                                type="hidden"
                                name={fieldName}
                                value={phone || ""}
                                required={required}
                              />
                            </>
                          )}

                          {isTextArea && (
                            <textarea name={fieldName} id={fieldId}></textarea>
                          )}
                          {isSelect && (
                            <div className="flex flex-col gap-2">
                              <select
                                id={fieldId}
                                name={fieldName}
                                onChange={(event) =>
                                  selectHandler(event, fieldName)
                                }
                                required={required}
                              >
                                <option value="">Select</option>
                                {subField.options.map(
                                  (option: any, index: number) => {
                                    return (
                                      <option
                                        key={`${fieldName}-option-${index}`}
                                        value={option.value}
                                      >
                                        {option.label}
                                      </option>
                                    );
                                  }
                                )}
                              </select>
                              {fieldName === "client-fb" &&
                                selectedFormat === "others" && (
                                  <textarea
                                    name={`${fieldName}-others`}
                                    id={fieldId}
                                    placeholder="Please Specify"
                                  ></textarea>
                                )}
                              {fieldName === "client-service" &&
                                selectedService === "others" && (
                                  <textarea
                                    name={`${fieldName}-others`}
                                    required
                                    placeholder="Please Specify"
                                  ></textarea>
                                )}
                              {fieldName === "client-source" &&
                                selectedSource === "others" && (
                                  <textarea
                                    name={`${fieldName}-others`}
                                    required
                                    placeholder="Please Specify"
                                  ></textarea>
                                )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
          <button
            className="px-2 py-1.5 mt-4 text-[#181A1B] font-bold cursor-pointer rounded-4xl self-end min-w-[200px]"
            disabled={!token || loading}
          >
            {!token || loading ? (
              <div className="loader mx-auto" />
            ) : (
              <span>Submit</span>
            )}
          </button>
        </Card>
      </form>
      <TurnStile onVerify={(t: string) => setToken(t)} />
    </>
  );
};
