import { permanentRedirect } from "next/navigation";

/** The blog home moved to /blogs. */
export default function OldBlogHome() {
  permanentRedirect("/blogs");
}
