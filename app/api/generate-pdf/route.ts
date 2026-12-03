export const runtime = "nodejs";
export const dynamic = "force-dynamic";

import fs from "fs";
import path from "path";
import { NextResponse } from "next/server";
import { apiUser } from "@/lib/cms/auth";
import { getBrowser } from "lib/browser";

const templatePath = path.join(process.cwd(), "templates/topSheet.html");
const templateHTML = fs.readFileSync(templatePath, "utf-8");

export async function POST(req: Request) {
  const user = await apiUser();
  if (user instanceof Response) return user;

  try {
    const data = await req.formData();

    const interviewedBy = data.get("interviewed-by") ?? "";
    const candidateName = data.get("candidate-name") ?? "";
    const candidateFatherName = data.get("candidate-father-name") ?? "";
    const candidateDOB = data.get("candidate-dob") ?? "";
    const candidateMaritalStatus = data.get("candidate-marital-status") ?? "";
    const candidateAddress = data.get("candidate-address") ?? "";
    const candidateBloodGroup = data.get("candidate-blood-group") ?? "";
    const candidateDOI = data.get("candidate-doi") ?? "";
    const candidateDOJ = data.get("candidate-doj") ?? "";
    const candidateDepartment = data.get("candidate-department") ?? "";
    const candidateDesignation = data.get("candidate-designation") ?? "";
    const candidateEducation = data.get("candidate-education") ?? "";
    const candidateExperience = data.get("candidate-experience") ?? "";
    const notes = data.get("notes") ?? "";
    const candidateBasicSalary = data.get("candidate-basic-salary") ?? "";
    const candidateIncentive = data.get("candidate-incentive") ?? "";
    const candidateHRA = data.get("candidate-hra") ?? "";
    const candidateAccommodation = data.get("candidate-accommodation") ?? "";
    const candidateConveyance = data.get("candidate-conveyance") ?? "";
    const candidateFood = data.get("candidate-food") ?? "";
    const candidatePF = data.get("candidate-pf") ?? "";
    const candidateLaundry = data.get("candidate-laundry") ?? "";
    const candidateESI = data.get("candidate-esi") ?? "";
    const candidateMobile = data.get("candidate-mobile") ?? "";
    const candidateProfessionalTax =
      data.get("candidate-professional-tax") ?? "";
    const candidateCTC = data.get("candidate-ctc") ?? "";
    const candidateTDS = data.get("candidate-tds") ?? "";
    const candidateTakeHome = data.get("candidate-take-home") ?? "";
    const employee = data.get("employee") ?? "";
    const culinaryOperations = data.get("culinary-operations") ?? "";
    const employer = data.get("employer") ?? "";
    const label1 = data.get("label-1");
    const label2 = data.get("label-2");
    const label3 = data.get("label-3");
    const label4 = data.get("label-4");
    const label5 = data.get("label-5");
    const label6 = data.get("label-6");

    const photoFile = data.get("candidate-photo") as File | null;

    let candidatePhoto = "";

    if (photoFile) {
      const buffer = Buffer.from(await photoFile.arrayBuffer());
      candidatePhoto = `data:${photoFile.type};base64,${buffer.toString("base64")}`;
    }

    const variables = {
      interviewedBy,
      candidateName,
      candidateFatherName,
      candidateDOB,
      candidateMaritalStatus,
      candidateAddress,
      candidateBloodGroup,
      candidateDOI,
      candidateDOJ,
      candidateDepartment,
      candidateDesignation,
      candidateEducation,
      candidateExperience,
      candidateBasicSalary,
      notes,
      candidateIncentive,
      candidateHRA,
      candidateAccommodation,
      candidateConveyance,
      candidateFood,
      candidatePF,
      candidateLaundry,
      candidateESI,
      candidateMobile,
      candidateProfessionalTax,
      candidateCTC,
      candidateTDS,
      candidateTakeHome,
      employee,
      culinaryOperations,
      employer,
      candidatePhoto,
      label1,
      label2,
      label3,
      label4,
      label5,
      label6
    };

    const browser = await getBrowser();
    const page = await browser.newPage();

    await page.setViewport({
      width: 1200,
      height: 1600,
    });

    let html = templateHTML;

    for (const [key, value] of Object.entries(variables)) {
      html = html.replaceAll(`{{${key}}}`, String(value));
    }

    await page.setContent(html, { waitUntil: "domcontentloaded" });

    await page.evaluateHandle('document.fonts.ready');

    await page.evaluate(async () => {
      const images = Array.from(document.images);
      await Promise.all(
        images.map((img) => {
          if (img.complete) return;
          return new Promise((resolve, reject) => {
            img.onload = resolve;
            img.onerror = resolve;
          });
        }),
      );
    });

    const pdf = await page.pdf({
      format: "A4",
      printBackground: true,
    });

    await page.close();

    return new NextResponse(Buffer.from(pdf), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": "inline; filename=document.pdf",
      },
    });
  } catch (error) {
    console.error("PDF generation error:", error);

    return new NextResponse(
      JSON.stringify({ error: "Failed to generate PDF" }),
      { status: 500 },
    );
  }
}
