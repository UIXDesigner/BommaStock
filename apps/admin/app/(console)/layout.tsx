import { isAuthConfigured } from "@bommastock/auth";
import { requireAdmin } from "@bommastock/auth/next";
import type { Session } from "next-auth";
import type { ReactNode } from "react";
import { auth } from "../../auth";
import { AdminShell } from "../../components/admin-shell";

export const dynamic = "force-dynamic";

const PREVIEW_ADMIN_SESSION: Session = {
  expires: "2099-12-31T23:59:59.000Z",
  user: {
    id: "preview-admin",
    email: "preview@bommastock.local",
    name: "Preview Admin",
    role: "ADMIN",
    status: "ACTIVE",
  },
};

export default async function ConsoleLayout({
  children,
}: {
  children: ReactNode;
}) {
  const session = isAuthConfigured()
    ? await requireAdmin(() => auth())
    : PREVIEW_ADMIN_SESSION;
  return (
    <AdminShell email={session.user.email} name={session.user.name}>
      {children}
    </AdminShell>
  );
}
