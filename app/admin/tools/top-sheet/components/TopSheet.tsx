"use client";

import Image from "next/image";
import classes from "./top-sheet.module.css";
import { useState } from "react";

export const TopSheet = () => {
  const { topSheet, label, formTable, spanFull, imageHolder } = classes;

  const [preview, setPreview] = useState<string | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => setPreview(reader.result as string);

    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const data = Object.fromEntries(formData.entries());

    const res = await fetch("/api/generate-pdf", {
      method: "POST",
      body: formData,
    });

    const pdfBlob = await res.blob();

    const url = URL.createObjectURL(pdfBlob);
    window.open(url, "_blank");
  };

  return (
    <>
      <form
        onSubmit={handleSubmit}
        className={`w-full max-w-3xl px-6 md:px-8 py-5 my-4 bg-white text-[rgb(30,32,34)] ${topSheet} relative`}
        style={{viewTransitionName: 'top-sheet-preview'}}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "12px",
          }}
        >
          <div className="w-[180px] aspect-square">
            <Image
              src="/eatitude_logo_orange_black.png"
              alt="Eatitude Logo"
              className="object-contain w-full h-full"
              width={200}
              height={200}
              loading="eager"
            />
          </div>
          <div className={imageHolder}>
            <label htmlFor="candidate-photo">
              {preview && <img src={preview} alt="Passport Size Photo" />}
            </label>
            <input
              type="file"
              name="candidate-photo"
              accept="image/*"
              id="candidate-photo"
              hidden
              onChange={handleImageChange}
            />
          </div>
        </div>
        <table className={`${formTable}`}>
          <tbody>
            <tr>
              <td className={`${label} text-sm`}>
                <b>Interviewed By:</b>
              </td>
              <td colSpan={4}>
                <input type="text" name="interviewed-by" className={spanFull}/>
              </td>
            </tr>

            <tr>
              <td className={`${label} text-sm`}>
                <b>Name:</b>
              </td>
              <td colSpan={2}>
                <input type="text" name="candidate-name" />
              </td>
              <td className={`${label} text-sm`}>
                <b>Father’s Name:</b>
              </td>
              <td colSpan={2}>
                <input type="text" name="candidate-father-name" />
              </td>
            </tr>

            <tr>
              <td className={`${label} text-sm`}>
                <b>Date of Birth:</b>
              </td>
              <td colSpan={2}>
                <input type="text" name="candidate-dob" />
              </td>
              <td className={`${label} text-sm`}>
                <b>Marital Status:</b>
              </td>
              <td colSpan={2}>
                <input type="text" name="candidate-marital-status" />
              </td>
            </tr>

            <tr>
              <td className={`${label} text-sm`}>
                <b>Address:</b>
              </td>
              <td colSpan={2}>
                <textarea name="candidate-address"></textarea>
              </td>
              <td className={`${label} text-sm`}>
                <b>Blood Group:</b>
              </td>
              <td colSpan={2}>
                <input type="text" name="candidate-blood-group" />
              </td>
            </tr>

            <tr>
              <td className={`${label} text-sm`}>
                <b>Date of Interview:</b>
              </td>
              <td colSpan={2}>
                <input type="text" name="candidate-doi" />
              </td>
              <td className={`${label} text-sm`}>
                <b>Date of Joining:</b>
              </td>
              <td colSpan={2}>
                <input type="text" name="candidate-doj" />
              </td>
            </tr>

            <tr>
              <td className={`${label} text-sm`}>
                <b>Department:</b>
              </td>
              <td colSpan={2}>
                <input type="text" name="candidate-department" />
              </td>
              <td className={`${label} text-sm`}>
                <b>Designation:</b>
              </td>
              <td colSpan={2}>
                <input type="text" name="candidate-designation" />
              </td>
            </tr>

            <tr>
              <td className={`${label} text-sm`}>
                <b>Education:</b>
              </td>
              <td colSpan={2}>
                <textarea name="candidate-education"></textarea>
              </td>
              <td className={`${label} text-sm`}>
                <b>Experience:</b>
              </td>
              <td colSpan={2}>
                <input type="text" name="candidate-experience" />
              </td>
            </tr>

            <tr>
              <td className={`${label} text-sm`}>
                <b>Notes:</b>
              </td>
              <td colSpan={4}>
                <textarea className={spanFull} name="notes" />
              </td>
            </tr>

            <tr>
              <th className={`${label} text-sm`} colSpan={5}>
                Recommended Salary
              </th>
            </tr>

            <tr>
              <td className={`${label} text-sm`}>
                <b>Basic</b>
              </td>
              <td colSpan={2}>
                <input type="text" name="candidate-basic-salary" />
              </td>
              <td className={`${label} text-sm`}>
                <b>Incentive</b>
              </td>
              <td colSpan={2}>
                <input type="text" name="candidate-incentive" />
              </td>
            </tr>

            <tr>
              <td className={`${label} text-sm`}>
                <b>H.R.A.</b>
              </td>
              <td colSpan={2}>
                <input type="text" name="candidate-hra" />
              </td>
              <td className={`${label} text-sm`}>
                <b>Accommodation</b>
              </td>
              <td colSpan={2}>
                <input type="text" name="candidate-accommodation" />
              </td>
            </tr>

            <tr>
              <td className={`${label} text-sm`}>
                <b>Conveyance</b>
              </td>
              <td colSpan={2}>
                <input type="text" name="candidate-conveyance" />
              </td>
              <td className={`${label} text-sm`}>
                <b>Food</b>
              </td>
              <td colSpan={2}>
                <input type="text" name="candidate-food" />
              </td>
            </tr>

            <tr>
              <td className={`${label} text-sm`}>
                <b>P.F.</b>
              </td>
              <td colSpan={2}>
                <input type="text" name="candidate-pf" />
              </td>
              <td className={`${label} text-sm`}>
                <b>Laundry</b>
              </td>
              <td colSpan={2}>
                <input type="text" name="candidate-laundry" />
              </td>
            </tr>

            <tr>
              <td className={`${label} text-sm`}>
                <b>E.S.I.</b>
              </td>
              <td colSpan={2}>
                <input type="text" name="candidate-esi" />
              </td>
              <td className={`${label} text-sm`}>
                <b>Mobile</b>
              </td>
              <td colSpan={2}>
                <input type="text" name="candidate-mobile" />
              </td>
            </tr>

            <tr>
              <td className={`${label} text-sm`}>
                <b>Professional Tax</b>
              </td>
              <td colSpan={2}>
                <input type="text" name="candidate-professional-tax" />
              </td>
              <td className={`${label} text-sm`}>
                <b>Total C.T.C.</b>
              </td>
              <td colSpan={2}>
                <input type="text" name="candidate-ctc" />
              </td>
            </tr>

            <tr>
              <td className={`${label} text-sm`}>
                <b>T.D.S.</b>
              </td>
              <td colSpan={2}>
                <input type="text" name="candidate-tds" />
              </td>
              <td className={`${label} text-sm`}>
                <b>Take Home</b>
              </td>
              <td colSpan={2}>
                <input type="text" name="candidate-take-home" />
              </td>
            </tr>

            <tr>
              <th className={`${label} text-sm`}>
                <input type="text" name="label-1"/>
              </th>
              <th className={`${label} text-sm`} colSpan={3}>
                <input type="text" name="label-2"/>
              </th>
              <th className={`${label} text-sm`}>
                <input type="text" name="label-3"/>
              </th>
            </tr>

            <tr style={{ height: "80px" }}>
              <td>
                <textarea className={spanFull} name="employee"></textarea>
              </td>
              <td colSpan={3}>
                <textarea
                  className={spanFull}
                  name="culinary-operations"
                ></textarea>
              </td>
              <td>
                <textarea className={spanFull} name="employer"></textarea>
              </td>
            </tr>

            <tr>
              <th className={`${label} text-sm`}>
                <input type="text" name="label-4"/>
              </th>
              <th className={`${label} text-sm`} colSpan={3}>
                <input type="text" name="label-5"/>
              </th>
              <th className={`${label} text-sm`}>
                <input type="text" name="label-6"/>
              </th>
            </tr>
          </tbody>
        </table>
        <br />
        <table className="w-full min-h-[50px]">
          <tbody>
            <tr className="text-xs text-center">
              <td className={`label`}>
                <b className="font-semibold">
                  Plot 18, 2nd Floor Sector D VGP 2nd Main road ECR, Uthandi
                  Chennai - 600 119.
                </b>
              </td>
            </tr>
            <tr className="text-xs text-center">
              <td>www.eatitude.com</td>
            </tr>
          </tbody>
        </table>
        <div className="fixed right-5 bottom-5">
          <button type="submit" className="relative flashy-cta cursor-pointer">
            <span className="flex items-center justify-center w-full h-full font-medium z-1 backface-hidden relative backdrop-blur-md text-xs md:text-sm px-4 py-2">
              Generate PDF
            </span>
          </button>
        </div>
      </form>
    </>
  );
};
