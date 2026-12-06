import fs from "node:fs";
import path from "node:path";

// The CV link only renders once public/cv.pdf exists, so the site never ships
// a dead link. Checked at build time; adding the file and pushing is enough.
export const CV_HREF = "/cv.pdf";
export const hasCv = fs.existsSync(path.join(process.cwd(), "public", "cv.pdf"));
