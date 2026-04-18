"use client";

import { Card, MixedWords } from "@/components";
import clsx from "clsx";
import { useCallback, useState, useEffect, JSX } from "react";
import React from "react";
import { useRouter } from "next/navigation";
import TurnStile from "@components/TurnStile";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import { isValidPhoneNumber } from "react-phone-number-input";

const FILE_RULES = {
  "client-recent-photo": {
    maxMB: 2,
    types: ["image/jpeg", "image/png"],
    fieldName: "Recent Photo",
  },
  "client-salary-slip": {
    maxMB: 2,
    types: ["application/pdf"],
    fieldName: "Salary Slip",
  },
  "client-appointment-letter": {
    maxMB: 2,
    types: ["application/pdf"],
    fieldName: "Appointment letter",
  },
};

const validateFiles = (formData: FormData) => {
  for (const [name, rules] of Object.entries(FILE_RULES)) {
    const file = formData.get(name) as File | null;
    if (!file) continue;

    const sizeMB = file.size / (1024 * 1024);

    if (sizeMB > rules.maxMB) {
      return { error: `${rules.fieldName} exceeds ${rules.maxMB}MB`, name };
    }

    if (!rules.types.includes(file.type)) {
      return { error: `${rules.fieldName} has invalid file type`, name };
    }
  }

  return { error: "", name: "" };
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
      // {
      //   fieldLabel: "Languages Known To",
      //   subFields: [
      //     {
      //       fieldLabel: "Read",
      //       fieldName: "client-language-read",
      //       fieldId: "career-language-read",
      //       fieldType: "text",
      //       required: true,
      //     },
      //     {
      //       fieldLabel: "Write",
      //       fieldName: "client-language-write",
      //       fieldId: "career-language-write",
      //       fieldType: "text",
      //       required: true,
      //     },
      //     {
      //       fieldLabel: "Speak",
      //       fieldName: "client-language-speak",
      //       fieldId: "career-language-speak",
      //       fieldType: "text",
      //       required: true,
      //     },
      //   ],
      // },
    ],
  },
  {
    fieldCategory: "",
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
    fieldCategory: "About You",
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
            instructions: "Upload a PNG or JPG image (max 2 MB)",
          },
          {
            fieldLabel: "Current Salary Slip",
            fieldName: "client-salary-slip",
            fieldId: "career-salary-slip",
            fieldType: "file",
            required: true,
            instructions: "Upload a PDF (max 2 MB)",
          },
          {
            fieldLabel: "Current Appointment Letter",
            fieldName: "client-appointment-letter",
            fieldId: "career-appointment-letter",
            fieldType: "file",
            required: true,
            instructions: "Upload a PDF (max 2 MB)",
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

const getCategoryIndex = (
  sections: any[],
  fieldName: string,
): number | null => {
  for (let i = 0; i < sections.length; i++) {
    const search = (items: any[]): boolean => {
      for (const item of items) {
        if (item.fieldName === fieldName) return true;
        if (item.subFields && search(item.subFields)) return true;
      }
      return false;
    };

    if (search(sections[i].fields)) return i;
  }
  return null;
};

const FieldRenderer = React.memo(
  ({
    fieldData,
    index,
    showNumber = true,
    renderCustomField,
    value,
    valueMap,
    onChange,
  }: {
    fieldData: any;
    index: number;
    showNumber?: boolean;
    renderCustomField?: (field: any, value: any) => React.ReactNode;
    value?: any;
    valueMap?: Record<string, any>;
    onChange?: (name: string, value: any) => void;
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
                key={subField.fieldName}
                index={subIndex}
                fieldData={subField}
                showNumber={false}
                renderCustomField={renderCustomField}
                value={valueMap?.[subField.fieldName]}
                onChange={onChange}
                valueMap={valueMap}
              />
            ))}
          </div>
        </fieldset>
      );
    }

    const { fieldName, fieldId, fieldType, required } = fieldData;

    if (renderCustomField) {
      const custom = renderCustomField(fieldData, value);

      if (custom)
        return (
          <div
            className={showNumber ? "career-field" : "career-nested-field"}
            {...fieldCountProp}
          >
            <label htmlFor={fieldId} className={clsx("w-fit", { required })}>
              {fieldLabel}
            </label>
            {custom}
          </div>
        );
    }

    const isInput = fieldType === "text" || fieldType === "email";

    const isFile = fieldType === "file";

    const acceptAttrs = isFile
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
        <label htmlFor={fieldId} className={clsx("w-fit", { required })}>
          {fieldLabel}
        </label>
        {fieldData.instructions && (
          <span className="text-xs opacity-70">{fieldData.instructions}</span>
        )}
        {isFile && (
          <input
            type="file"
            required={required}
            name={fieldName}
            id={fieldId}
            {...acceptAttrs}
            onChange={(e) => onChange?.(fieldName, e.target.files?.[0])}
          />
        )}
        {isInput && (
          <input
            type={fieldType}
            required={required}
            name={fieldName}
            id={fieldId}
            value={value || ""}
            onChange={(e) => onChange?.(fieldName, e.target.value)}
          />
        )}
        {isNumber && (
          <input
            type="number"
            required={required}
            name={fieldName}
            id={fieldId}
            min={fieldData.min}
            value={value || ""}
            onChange={(e) => onChange?.(fieldName, e.target.value)}
          />
        )}
        {isDate && (
          <input
            type="date"
            required={required}
            name={fieldName}
            id={fieldId}
            value={value || ""}
            onChange={(e) => onChange?.(fieldName, e.target.value)}
            {...(fieldName === "client-dob"
              ? { max: new Date().toISOString().split("T")[0] }
              : fieldName === "client-joining-date"
                ? { min: new Date().toISOString().split("T")[0] }
                : {})}
          />
        )}
        {isSelect && (
          <div className="flex flex-col gap-2">
            <select
              id={fieldId}
              name={fieldName}
              required={required}
              value={value || ""}
              onChange={(e) => onChange?.(fieldName, e.target.value)}
            >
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
            value={value || ""}
            onChange={(e) => onChange?.(fieldName, e.target.value)}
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
                    value={option.value}
                    checked={value === option.value}
                    onChange={() => onChange?.(fieldName, option.value)}
                  />
                  <span>{option.label}</span>
                </label>
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  },
);

