"use client";

import { sendFormData } from "@/server/actions";
import { Card } from "@/components";
import clsx from "clsx";
import { useRef, useState } from "react";
import React from "react";
import TurnStile from "@components/TurnStile";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import { isValidPhoneNumber } from "react-phone-number-input";

const FILE_RULES = {
  "client-recent-photo": { maxMB: 2, types: ["image/jpeg", "image/png"] },
  "client-salary-slip": { maxMB: 2, types: ["application/pdf"] },
  "client-appointment-letter": { maxMB: 2, types: ["application/pdf"] },
};

const validateFiles = (formData: FormData) => {
  for (const [name, rules] of Object.entries(FILE_RULES)) {
    const file = formData.get(name) as File | null;
    if (!file) continue;

    const sizeMB = file.size / (1024 * 1024);

    if (sizeMB > rules.maxMB) {
      return `${name.replaceAll("-", " ")} exceeds ${rules.maxMB}MB`;
    }

    if (!rules.types.includes(file.type)) {
      return `${name.replaceAll("-", " ")} has invalid file type`;
    }
  }

  return "";
};

const fields = [
  {
    fieldCategory: "Personal & Contact Details",
    fields: [
      {
        fieldLabel: "Full Name",
        subFields: [
          {
            fieldLabel: "First Name",
            fieldName: "client-firstname",
            fieldId: "career-firstname",
            fieldType: "text",
            required: true,
          },
          {
            fieldLabel: "Last Name",
            fieldName: "client-lastname",
            fieldId: "career-lastname",
            fieldType: "text",
            required: false,
          },
        ],
      },
      {
        fieldLabel: "Phone Number",
        fieldName: "client-phone",
        fieldId: "career-phone",
        fieldType: "tel",
        required: true,
      },
      {
        fieldLabel: "Date of Birth",
        fieldName: "client-dob",
        fieldId: "career-dob",
        fieldType: "date",
        required: true,
      },
      {
        fieldLabel: "Age",
        fieldName: "client-age",
        fieldId: "career-age",
        fieldType: "number",
        required: true,
        min: 1,
      },
      {
        fieldLabel: "Father's Name",
        fieldName: "client-father-name",
        fieldId: "career-father-name",
        fieldType: "text",
        required: true,
      },
      {
        fieldLabel: "Marital Status",
        fieldName: "client-marital-status",
        fieldId: "career-marital-status",
        fieldType: "text",
        required: true,
      },
      {
        fieldLabel: "Address for Communication",
        fieldName: "client-communication",
        fieldId: "communication",
        fieldType: "text-area",
        required: true,
      },
      {
        fieldLabel: "Blood Group",
        fieldName: "client-blood-group",
        fieldId: "career-blood-group",
        fieldType: "select",
        required: true,
        options: [
          { value: "A+", label: "A+" },
          { value: "A-", label: "A-" },
          { value: "B+", label: "B+" },
          { value: "B-", label: "B-" },
          { value: "O+", label: "O+" },
          { value: "O-", label: "O-" },
          { value: "AB+", label: "AB+" },
          { value: "AB-", label: "AB-" },
        ],
      },
      {
        fieldLabel: "Current Location",
        fieldName: "client-location",
        fieldId: "career-location",
        fieldType: "text",
        required: true,
      },
      {
        fieldLabel: "Languages Known",
        subFields: [
          {
            fieldLabel: "Read",
            fieldName: "client-language-read",
            fieldId: "career-language-read",
            fieldType: "text",
            required: true,
          },
          {
            fieldLabel: "Write",
            fieldName: "client-language-write",
            fieldId: "career-language-write",
            fieldType: "text",
            required: true,
          },
          {
            fieldLabel: "Speak",
            fieldName: "client-language-speak",
            fieldId: "career-language-speak",
            fieldType: "text",
            required: true,
          },
        ],
      },
    ],
  },
  {
    fieldCategory: "Employment Details & Availability",
    fields: [
      {
        fieldLabel: "Total Year of Experience",
        fieldName: "client-experience",
        fieldId: "career-experience",
        fieldType: "number",
        required: true,
        min: 1,
      },
      {
        fieldLabel:
          "Would you like to work in mainstream F&B (Hotels, Restaurants, Catering)?",
        fieldName: "client-work",
        fieldId: "work",
        fieldType: "radio",
        required: true,
        options: [
          { value: "Yes", id: "client-work-yes", label: "Yes" },
          { value: "No", id: "client-work-no", label: "No" },
        ],
      },
      {
        fieldLabel: "Post Applied For",
        fieldName: "client-applied-for",
        fieldId: "applied",
        fieldType: "text",
        required: true,
      },
      {
        fieldLabel: "Currently Working At",
        fieldName: "client-working-at",
        fieldId: "working-at",
        fieldType: "text",
        required: true,
      },
      {
        fieldLabel: "Current Department",
        fieldName: "client-department",
        fieldId: "department",
        fieldType: "text",
        required: true,
      },
      {
        fieldLabel: "Current Designation",
        fieldName: "client-designation",
        fieldId: "designation",
        fieldType: "text",
        required: true,
      },
      {
        fieldLabel: "Experience at Current Workplace",
        fieldName: "client-current-experience",
        fieldId: "current-experience",
        fieldType: "number",
        required: true,
        min: 1,
      },
      {
        fieldLabel: "Probable Joining Date",
        fieldName: "client-joining-date",
        fieldId: "joining-date",
        fieldType: "date",
        required: true,
      },
      {
        fieldLabel: "Current Salary",
        fieldName: "client-current-salary",
        fieldId: "current-salary",
        fieldType: "number",
        required: true,
      },
      {
        fieldLabel: "Expected Salary",
        fieldName: "client-expected-salary",
        fieldId: "expected-salary",
        fieldType: "number",
        required: true,
      },
    ],
  },
  {
    fieldCategory: "Education, Motivation & Documents",
    fields: [
      {
        fieldLabel: "Why do you want this job?",
        fieldName: "client-want",
        fieldId: "want",
        fieldType: "text-area",
        required: true,
      },
      {
        fieldLabel: "Education",
        fieldName: "client-education",
        fieldId: "education",
        fieldType: "text",
        required: true,
      },
      {
        fieldLabel: "Institution",
        fieldName: "client-institution",
        fieldId: "institution",
        fieldType: "text",
        required: true,
      },
      {
        fieldLabel: "Attachments",
        subFields: [
          {
            fieldLabel: "Recent Photo",
            fieldName: "client-recent-photo",
            fieldId: "career-recent-photo",
            fieldType: "file",
            required: true,
          },
          {
            fieldLabel: "Current Salary Slip",
            fieldName: "client-salary-slip",
            fieldId: "career-salary-slip",
            fieldType: "file",
            required: true,
          },
          {
            fieldLabel: "Current Appointment Letter",
            fieldName: "client-appointment-letter",
            fieldId: "career-appointment-letter",
            fieldType: "file",
            required: true,
          },
        ],
      },
      {
        fieldLabel: "Reference Details",
        subFields: [
          {
            fieldLabel: "Name",
            fieldName: "client-reference-name",
            fieldId: "career-reference-name",
            fieldType: "text",
            required: true,
          },
          {
            fieldLabel: "Phone Number",
            fieldName: "client-reference-number",
            fieldId: "career-reference-number",
            fieldType: "tel",
            required: true,
          },
          {
            fieldLabel: "Designation",
            fieldName: "client-reference-designation",
            fieldId: "career-reference-designation",
            fieldType: "text",
            required: true,
          },
        ],
      },
    ],
  },
];

