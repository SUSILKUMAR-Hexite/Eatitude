"use client";

import { Card } from "./Card";
import { JSX, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import TurnStile from "@components/TurnStile";
import clsx from "clsx";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import { isValidPhoneNumber } from "react-phone-number-input";
import { MixedWords } from "./MixedWords";

const FIELD_OPTIONS = {
  "client-fb": [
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
  "client-service": [
    { value: "menu", label: "Menu" },
    { value: "manpower", label: "Manpower" },
    { value: "material", label: "Material" },
    { value: "machinery", label: "Machinery" },
    { value: "mood", label: "Mood" },
    { value: "marketing", label: "Marketing" },
    { value: "management", label: "Management" },
    { value: "money", label: "Money" },
    { value: "all_the_above", label: "All the above" },
    { value: "others", label: "Others" },
  ],
  "client-source": [
    { value: "social_media", label: "Social Media" },
    { value: "internet", label: "Internet" },
    { value: "ai", label: "AI" },
    { value: "reference", label: "Reference" },
    { value: "others", label: "Others" },
  ],
};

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
        fieldLabel: "Country",
        fieldName: "client-country",
        fieldId: "contact-country",
        fieldType: "select",
        required: true,
        options: [
          { value: "AF", label: "Afghanistan" },
          { value: "AL", label: "Albania" },
          { value: "DZ", label: "Algeria" },
          { value: "AS", label: "American Samoa" },
          { value: "AD", label: "Andorra" },
          { value: "AO", label: "Angola" },
          { value: "AI", label: "Anguilla" },
          { value: "AQ", label: "Antarctica" },
          { value: "AG", label: "Antigua and Barbuda" },
          { value: "AR", label: "Argentina" },
          { value: "AM", label: "Armenia" },
          { value: "AW", label: "Aruba" },
          { value: "AU", label: "Australia" },
          { value: "AT", label: "Austria" },
          { value: "AZ", label: "Azerbaijan" },
          { value: "BS", label: "Bahamas" },
          { value: "BH", label: "Bahrain" },
          { value: "BD", label: "Bangladesh" },
          { value: "BB", label: "Barbados" },
          { value: "BY", label: "Belarus" },
          { value: "BE", label: "Belgium" },
          { value: "BZ", label: "Belize" },
          { value: "BJ", label: "Benin" },
          { value: "BM", label: "Bermuda" },
          { value: "BT", label: "Bhutan" },
          { value: "BO", label: "Bolivia" },
          { value: "BA", label: "Bosnia and Herzegovina" },
          { value: "BW", label: "Botswana" },
          { value: "BR", label: "Brazil" },
          { value: "BN", label: "Brunei" },
          { value: "BG", label: "Bulgaria" },
          { value: "BF", label: "Burkina Faso" },
          { value: "BI", label: "Burundi" },
          { value: "KH", label: "Cambodia" },
          { value: "CM", label: "Cameroon" },
          { value: "CA", label: "Canada" },
          { value: "CV", label: "Cape Verde" },
          { value: "KY", label: "Cayman Islands" },
          { value: "CF", label: "Central African Republic" },
          { value: "TD", label: "Chad" },
          { value: "CL", label: "Chile" },
          { value: "CN", label: "China" },
          { value: "CO", label: "Colombia" },
          { value: "KM", label: "Comoros" },
          { value: "CG", label: "Congo" },
          { value: "CR", label: "Costa Rica" },
          { value: "HR", label: "Croatia" },
          { value: "CU", label: "Cuba" },
          { value: "CY", label: "Cyprus" },
          { value: "CZ", label: "Czech Republic" },
          { value: "DK", label: "Denmark" },
          { value: "DJ", label: "Djibouti" },
          { value: "DM", label: "Dominica" },
          { value: "DO", label: "Dominican Republic" },
          { value: "EC", label: "Ecuador" },
          { value: "EG", label: "Egypt" },
          { value: "SV", label: "El Salvador" },
          { value: "GQ", label: "Equatorial Guinea" },
          { value: "ER", label: "Eritrea" },
          { value: "EE", label: "Estonia" },
          { value: "ET", label: "Ethiopia" },
          { value: "FI", label: "Finland" },
          { value: "FR", label: "France" },
          { value: "GA", label: "Gabon" },
          { value: "GM", label: "Gambia" },
          { value: "GE", label: "Georgia" },
          { value: "DE", label: "Germany" },
          { value: "GH", label: "Ghana" },
          { value: "GR", label: "Greece" },
          { value: "GL", label: "Greenland" },
          { value: "GD", label: "Grenada" },
          { value: "GT", label: "Guatemala" },
          { value: "GN", label: "Guinea" },
          { value: "GY", label: "Guyana" },
          { value: "HT", label: "Haiti" },
          { value: "HN", label: "Honduras" },
          { value: "HK", label: "Hong Kong" },
          { value: "HU", label: "Hungary" },
          { value: "IS", label: "Iceland" },
          { value: "IN", label: "India" },
          { value: "ID", label: "Indonesia" },
          { value: "IR", label: "Iran" },
          { value: "IQ", label: "Iraq" },
          { value: "IE", label: "Ireland" },
          { value: "IL", label: "Israel" },
          { value: "IT", label: "Italy" },
          { value: "JM", label: "Jamaica" },
          { value: "JP", label: "Japan" },
          { value: "JO", label: "Jordan" },
          { value: "KZ", label: "Kazakhstan" },
          { value: "KE", label: "Kenya" },
          { value: "KW", label: "Kuwait" },
          { value: "KG", label: "Kyrgyzstan" },
          { value: "LA", label: "Laos" },
          { value: "LV", label: "Latvia" },
          { value: "LB", label: "Lebanon" },
          { value: "LS", label: "Lesotho" },
          { value: "LR", label: "Liberia" },
          { value: "LY", label: "Libya" },
          { value: "LI", label: "Liechtenstein" },
          { value: "LT", label: "Lithuania" },
          { value: "LU", label: "Luxembourg" },
          { value: "MO", label: "Macau" },
          { value: "MG", label: "Madagascar" },
          { value: "MW", label: "Malawi" },
          { value: "MY", label: "Malaysia" },
          { value: "MV", label: "Maldives" },
          { value: "ML", label: "Mali" },
          { value: "MT", label: "Malta" },
          { value: "MH", label: "Marshall Islands" },
          { value: "MR", label: "Mauritania" },
          { value: "MU", label: "Mauritius" },
          { value: "MX", label: "Mexico" },
          { value: "MD", label: "Moldova" },
          { value: "MC", label: "Monaco" },
          { value: "MN", label: "Mongolia" },
          { value: "ME", label: "Montenegro" },
          { value: "MA", label: "Morocco" },
          { value: "MZ", label: "Mozambique" },
          { value: "MM", label: "Myanmar" },
          { value: "NA", label: "Namibia" },
          { value: "NP", label: "Nepal" },
          { value: "NL", label: "Netherlands" },
          { value: "NZ", label: "New Zealand" },
          { value: "NI", label: "Nicaragua" },
          { value: "NE", label: "Niger" },
          { value: "NG", label: "Nigeria" },
          { value: "NO", label: "Norway" },
          { value: "OM", label: "Oman" },
          { value: "PK", label: "Pakistan" },
          { value: "PA", label: "Panama" },
          { value: "PG", label: "Papua New Guinea" },
          { value: "PY", label: "Paraguay" },
          { value: "PE", label: "Peru" },
          { value: "PH", label: "Philippines" },
          { value: "PL", label: "Poland" },
          { value: "PT", label: "Portugal" },
          { value: "QA", label: "Qatar" },
          { value: "RO", label: "Romania" },
          { value: "RU", label: "Russia" },
          { value: "RW", label: "Rwanda" },
          { value: "SA", label: "Saudi Arabia" },
          { value: "SN", label: "Senegal" },
          { value: "RS", label: "Serbia" },
          { value: "SG", label: "Singapore" },
          { value: "SK", label: "Slovakia" },
          { value: "SI", label: "Slovenia" },
          { value: "ZA", label: "South Africa" },
          { value: "KR", label: "South Korea" },
          { value: "ES", label: "Spain" },
          { value: "LK", label: "Sri Lanka" },
          { value: "SD", label: "Sudan" },
          { value: "SE", label: "Sweden" },
          { value: "CH", label: "Switzerland" },
          { value: "SY", label: "Syria" },
          { value: "TW", label: "Taiwan" },
          { value: "TZ", label: "Tanzania" },
          { value: "TH", label: "Thailand" },
          { value: "TN", label: "Tunisia" },
          { value: "TR", label: "Turkey" },
          { value: "UG", label: "Uganda" },
          { value: "UA", label: "Ukraine" },
          { value: "AE", label: "United Arab Emirates" },
          { value: "GB", label: "United Kingdom" },
          { value: "US", label: "United States" },
          { value: "UY", label: "Uruguay" },
          { value: "UZ", label: "Uzbekistan" },
          { value: "VE", label: "Venezuela" },
          { value: "VN", label: "Vietnam" },
          { value: "YE", label: "Yemen" },
          { value: "ZM", label: "Zambia" },
          { value: "ZW", label: "Zimbabwe" },
        ],
      },
      {
        fieldLabel: "State",
        fieldName: "client-state",
        fieldId: "contact-state",
        fieldType: "text",
        required: true,
      },
      {
        fieldLabel: "City",
        fieldName: "client-city",
        fieldId: "contact-city",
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
        options: FIELD_OPTIONS["client-fb"],
      },
      {
        fieldLabel: "Service Required",
        fieldName: "client-service",
        fieldId: "service",
        fieldType: "select",
        required: true,
        options: FIELD_OPTIONS["client-service"],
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
        options: FIELD_OPTIONS["client-source"],
      },
      {
        fieldLabel: "Message",
        fieldPlaceHolder:
          "Describe your requirement, challenges, or expectations",
        fieldName: "client-requirement",
        fieldId: "requirement",
        fieldType: "text-area",
        required: false,
      },
    ],
  },
];

