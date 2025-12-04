"use server"

const FORM_ID = 210;

const ID = "f5b2cad";

const END_POINT = process.env.BASE_URL || "";

export async function sendFormData(formData: FormData) {
    formData.append('_wpcf7_unit_tag', ID);

    try{
        const response = await fetch(`${END_POINT}/wp-json/contact-form-7/v1/contact-forms/${FORM_ID}/feedback`, {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        return data?.status === "mail_sent";
    }
    catch(error){
        console.error("Error in submitting form:", error);
        
        return false;
    }
}