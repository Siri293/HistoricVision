import Navbar from "../../components/layout/Navbar";
import Background from "./Background";
import LoginCard from "./LoginCard";
export default function Login() {
  return (
    <div className="relative min-h-screen overflow-hidden">

      <Background />

      <Navbar />

      <div
        className="
        relative
        z-10
        flex
        items-center
        justify-center
        min-h-screen
        px-6
        "
      >
        <div className="w-full max-w-md">
          <LoginCard />
        </div>
      </div>

    </div>
  );
}