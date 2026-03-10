import LogoutButton from "../components/LogOutBtn";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <header>
        <LogoutButton />
      </header>
      <main className="flex flex-col justify-center items-center overflow-hidden min-w-[300px]">
        {children}
      </main>
    </>
  );
}
