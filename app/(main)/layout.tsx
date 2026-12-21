import Header from "@/components/common/header";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <>
    <Header/>
    {children}</>
  );
}
