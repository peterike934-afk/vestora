// Metadata for the Security page (the page itself is a client component).
export const metadata = {
  title: "Security",
  description:
    "How Vestora protects your account and funds: every safeguard listed is either live in your account today or held by a regulated third party.",
  alternates: { canonical: "/security" },
};

export default function SecurityLayout({ children }) {
  return children;
}
