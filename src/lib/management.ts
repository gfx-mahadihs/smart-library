import type { ManagementAccess } from "@/types/library";
export function canEnterManagement(access: ManagementAccess | null, ownerOnly = false) {
  return ownerOnly ? access?.superAdmin === true : access?.staff === true;
}
export function getPostLoginTarget(
  access: ManagementAccess | null,
): "/admin/super-admin" | "/admin" | "/dashboard" {
  if (access?.superAdmin) return "/admin/super-admin";
  return canEnterManagement(access) ? "/admin" : "/dashboard";
}
export const managementHead = (title: string, description: string) => ({
  meta: [
    { title: `${title} — গ্রন্থাগার` },
    { name: "description", content: description },
    { property: "og:title", content: `${title} — গ্রন্থাগার` },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex" },
  ],
});
