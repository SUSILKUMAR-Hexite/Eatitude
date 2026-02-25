"use client";

import Image from "next/image";
import classes from "./top-sheet.module.css";

export const TopSheet = () => {
  const { topSheet, label, formTable } = classes;

  const downloadPDF = async () => {
    const res = await fetch("/api/generate-pdf", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        interviewedBy: "John",
        name: "Alex",
        fatherName: "David",
        dob: "1998-02-10",
        maritalStatus: "Single",
      }),
    });

    const pdfBlob = await res.blob();

    const url = URL.createObjectURL(pdfBlob);
    window.open(url, "_blank");
  };

  return (
    <>
      <form
        className={`w-full max-w-3xl px-6 md:px-8 py-5 my-4 bg-white text-[rgb(30,32,34)] ${topSheet}`}
      >
        <div>
          <div className="w-[120px] aspect-square">
            <Image
              src="/eatitude_logo_orange_black.png"
              alt="Eatitude Logo"
              className="object-contain w-full h-full"
              width={200}
              height={200}
              loading="eager"
            />
          </div>
        </div>
        <div className="min-h-5" />
        <br />
        <table className={`${formTable}`}>
          <tbody>
            <tr>
              <td className={`${label} text-sm`}>
                <b>Interviewed By:</b>
              </td>
              <td colSpan={4}>
                <input type="text" />
              </td>
            </tr>

            <tr>
              <td className={`${label} text-sm`}>
                <b>Name:</b>
              </td>
              <td colSpan={2}>
                <input type="text" />
              </td>
              <td className={`${label} text-sm`}>
                <b>Father’s Name:</b>
              </td>
              <td colSpan={2}>
                <input type="text" />
              </td>
            </tr>

            <tr>
              <td className={`${label} text-sm`}>
                <b>Date of Birth:</b>
              </td>
              <td colSpan={2}>
                <input type="text" />
              </td>
              <td className={`${label} text-sm`}>
                <b>Marital Status:</b>
              </td>
              <td colSpan={2}>
                <input type="text" />
              </td>
            </tr>

            <tr>
              <td className={`${label} text-sm`}>
                <b>Address:</b>
              </td>
              <td colSpan={2}>
                <textarea></textarea>
              </td>
              <td className={`${label} text-sm`}>
                <b>Blood Group:</b>
              </td>
              <td colSpan={2}>
                <input type="text" />
              </td>
            </tr>

            <tr>
              <td className={`${label} text-sm`}>
                <b>Date of Interview:</b>
              </td>
              <td colSpan={2}>
                <input type="text" />
              </td>
              <td className={`${label} text-sm`}>
                <b>Date of Joining:</b>
              </td>
              <td colSpan={2}>
                <input type="text" />
              </td>
            </tr>

            <tr>
              <td className={`${label} text-sm`}>
                <b>Department:</b>
              </td>
              <td colSpan={2}>
                <input type="text" />
              </td>
              <td className={`${label} text-sm`}>
                <b>Designation:</b>
              </td>
              <td colSpan={2}>
                <input type="text" />
              </td>
            </tr>

            <tr>
              <td className={`${label} text-sm`}>
                <b>Education:</b>
              </td>
              <td colSpan={2}>
                <textarea></textarea>
              </td>
              <td className={`${label} text-sm`}>
                <b>Experience:</b>
              </td>
              <td colSpan={2}>
                <input type="text" />
              </td>
            </tr>

            <tr>
              <td className={`${label} text-sm`}>
                <b>Notes:</b>
              </td>
              <td colSpan={4}>
                <textarea />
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
                <input type="text" />
              </td>
              <td className={`${label} text-sm`}>
                <b>Incentive</b>
              </td>
              <td colSpan={2}>
                <input type="text" />
              </td>
            </tr>

            <tr>
              <td className={`${label} text-sm`}>
                <b>H.R.A.</b>
              </td>
              <td colSpan={2}>
                <input type="text" />
              </td>
              <td className={`${label} text-sm`}>
                <b>Accommodation</b>
              </td>
              <td colSpan={2}>
                <input type="text" />
              </td>
            </tr>

            <tr>
              <td className={`${label} text-sm`}>
                <b>Conveyance</b>
              </td>
              <td colSpan={2}>
                <input type="text" />
              </td>
              <td className={`${label} text-sm`}>
                <b>Food</b>
              </td>
              <td colSpan={2}>
                <input type="text" />
              </td>
            </tr>

            <tr>
              <td className={`${label} text-sm`}>
                <b>P.F.</b>
              </td>
              <td colSpan={2}>
                <input type="text" />
              </td>
              <td className={`${label} text-sm`}>
                <b>Laundry</b>
              </td>
              <td colSpan={2}>
                <input type="text" />
              </td>
            </tr>

            <tr>
              <td className={`${label} text-sm`}>
                <b>E.S.I.</b>
              </td>
              <td colSpan={2}>
                <input type="text" />
              </td>
              <td className={`${label} text-sm`}>
                <b>Mobile</b>
              </td>
              <td colSpan={2}>
                <input type="text" />
              </td>
            </tr>

            <tr>
              <td className={`${label} text-sm`}>
                <b>Professional Tax</b>
              </td>
              <td colSpan={2}>
                <input type="text" />
              </td>
              <td className={`${label} text-sm`}>
                <b>Total C.T.C.</b>
              </td>
              <td colSpan={2}>
                <input type="text" />
              </td>
            </tr>

            <tr>
              <td className={`${label} text-sm`}>
                <b>T.D.S.</b>
              </td>
              <td colSpan={2}>
                <input type="text" />
              </td>
              <td className={`${label} text-sm`}>
                <b>Take Home</b>
              </td>
              <td colSpan={2}>
                <input type="text" />
              </td>
            </tr>

            <tr>
              <th className={`${label} text-sm`}>Employee</th>
              <th className={`${label} text-sm`} colSpan={3}>
                Manager Culinary Operations
              </th>
              <th className={`${label} text-sm`}>Employer</th>
            </tr>

            <tr style={{ height: "80px" }}>
              <td>
                <textarea></textarea>
              </td>
              <td colSpan={3}>
                <textarea></textarea>
              </td>
              <td>
                <textarea></textarea>
              </td>
            </tr>

            <tr>
              <th className={`${label} text-sm`}></th>
              <th className={`${label} text-sm`} colSpan={3}>
                Krithik <br /> (Eatitude Consultants)
              </th>
              <th className={`${label} text-sm`}></th>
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
      </form>
      <ul className="fixed bottom-5 right-5 z-10">
        <li className="w-14 h-14">
          <button
            className="w-full h-full flashy-cta cursor-pointer group"
            title="Download as PDF"
            onClick={downloadPDF}
          >
            <span className="flex items-center justify-center w-full h-full font-medium z-1 backface-hidden relative backdrop-blur-md text-xs md:text-sm">
              <div className="w-[50%] aspect-square text-amber-600 opacity-80 group-hover:opacity-100 transition-opacity">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="100%"
                  height="100%"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  color="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 3v13M7 12l5 5 5-5M20 21H4" />
                </svg>
              </div>
            </span>
          </button>
        </li>
      </ul>
    </>
  );
};
