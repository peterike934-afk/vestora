// Metadata for the Status page (the page itself is a client component).
export const metadata = {
  title: "System status",
  description: "Live operational status of Vestora's platform services.",
  alternates: { canonical: "/status" },
};

export default function StatusLayout({ children }) {
  return children;
}
