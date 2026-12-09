import Navbar from "./page";

export default function HomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <h2>Home Layout</h2>

      <nav>
        <p>Home Navigation</p>
        <Navbar/>
      </nav>

      <main>{children}</main>
    </div>
  );
}