const FieldRenderer = ({
  fieldData,
  index,
  showNumber = true,
  renderCustomField,
}: {
  fieldData: any;
  index: number;
  showNumber?: boolean;
  renderCustomField?: (
    field: any,
    index: number,
    showNumber: boolean,
  ) => React.ReactNode;
}) => {
  const fieldLabel = fieldData.fieldLabel;
  const hasSubFields =
    Array.isArray(fieldData.subFields) && fieldData.subFields.length > 0;

  const fieldCountProp = showNumber
    ? { "data-field-num": `${index + 1}.` }
    : {};

  if (hasSubFields) {
    return (
      <fieldset className="career-field-group" {...fieldCountProp}>
        <span>{fieldLabel}</span>
        <div className="flex flex-col gap-4 mt-2 field-tree">
          {fieldData.subFields.map((subField: any, subIndex: number) => (
            <FieldRenderer
              index={subIndex}
              fieldData={subField}
              key={`sub-${subIndex}`}
              showNumber={false}
              renderCustomField={renderCustomField}
            />
          ))}
        </div>
      </fieldset>
    );
  }

  if (renderCustomField) {
    const custom = renderCustomField(fieldData, index, showNumber);

    if (custom) return custom;
  }

  const { fieldName, fieldId, fieldType, required } = fieldData;

  const isInput =
    fieldType === "text" || fieldType === "email" || fieldType === "file";

  const acceptAttrs =
    fieldType === "file"
      ? {
          accept:
            FILE_RULES[fieldName as keyof typeof FILE_RULES]?.types?.join(","),
        }
      : {};

  const isDate = fieldType === "date";

  const isNumber = fieldType === "number";

  const isSelect = fieldType === "select";

  const isTextArea = fieldType === "text-area";

  const isRadio = fieldType === "radio";

  const placeHolder = fieldData?.fieldPlaceHolder ?? "";

  return (
    <div
      className={showNumber ? "career-field" : "career-nested-field"}
      {...fieldCountProp}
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
          {...acceptAttrs}
        />
      )}
      {isNumber && (
        <input
          type={fieldType}
          required={required}
          name={fieldName}
          id={fieldId}
          placeholder={placeHolder}
          min={fieldData.min}
        />
      )}
      {isDate && (
        <input
          type={fieldType}
          required={required}
          name={fieldName}
          id={fieldId}
          placeholder={placeHolder}
        />
      )}
      {isSelect && (
        <div className="flex flex-col gap-2">
          <select id={fieldId} name={fieldName} required={required}>
            <option value="">Select</option>
            {fieldData.options.map((option: any, index: number) => {
              return (
                <option
                  key={`${fieldName}-option-${index}`}
                  value={option.value}
                >
                  {option.label}
                </option>
              );
            })}
          </select>
        </div>
      )}
      {isTextArea && (
        <textarea
          id={fieldId}
          name={fieldName}
          placeholder={placeHolder}
          required={required}
        ></textarea>
      )}
      {isRadio && (
        <ul>
          {fieldData.options.map((option: any, index: number) => (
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
          ))}
        </ul>
      )}
    </div>
  );
};

