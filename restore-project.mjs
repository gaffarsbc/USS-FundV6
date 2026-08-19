import { chmod, copyFile, mkdir, rm } from "node:fs/promises";
import { dirname, resolve } from "node:path";

const root = process.cwd();

const managedDirectories = [
  ".openai",
  "app",
  "brand-assets",
  "build",
  "db",
  "documentation",
  "drizzle",
  "examples",
  "package-overview",
  "public",
  "scripts",
  "tests",
  "worker"
];
for (const directory of managedDirectories) {
  await rm(resolve(root, directory), { recursive: true, force: true });
}

const files = {
  "ORIGINAL_PACKAGE_README.md": "package-overview/README.md",
  "brand-assets__USS_Official_Logo_Transparent.svg": "brand-assets/USS_Official_Logo_Transparent.svg",
  "documentation__CLIENT_FEEDBACK_IMPLEMENTATION_CHECKLIST.md": "documentation/CLIENT_FEEDBACK_IMPLEMENTATION_CHECKLIST.md",
  "documentation__Client_Approved_Content.txt": "documentation/Client_Approved_Content.txt",
  "documentation__LINK_INTEGRATION_MAP.md": "documentation/LINK_INTEGRATION_MAP.md",
  "documentation__MOTION_UPDATE_NOTES.md": "documentation/MOTION_UPDATE_NOTES.md",
  "documentation__PHOTO_SOURCES.md": "documentation/PHOTO_SOURCES.md",
  "documentation__QA_REPORT.md": "documentation/QA_REPORT.md",
  "documentation__USS_Fundraising_Website_Content_Visual_Guide.pdf": "documentation/USS_Fundraising_Website_Content_Visual_Guide.pdf",
  "documentation__USS_Website_Links_Contact_Integration_Guide.pdf": "documentation/USS_Website_Links_Contact_Integration_Guide.pdf",
  "documentation__VISUAL_FIX_NOTES.md": "documentation/VISUAL_FIX_NOTES.md",
  "openai_hosting.json": ".openai/hosting.json",
  "app_catchall_page.tsx": "app/[...slug]/page.tsx",
  "app__chatgpt-auth.ts": "app/chatgpt-auth.ts",
  "app__globals.css": "app/globals.css",
  "app__layout.tsx": "app/layout.tsx",
  "app__page.tsx": "app/page.tsx",
  "app__site.tsx": "app/site.tsx",
  "build__sites-vite-plugin.ts": "build/sites-vite-plugin.ts",
  "db__index.ts": "db/index.ts",
  "db__schema.ts": "db/schema.ts",
  "drizzle__meta___journal.json": "drizzle/meta/_journal.json",
  "examples__d1__app__api__notes__route.ts": "examples/d1/app/api/notes/route.ts",
  "examples__d1__db__schema.ts": "examples/d1/db/schema.ts",
  "public__favicon.svg": "public/favicon.svg",
  "public__file.svg": "public/file.svg",
  "public__globe.svg": "public/globe.svg",
  "public__images__accessible-transport.jpg": "public/images/accessible-transport.jpg",
  "public__images__advisor-couple.jpg": "public/images/advisor-couple.jpg",
  "public__images__african-american-family.jpg": "public/images/african-american-family.jpg",
  "public__images__business-meeting.jpg": "public/images/business-meeting.jpg",
  "public__images__campus-vision.jpg": "public/images/campus-vision.jpg",
  "public__images__charity-box.jpg": "public/images/charity-box.jpg",
  "public__images__classroom-students.jpg": "public/images/classroom-students.jpg",
  "public__images__community-event.jpg": "public/images/community-event.jpg",
  "public__images__community-team.jpg": "public/images/community-team.jpg",
  "public__images__donation-sorting.jpg": "public/images/donation-sorting.jpg",
  "public__images__family-couch.jpg": "public/images/family-couch.jpg",
  "public__images__family-home.jpg": "public/images/family-home.jpg",
  "public__images__family-learning.jpg": "public/images/family-learning.jpg",
  "public__images__father-children.jpg": "public/images/father-children.jpg",
  "public__images__food-support.jpg": "public/images/food-support.jpg",
  "public__images__lee-wallace.jpg": "public/images/lee-wallace.jpg",
  "public__images__mobility-scooter.jpg": "public/images/mobility-scooter.jpg",
  "public__images__modern-apartments.jpg": "public/images/modern-apartments.jpg",
  "public__images__modern-campus.jpg": "public/images/modern-campus.jpg",
  "public__images__modern-housing.jpg": "public/images/modern-housing.jpg",
  "public__images__outreach.jpg": "public/images/outreach.jpg",
  "public__images__partner-meeting.jpg": "public/images/partner-meeting.jpg",
  "public__images__senior-care.jpg": "public/images/senior-care.jpg",
  "public__images__senior-home-help.jpg": "public/images/senior-home-help.jpg",
  "public__images__senior-writing.jpg": "public/images/senior-writing.jpg",
  "public__images__students-exam.jpg": "public/images/students-exam.jpg",
  "public__images__support-elder.jpg": "public/images/support-elder.jpg",
  "public__images__teacher-classroom.jpg": "public/images/teacher-classroom.jpg",
  "public__images__team-discussion.jpg": "public/images/team-discussion.jpg",
  "public__images__team-smiling.jpg": "public/images/team-smiling.jpg",
  "public__images__team-table.jpg": "public/images/team-table.jpg",
  "public__images__tech-classroom.jpg": "public/images/tech-classroom.jpg",
  "public__images__technology-support.jpg": "public/images/technology-support.jpg",
  "public__images__training.jpg": "public/images/training.jpg",
  "public__images__veteran-community.jpg": "public/images/veteran-community.jpg",
  "public__images__veteran-flag.jpg": "public/images/veteran-flag.jpg",
  "public__images__volunteer-distribution.jpg": "public/images/volunteer-distribution.jpg",
  "public__images__volunteer-wheelchair.jpg": "public/images/volunteer-wheelchair.jpg",
  "public__images__wheelchair-support.jpg": "public/images/wheelchair-support.jpg",
  "public__uss-logo.svg": "public/uss-logo.svg",
  "public__window.svg": "public/window.svg",
  "scripts__build-verified.sh": "scripts/build-verified.sh",
  "scripts__install-ci.sh": "scripts/install-ci.sh",
  "scripts__sites-env.sh": "scripts/sites-env.sh",
  "scripts__validate-artifact.sh": "scripts/validate-artifact.sh",
  "tests__rendered-html.test.mjs": "tests/rendered-html.test.mjs",
  "tests__site-audit.test.mjs": "tests/site-audit.test.mjs",
  "worker__index.ts": "worker/index.ts"
};

for (const [sourceName, targetName] of Object.entries(files)) {
  const source = resolve(root, sourceName);
  const target = resolve(root, targetName);
  await mkdir(dirname(target), { recursive: true });
  await copyFile(source, target);
  if (targetName.endsWith(".sh")) await chmod(target, 0o755);
}

console.log(`Restored ${Object.keys(files).length} nested/package files from the flat GitHub package.`);
