"use server"

const FORM_ID = 162;

const END_POINT = process.env.BASE_URL || "";

export async function sendFormData(formData: FormData) {
    formData.append('_wpcf7_unit_tag', "34521ec");

    formData.append('text', 'rishi');
    formData.append('number', '9087675764');
    formData.append('email', 'rishikumarbtech@gmail.com');

    return null;

    // try{
    //     const response = await fetch(`${END_POINT}/wp-json/contact-form-7/v1/contact-forms/${FORM_ID}/feedback`, {
    //         method: "POST",
    //         body: formData
    //     });

    //     const data = await response.json();

    //     console.log(data);

    //     return data;
    // }
    // catch(error){
    //     console.error("Error in submitting form:", error);
        
    //     return {
    //         message: "Failed to Submit"
    //     }
    // }
}