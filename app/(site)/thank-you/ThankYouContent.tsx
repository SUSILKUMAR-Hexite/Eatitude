"use client";
import { useSearchParams } from "next/navigation";

const contentMap: Record<string, {title: string; message: string}> = {
  contact: {
    title: "Thank you for contacting us!",
    message: "We'll get back to you shortly."
  },
  career: {
    title: "Thank you for contacting us!",
    message: "Our HR executive will get back to you shortly"
  }
}

export const DEFAULT_CONTENT = {
  title: "Thank you for contacting us!",
  message: "We'll get back to you shortly."
}

export const ThankYouMessage = ({ content }: { content: { title: string; message: string } }) => (
  <>
    <h1 className="page-title font-bold">
      {content.title}
    </h1>
    <p className="contact-form-message max-w-xl text-lead font-light text-muted">
      {content.message}
    </p>
  </>
);

/** Reads ?type= on the client (contact | career). */
export const ThankYouContent = () => {
  const params = useSearchParams();
  const type = params.get("type");

  const content = contentMap[type || ""] ?? DEFAULT_CONTENT;

  return <ThankYouMessage content={content} />;
};