const normalizeOthersFields = (formData: FormData) => {
  Object.entries(FIELD_OPTIONS).forEach(([fieldName, options]) => {
    const value = formData.get(fieldName);
    const othersValue = formData.get(`${fieldName}-others`);

    if (
      value === "others" &&
      typeof othersValue === "string" &&
      othersValue.trim()
    ) {
      formData.set(`${fieldName}-final`, othersValue.trim());
      return;
    }

    if (typeof value === "string") {
      const label = options.find((o) => o.value === value)?.label;
      formData.set(`${fieldName}-final`, label ?? value);
    }
  });
};

export const ContactForm = ({ block }: { block: any }) => {
  const { id, hash } = block?.innerBlocks[0].attributes;

  if (!id || !hash) return;

  const router = useRouter();

  const [token, setToken] = useState("");

  const [selectedFormat, setSelectedFormat] = useState("");

  const [selectedService, setSelectedService] = useState("");

  const [selectedSource, setSelectedSource] = useState("");

  const [phone, setPhone] = useState<string | undefined>();

  const phoneInputRef = useRef<any>(null);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState({ status: false, msg: "" });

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
      phoneInputRef?.current?.focus();
      setLoading(false);
      return;
    }

    try {
      const form = event.currentTarget;

      const formData = new FormData(form);

      normalizeOthersFields(formData);

      formData.append("token", token);
      formData.append("formId", String(id));
      formData.append("hash", hash);

      const response = await fetch("/api/contact", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        router.push("/");
        return;
      }

      const result = await response.json();

      if (result.success) {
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

                      const placeHolder = subField?.fieldPlaceHolder ?? "";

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
                              placeholder={placeHolder}
                            />
                          )}
                          {isPhone && (
                            <>
                              <PhoneInput
                                international
                                defaultCountry="IN"
                                countryCallingCodeEditable={false}
                                value={phone}
                                onChange={(value) => {
                                  setPhone(value);
                                  if (error.status) handleError("");
                                }}
                                ref={phoneInputRef}
                                placeholder="Phone number"
                                re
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
                            <textarea
                              name={fieldName}
                              placeholder={placeHolder}
                              required={required}
                            ></textarea>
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
                                  },
                                )}
                              </select>
                              {fieldName === "client-fb" &&
                                selectedFormat === "others" && (
                                  <textarea
                                    name={`${fieldName}-others`}
                                    required={required}
                                    placeholder="Please Specify"
                                  ></textarea>
                                )}
                              {fieldName === "client-service" &&
                                selectedService === "others" && (
                                  <textarea
                                    name={`${fieldName}-others`}
                                    required={required}
                                    placeholder="Please Specify"
                                  ></textarea>
                                )}
                              {fieldName === "client-source" &&
                                selectedSource === "others" && (
                                  <textarea
                                    name={`${fieldName}-others`}
                                    required={required}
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
