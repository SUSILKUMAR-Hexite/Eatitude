"use client";

import { MixedWords } from "@/components/MixedWords";
import clsx from "clsx";
import { useCallback, useState, useEffect, JSX } from "react";
import React from "react";
import { useRouter } from "next/navigation";
import TurnStile from "@components/TurnStile";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import { isValidPhoneNumber } from "react-phone-number-input";
import { TRACK_LABEL, TrackSwitch, useCareerTrack } from "./CareerTrack";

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

type FieldValue = string | number | File | undefined;
type FieldOption = { value: string; label: string; id?: string };
type FieldDef = {
  fieldLabel: string;
  fieldName?: string;
  fieldId?: string;
  fieldType?: string;
  required?: boolean;
  fieldPlaceHolder?: string;
  instructions?: string;
  min?: number;
  options?: FieldOption[];
  subFields?: FieldDef[];
};
type FieldSection = { fieldCategory?: string; fields: FieldDef[] };

const fields: FieldSection[] = [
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
  sections: FieldSection[],
  fieldName: string,
): number | null => {
  for (let i = 0; i < sections.length; i++) {
    const search = (items: FieldDef[]): boolean => {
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
    fieldData: FieldDef;
    index: number;
    showNumber?: boolean;
    renderCustomField?: (field: FieldDef, value: FieldValue) => React.ReactNode;
    value?: FieldValue;
    valueMap?: Record<string, FieldValue>;
    onChange?: (name: string, value: FieldValue) => void;
  }) => {
    const fieldLabel = fieldData.fieldLabel;
    const hasSubFields =
      Array.isArray(fieldData.subFields) && fieldData.subFields.length > 0;

    const fieldCountProp = showNumber
      ? { "data-field-num": `${index + 1}.` }
      : {};

    if (hasSubFields) {
      return (
        <fieldset className="career-field-group field" {...fieldCountProp}>
          <span>{fieldLabel}</span>
          <div className="field-tree mt-4 flex flex-col gap-6">
            {fieldData.subFields?.map((subField, subIndex: number) => (
              <FieldRenderer
                key={subField.fieldName}
                index={subIndex}
                fieldData={subField}
                showNumber={false}
                renderCustomField={renderCustomField}
                value={valueMap?.[subField.fieldName ?? ""]}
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
            className={clsx(showNumber ? "career-field" : "career-nested-field", "field")}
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
        className={clsx(showNumber ? "career-field" : "career-nested-field", "field", {
          "is-float": (isInput || isNumber || isTextArea) && !placeHolder,
          "sm:col-span-2": isRadio || isTextArea,
        })}
        data-filled={value !== undefined && value !== "" && !(value instanceof File) ? "" : undefined}
        {...fieldCountProp}
      >
        <label htmlFor={fieldId} className={clsx("w-fit", { required })}>
          {fieldLabel}
        </label>
        {fieldData.instructions && (
          <span className="-mt-1 mb-2 text-xs font-light text-muted">{fieldData.instructions}</span>
        )}
        {isFile && (
          <input
            type="file"
            required={required}
            name={fieldName}
            id={fieldId}
            {...acceptAttrs}
            onChange={(e) => onChange?.(fieldName ?? "", e.target.files?.[0])}
          />
        )}
        {isInput && (
          <input
            type={fieldType}
            required={required}
            name={fieldName}
            id={fieldId}
            value={(value as string | number | undefined) || ""}
            onChange={(e) => onChange?.(fieldName ?? "", e.target.value)}
          />
        )}
        {isNumber && (
          <input
            type="number"
            required={required}
            name={fieldName}
            id={fieldId}
            min={fieldData.min}
            value={(value as string | number | undefined) || ""}
            onChange={(e) => onChange?.(fieldName ?? "", e.target.value)}
          />
        )}
        {isDate && (
          <input
            type="date"
            required={required}
            name={fieldName}
            id={fieldId}
            value={(value as string | number | undefined) || ""}
            onChange={(e) => onChange?.(fieldName ?? "", e.target.value)}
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
              value={(value as string | number | undefined) || ""}
              onChange={(e) => onChange?.(fieldName ?? "", e.target.value)}
            >
              <option value="">Select</option>
              {fieldData.options?.map((option, index: number) => {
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
            value={(value as string | number | undefined) || ""}
            onChange={(e) => onChange?.(fieldName ?? "", e.target.value)}
          ></textarea>
        )}
        {isRadio && (
          <ul>
            {fieldData.options?.map((option, index: number) => (
              <li key={`${fieldName}-option-${index}`}>
                <label>
                  <input
                    type="radio"
                    name={fieldName}
                    id={option.id}
                    value={option.value}
                    checked={value === option.value}
                    onChange={() => onChange?.(fieldName ?? "", option.value)}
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

FieldRenderer.displayName = "FieldRenderer";

type CareersFormBlock = { innerBlocks: { attributes?: { id?: string | number; hash?: string } }[] };

export const CareersForm = ({ block }: { block: CareersFormBlock }) => {
  const { id, hash } = block?.innerBlocks[0]?.attributes ?? {};

  const router = useRouter();
  const trackCtx = useCareerTrack();

  const [formValues, setFormValues] = useState<Record<string, FieldValue>>({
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

  const setFieldValue = useCallback((name: string, value: FieldValue) => {
    setCategoryErrors({});
    setFormValues((prev) => ({ ...prev, [name]: value }));
  }, []);

  // A role picked from the openings list pre-fills "Post Applied For".
  useEffect(() => {
    if (trackCtx?.post) setFormValues((p) => ({ ...p, "client-applied-for": trackCtx.post }));
  }, [trackCtx?.post, trackCtx?.track]);

  useEffect(() => {
    const dob = formValues["client-dob"];
    if (!dob) return;

    const birth = new Date(String(dob));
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

    const checkField = (f: FieldDef) => {
      if (f.required && !formValues[f.fieldName ?? ""]) {
        const idx = getCategoryIndex(fields, f.fieldName ?? "");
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
        typeof val === "string" &&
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
    const track = trackCtx?.track ?? "internal";
    Object.entries(formValues).forEach(([k, v]) => {
      // The job type travels inside "Post Applied For" so it appears in the existing email template.
      if (k === "client-applied-for") v = `[${TRACK_LABEL[track]}] ${String(v ?? "")}`;
      if (Array.isArray(v)) v.forEach((x) => formData.append(k, x));
      else formData.append(k, v instanceof Blob ? v : String(v));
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
      formData.append("hash", hash as string);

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
    (field: FieldDef, value: FieldValue) => {
      if (field.fieldType !== "tel") return null;

      return (
        <PhoneInput
          id={field.fieldId}
          international
          defaultCountry="IN"
          countryCallingCodeEditable={false}
          value={(value as string | undefined) || ""}
          onChange={(v) => {
            setCategoryErrors({});
            setFieldValue(field.fieldName ?? "", v);
          }}
        />
      );
    },
    [setFieldValue],
  );

  if (!id || !hash) return null;

  return (
    <>
      <form className="career-form w-full" onSubmit={handleSubmit}>
        <div className="flex flex-col gap-2 border border-line bg-surface/40 p-6 sm:p-8 md:p-12">
          <fieldset className="mb-12 border-b border-line pb-10">
            <legend className="mb-5 text-display-sm font-semibold">I&apos;m applying for</legend>
            <TrackSwitch compact />
          </fieldset>
          <div className="career-fields flex flex-col gap-16">
            {fields.map((fieldObj, index: number) => {
              return (
                <div
                  id={`career-category-${index}`}
                  key={`field-index-${index}`}
                  className="careers-fields-block min-w-0 scroll-mt-32"
                >
                  {categoryErrors[index] && (
                    <MixedWords
                      {...{
                        attributes: {
                          content: `<mark>&nbsp;${categoryErrors[index]}&nbsp</mark>`,
                        },
                        anim: false,
                        className:
                          "mb-6 border-l-2 border-brand pl-4 text-sm font-semibold leading-6 md:text-base",
                        tag: "p" as keyof JSX.IntrinsicElements,
                      }}
                    />
                  )}
                  {fieldObj.fieldCategory && (
                    <span className="category mb-8 flex items-baseline gap-4 border-b border-line pb-4 text-display-sm font-semibold">
                      <span aria-hidden className="tile-index" data-num={String(index + 1).padStart(2, "0")} />
                      {fieldObj.fieldCategory}
                    </span>
                  )}
                  <div className="grid gap-x-10 gap-y-7 sm:grid-cols-2 xl:grid-cols-3">
                    {fieldObj.fields.map((field, fieldIndex: number) => (
                      <FieldRenderer
                        key={`field-${fieldIndex}`}
                        index={fieldIndex}
                        fieldData={field}
                        renderCustomField={renderCustomField}
                        value={formValues[field.fieldName ?? ""]}
                        valueMap={formValues}
                        onChange={setFieldValue}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-12 flex justify-end border-t border-line pt-8">
            <button
              className="form-submit"
              disabled={!token || loading}
            >
              {!token || loading ? (
                <span className="loader"><span /><span /><span /></span>
              ) : (
                <span>Submit</span>
              )}
            </button>
          </div>
        </div>
      </form>
      <TurnStile onVerify={(t: string) => setToken(t)} />
    </>
  );
};