export const CareersForm = ({ block }: { block: any }) => {
  const { id, hash } = block?.innerBlocks[0].attributes;

  if (!id || !hash) return;

  const [phones, setPhones] = useState<Record<string, string | undefined>>({});

  const [token, setToken] = useState("");

  const [error, setError] = useState({ status: false, msg: "" });

  const [loading, setLoading] = useState(false);

  const handleError = (msg: string) => setError({ status: msg !== "", msg });

  const renderCustomField = (
    field: any,
    index: number,
    showNumber: boolean,
  ) => {
    if (field.fieldType !== "tel") return null;

    const fieldCountProp = showNumber
      ? { "data-field-num": `${index + 1}.` }
      : {};

    return (
      <div className="career-field" {...fieldCountProp}>
        <PhoneInput
          style={{ order: 2 }}
          international
          defaultCountry="IN"
          countryCallingCodeEditable={false}
          value={phones[field.fieldName]}
          onChange={(value) => {
            setPhones((prev) => ({ ...prev, [field.fieldName]: value }));
            if (error.status) handleError("");
          }}
          placeholder="Phone number"
        />
        <label
          htmlFor={field.fieldId}
          style={{ order: 1 }}
          className={clsx("w-fit", { required: field.required })}
        >
          {field.fieldLabel}
        </label>
        <input
          type="hidden"
          name={field.fieldName}
          value={phones[field.fieldName] || ""}
          id={field.fieldId}
          required={field.required}
        />
      </div>
    );
  };

  const formSubmitHandler = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    handleError("");

    for (const [name, value] of Object.entries(phones)){
      if(!value || !isValidPhoneNumber(value)){
        handleError("Please enter a valid phone number");
        setLoading(false);
        return;
      }
    }

    try {
      const form = event.currentTarget;

      const formData = new FormData(form);

      const fileError = validateFiles(formData);

      if (fileError) {
        console.log(fileError);
        handleError(fileError);
        setLoading(false);
        return;
      }

      console.log(formData);

      const result = await sendFormData(formData, { token, id, hash });

      // if (result) {
      //   router.push("/thank-you");
      // } else {
      //   router.push("/");
      // }
    } catch {
      console.log("Something went wrong");
    }
  };

  return (
    <>
      <form
        className="career-form w-fit lg:w-full"
        onSubmit={formSubmitHandler}
      >
        <Card className="p-8 lg:p-12 min-w-[300px] flex flex-col gap-2 rounded-2xl">
          <div className="career-fields flex flex-col lg:justify-between gap-8">
            {fields.map((fieldObj: any, index: number) => {
              return (
                <div
                  key={`field-index-${index}`}
                  className="sm:min-w-[250] md:min-w-[300] careers-fields-block"
                >
                  <span className="block mb-6 category text-lg md:text-xl tracking-wide font-extrabold bg-linear-to-b from-[#E96F24] to-[#E27735] bg-clip-text text-transparent text-center">
                    {fieldObj.fieldCategory}
                  </span>
                  <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-x-8 gap-y-4">
                    {fieldObj.fields.map((field: any, fieldIndex: number) => (
                      <FieldRenderer
                        index={fieldIndex}
                        fieldData={field}
                        key={`field-${fieldIndex}`}
                        renderCustomField={renderCustomField}
                      />
                    ))}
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