export const CareersForm = ({ block }: { block: any }) => {
  const { id, hash } = block?.innerBlocks[0].attributes;

  if (!id || !hash) return null;

  const router = useRouter();

  const [formValues, setFormValues] = useState<Record<string, any>>({
    "client-work": "Yes",
  });
  const [categoryErrors, setCategoryErrors] = useState<Record<number, string>>(
    {},
  );

  const scrollToCategory = (index: number) => {
    document
      .getElementById(`career-category-${index}`)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const [loading, setLoading] = useState(false);
  const [token, setToken] = useState("");

  const setFieldValue = useCallback((name: string, value: any) => {
    setCategoryErrors({});
    setFormValues((prev) => ({ ...prev, [name]: value }));
  }, []);

  useEffect(() => {
    const dob = formValues["client-dob"];
    if (!dob) return;

    const birth = new Date(dob);
    const today = new Date();

    let age = today.getFullYear() - birth.getFullYear();
    const m = today.getMonth() - birth.getMonth();

    if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;

    setFormValues((p) =>
      p["client-age"] === age ? p : { ...p, "client-age": age },
    );
  }, [formValues["client-dob"]]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;

    setCategoryErrors({});

    const errors: Record<number, string> = {};

    const checkField = (f: any) => {
      if (f.required && !formValues[f.fieldName]) {
        const idx = getCategoryIndex(fields, f.fieldName);
        if (idx !== null && !errors[idx]) {
          errors[idx] = "Please fill all required fields";
        }
      }
      if (f.subFields) f.subFields.forEach(checkField);
    };

    fields.forEach((section) => section.fields.forEach(checkField));

    for (const [key, val] of Object.entries(formValues)) {
      if (
        (key.includes("phone") || key.includes("number")) &&
        val &&
        !isValidPhoneNumber(val)
      ) {
        const idx = getCategoryIndex(fields, key);
        if (idx !== null) errors[idx] = "Invalid phone number";
      }
    }

    if (Object.keys(errors).length > 0) {
      setCategoryErrors(errors);

      const firstErrorIndex = Number(Object.keys(errors)[0]);
      scrollToCategory(firstErrorIndex);

      return;
    }

    setCategoryErrors({});
    setLoading(true);

    const formData = new FormData();
    Object.entries(formValues).forEach(([k, v]) => {
      if (Array.isArray(v)) v.forEach((x) => formData.append(k, x));
      else formData.append(k, v);
    });

    const { error, name } = validateFiles(formData);

    if (error) {
      const idx = getCategoryIndex(fields, name);
      if (idx !== null) {
        setCategoryErrors((prev) => ({
          ...prev,
          [idx]: error,
        }));

        document
          .getElementById(`career-category-${idx}`)
          ?.scrollIntoView({ behavior: "smooth" });
      }
      setLoading(false);
      return;
    }

    try {
      formData.append("token", token);
      formData.append("formId", String(id));
      formData.append("hash", hash);

      const response = await fetch("/api/career", {
        method: "POST",
        body: formData,
      });

      if(!response.ok){
        router.push("/");
        return;
      }

      const result = await response.json();

      if (result.success) {
        router.push("/thank-you?type=career");
      } else {
        router.push("/");
      }
    } catch {
      console.log("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const renderCustomField = useCallback(
    (field: any, value: any) => {
      if (field.fieldType !== "tel") return null;

      return (
        <PhoneInput
          id={field.fieldId}
          international
          defaultCountry="IN"
          countryCallingCodeEditable={false}
          value={value || ""}
          onChange={(v) => {
            setCategoryErrors({});
            setFieldValue(field.fieldName, v);
          }}
        />
      );
    },
    [setFieldValue],
  );

  return (
    <>
      <form className="career-form w-fit lg:w-full" onSubmit={handleSubmit}>
        <Card className="p-8 lg:p-12 min-w-[300px] flex flex-col gap-2 rounded-2xl">
          <div className="career-fields flex flex-col lg:justify-between gap-8">
            {fields.map((fieldObj: any, index: number) => {
              return (
                <div
                  id={`career-category-${index}`}
                  key={`field-index-${index}`}
                  className="sm:min-w-[250] md:min-w-[300] careers-fields-block"
                >
                  {categoryErrors[index] && (
                    <MixedWords
                      {...{
                        attributes: {
                          content: `<mark>&nbsp;${categoryErrors[index]}&nbsp</mark>`,
                        },
                        anim: false,
                        className:
                          "font-bold text-sm md:text-base lg:text-lg leading-6 flex-1 text-center mb-4",
                        tag: "p" as keyof JSX.IntrinsicElements,
                      }}
                    />
                  )}
                  {fieldObj.fieldCategory && (
                    <span className="block mb-6 category text-lg md:text-xl tracking-wide font-extrabold bg-linear-to-b from-[#E96F24] to-[#E27735] bg-clip-text text-transparent text-center">
                      {fieldObj.fieldCategory}
                    </span>
                  )}
                  <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-x-8 gap-y-4">
                    {fieldObj.fields.map((field: any, fieldIndex: number) => (
                      <FieldRenderer
                        key={`field-${fieldIndex}`}
                        index={fieldIndex}
                        fieldData={field}
                        renderCustomField={renderCustomField}
                        value={formValues[field.fieldName]}
                        valueMap={formValues}
                        onChange={setFieldValue}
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
