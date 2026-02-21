import Image from "next/image";

export default async function TopSheet() {
  return (
    <main className="flex justify-center overflow-hidden min-w-[300px] flex-1">
      <div className="w-full max-w-5xl px-6 md:px-10 py-5 my-4 bg-white text-[rgb(30,32,34)]">
        <div className="mb-20">
          <div className="w-[140px] aspect-square">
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
        <table className="formTable">
          <tbody>
            <tr>
              <td className="label">
                <b>Interviewed By:</b>
              </td>
              <td colSpan={4}>
                <input type="text" />
              </td>
            </tr>

            <tr>
              <td className="label">
                <b>Name:</b>
              </td>
              <td colSpan={2}>
                <input type="text" />
              </td>
              <td className="label">
                <b>Father’s Name:</b>
              </td>
              <td colSpan={2}>
                <input type="text" />
              </td>
            </tr>

            <tr>
              <td className="label">
                <b>Date of Birth:</b>
              </td>
              <td colSpan={2}>
                <input type="text" />
              </td>
              <td className="label">
                <b>Marital Status:</b>
              </td>
              <td colSpan={2}>
                <input type="text" />
              </td>
            </tr>

            <tr>
              <td className="label">
                <b>Address:</b>
              </td>
              <td colSpan={2}>
                <input type="text" />
              </td>
              <td className="label">
                <b>Blood Group:</b>
              </td>
              <td colSpan={2}>
                <input type="text" />
              </td>
            </tr>

            <tr>
              <td className="label">
                <b>Date of Interview:</b>
              </td>
              <td colSpan={2}>
                <input type="text" />
              </td>
              <td className="label">
                <b>Date of Joining:</b>
              </td>
              <td colSpan={2}>
                <input type="text" />
              </td>
            </tr>

            <tr>
              <td className="label">
                <b>Department:</b>
              </td>
              <td colSpan={2}>
                <input type="text" />
              </td>
              <td className="label">
                <b>Designation:</b>
              </td>
              <td colSpan={2}>
                <input type="text" />
              </td>
            </tr>

            <tr>
              <td className="label">
                <b>Education:</b>
              </td>
              <td colSpan={2}>
                <textarea></textarea>
              </td>
              <td className="label">
                <b>Experience:</b>
              </td>
              <td colSpan={2}>
                <input type="text" />
              </td>
            </tr>

            <tr>
              <td className="label">
                <b>Notes:</b>
              </td>
              <td colSpan={4}>
                <textarea />
              </td>
            </tr>

            <tr>
              <th className="label" colSpan={5}>
                Recommended Salary
              </th>
            </tr>

            <tr>
              <td className="label">
                <b>Basic</b>
              </td>
              <td colSpan={2}>
                <input type="text" />
              </td>
              <td className="label">
                <b>Incentive</b>
              </td>
              <td colSpan={2}>
                <input type="text" />
              </td>
            </tr>

            <tr>
              <td className="label">
                <b>H.R.A.</b>
              </td>
              <td colSpan={2}>
                <input type="text" />
              </td>
              <td className="label">
                <b>Accommodation</b>
              </td>
              <td colSpan={2}>
                <input type="text" />
              </td>
            </tr>

            <tr>
              <td className="label">
                <b>Conveyance</b>
              </td>
              <td colSpan={2}>
                <input type="text" />
              </td>
              <td className="label">
                <b>Food</b>
              </td>
              <td colSpan={2}>
                <input type="text" />
              </td>
            </tr>

            <tr>
              <td className="label">
                <b>P.F.</b>
              </td>
              <td colSpan={2}>
                <input type="text" />
              </td>
              <td className="label">
                <b>Laundry</b>
              </td>
              <td colSpan={2}>
                <input type="text" />
              </td>
            </tr>

            <tr>
              <td className="label">
                <b>E.S.I.</b>
              </td>
              <td colSpan={2}>
                <input type="text" />
              </td>
              <td className="label">
                <b>Mobile</b>
              </td>
              <td colSpan={2}>
                <input type="text" />
              </td>
            </tr>

            <tr>
              <td className="label">
                <b>Professional Tax</b>
              </td>
              <td colSpan={2}>
                <input type="text" />
              </td>
              <td className="label">
                <b>Total C.T.C.</b>
              </td>
              <td colSpan={2}>
                <input type="text" />
              </td>
            </tr>

            <tr>
              <td className="label">
                <b>T.D.S.</b>
              </td>
              <td colSpan={2}>
                <input type="text" />
              </td>
              <td className="label">
                <b>Take Home</b>
              </td>
              <td colSpan={2}>
                <input type="text" />
              </td>
            </tr>

            <tr>
              <th className="label">Employee</th>
              <th className="label" colSpan={3}>
                Manager Culinary Operations
              </th>
              <th className="label">Employer</th>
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
              <th className="label"></th>
              <th className="label" colSpan={3}>
                Krithik <br /> (Eatitude Consultants)
              </th>
              <th className="label"></th>
            </tr>
          </tbody>
        </table>
        <div className="mt-10 flex flex-col gap-2">
          <p className="font-medium text-center">
            Plot 18, 2nd Floor Sector D VGP 2nd Main road ECR, Uthandi Chennai -
            600 119.
          </p>
          <p className="text-center">www.eatitude.com</p>
        </div>
      </div>
    </main>
  );
}
