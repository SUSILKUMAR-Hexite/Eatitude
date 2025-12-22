"use server"

// const FORM_ID = 269;

// const ID = "2de0d9b";

// const FORM_ID = 246;

// const ID = "56cbb7d";

const END_POINT = process.env.BASE_URL || "";

const TURNSTILE_SECRET = process.env.TURNSTILE_SECRET || "";

const FORM_SECRET_KEY = process.env.FORM_SECRET_KEY || "";

export async function sendFormData(formData: FormData, formAttrs: {token: string, id: number, hash: string}) {
    const {token, id:FORM_ID, hash: ID} = formAttrs;

    if(!token) return false;
    if(!TURNSTILE_SECRET) return false;

    // Verifying Turnstile token
    const verifyRes = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
            secret: TURNSTILE_SECRET,
            response: token,
        })
    });

    const verifyJson = await verifyRes.json();

    if (!verifyJson.success) {
        console.log("Turnstile failed:", verifyJson);
        return false;
    }

    formData.append('_wpcf7_unit_tag', ID);

    // console.log(formData);
    // return;

    try{
        const response = await fetch(`${END_POINT}/wp-json/contact-form-7/v1/contact-forms/${FORM_ID}/feedback`, {
            method: "POST",
            body: formData,
            headers: {
                "x-internal-secret": FORM_SECRET_KEY
            }
        });

        const data = await response.json();

        // console.log(data);

        return data?.status === "mail_sent";
    }
    catch(error){
        console.error("Error in submitting form:", error);
        
        return false;
    }
}